import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {LocalR2} from '../../scripts/local-r2.mjs';
import {createWorkerHarness,extractCookie} from '../../tests/regression/helpers.mjs';

async function backdateLocalR2Object(files, key, isoTimestamp) {
  const filePath = files.path(key);
  const stored = await readFile(filePath);
  const headerLen = stored.readUInt32BE(0);
  const meta = JSON.parse(stored.subarray(4, 4 + headerLen).toString());
  const body = stored.subarray(4 + headerLen);
  meta.uploaded = isoTimestamp;
  const newHeader = Buffer.from(JSON.stringify(meta));
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(newHeader.length);
  await writeFile(filePath, Buffer.concat([lenBuf, newHeader, body]));
}

async function fixture(extraEnv = {}, bound = true) {
  const directory = await mkdtemp(join(tmpdir(), 'fq-r2-59-'));
  const files = new LocalR2(join(directory, 'objects'));
  const h = await createWorkerHarness(bound ? {FILES: files, ...extraEnv} : {...extraEnv});
  const sup = extractCookie((await h.call('/api/setup', {
    method: 'POST',
    body: {setupKey: h.env.APPLY_SETUP_KEY, name: 'Supervisor', username: 'sup', password: 'Supervisor2026', demo: false}
  })).headers);
  const put = (tbl, row, cookie = sup) => h.call('/api/t/' + tbl + '/' + row.id, {method: 'PUT', cookie, body: row});
  async function account(username, role, studentId) {
    const created = await h.call('/api/users', {method: 'POST', cookie: sup, body: {username, name: username, role, studentId}});
    assert.equal(created.status, 200, created.text);
    const auth = extractCookie((await h.call('/api/login', {method: 'POST', body: {username, password: created.data.password}})).headers);
    assert.equal((await h.call('/api/password', {method: 'POST', cookie: auth, body: {old: created.data.password, new: 'ChangedPassword2026'}})).status, 200);
    return {id: created.data.user.id, cookie: auth};
  }
  const advisor = await account('advisor', 'advisor');
  const writer = await account('writer', 'writer');
  assert.equal((await put('students', {id: 'stu-a', name: 'Synthetic A', advisorId: advisor.id, writerIds: [writer.id]})).status, 200);
  assert.equal((await put('students', {id: 'stu-b', name: 'Synthetic B', advisorId: advisor.id, writerIds: [writer.id]})).status, 200);
  const student = await account('student.a', 'student', 'stu-a');
  assert.equal((await put('documents', {id: 'doc-a', studentId: 'stu-a', title: 'Essay A', writerId: writer.id})).status, 200);
  assert.equal((await put('documents', {id: 'doc-b', studentId: 'stu-b', title: 'Essay B', writerId: writer.id})).status, 200);
  const upload = (cookie = advisor.cookie, bytes = '%PDF-1.7\nSynthetic payload', headers = {}, documentId = 'doc-a') =>
    h.call('/api/files?documentId=' + documentId, {
      method: 'POST',
      cookie,
      rawBody: bytes,
      headers: {'Content-Type': 'application/pdf', 'X-File-Name': encodeURIComponent('文书样例.pdf'), ...headers}
    });
  const download = (key, cookie = advisor.cookie, method = 'GET') =>
    h.worker.fetch(new Request('https://apply.test/api/files/' + encodeURIComponent(key), {method, headers: {Cookie: cookie, 'X-FQ': '1'}}), h.env);
  const audits = async () => (await h.call('/api/admin/audit', {cookie: sup})).data.rows;
  return {
    ...h, files, directory, sup, advisor, writer, student, put, upload, download, audits,
    cleanup: async () => { h.db.close(); await rm(directory, {recursive: true, force: true}); }
  };
}

test('#59: upload and download write audit logs with key and user (no file content), HEAD/errors do not spam', async () => {
  const h = await fixture();
  try {
    const secretPayload = '%PDF-1.7\nSECRET-BODY-DO-NOT-LOG';
    const up = await h.upload(h.writer.cookie, secretPayload);
    assert.equal(up.status, 200, up.text);
    const key = up.data.upload.key;

    // Rejected upload should not audit
    assert.equal((await h.upload(h.student.cookie, secretPayload)).status, 403);
    // HEAD should not audit download, GET should audit download
    assert.equal((await h.download(key, h.student.cookie, 'HEAD')).status, 200);
    assert.equal((await h.download(key, h.student.cookie, 'GET')).status, 200);
    // Unauthorized download should not audit
    assert.equal((await h.download(key, '', 'GET')).status, 401);

    const rows = await h.audits();
    const uploadRows = rows.filter(r => r.action === 'file-upload');
    const downloadRows = rows.filter(r => r.action === 'file-download');
    assert.equal(uploadRows.length, 1);
    assert.equal(uploadRows[0].tbl, 'documents');
    assert.equal(uploadRows[0].rec_id, 'doc-a');
    assert.ok(uploadRows[0].detail.includes(key));
    assert.ok(!uploadRows[0].detail.includes('SECRET-BODY-DO-NOT-LOG'));
    assert.ok(!uploadRows[0].detail.includes('文书样例'));
    assert.equal(downloadRows.length, 1);
    assert.equal(downloadRows[0].tbl, 'documents');
    assert.equal(downloadRows[0].rec_id, 'doc-a');
    assert.equal(downloadRows[0].detail, key);
  } finally { await h.cleanup(); }
});

test('#59: per-user daily upload quota enforces count/bytes, ignores invalid uploads, and refunds on R2 put failure', async () => {
  const h = await fixture({FILE_DAILY_UPLOAD_COUNT: '2', FILE_DAILY_UPLOAD_BYTES: '60'});
  try {
    // Rejected upload (invalid signature) must not consume quota
    assert.equal((await h.upload(h.advisor.cookie, 'not-a-pdf')).status, 415);
    assert.equal((await h.upload(h.student.cookie, '%PDF-1.7\n123')).status, 403);

    // 1st upload: 30 bytes -> ok
    const b30 = '%PDF-1.7\n' + 'a'.repeat(21);
    assert.equal(Buffer.byteLength(b30), 30);
    assert.equal((await h.upload(h.advisor.cookie, b30)).status, 200);

    // 2nd upload exceeding remaining bytes (31 bytes -> total 61 > 60) -> 429
    const b31 = '%PDF-1.7\n' + 'b'.repeat(22);
    assert.equal(Buffer.byteLength(b31), 31);
    assert.equal((await h.upload(h.advisor.cookie, b31)).status, 429);

    // Simulated R2 put failure must refund quota
    const origPut = h.files.put.bind(h.files);
    h.files.put = async () => { throw new Error('R2 down'); };
    assert.equal((await h.upload(h.advisor.cookie, '%PDF-1.7\nok')).status, 502);
    h.files.put = origPut;

    // 2nd upload within remaining bytes (0-byte txt) -> ok (uses count 2/2)
    const emptyTxt = await h.upload(h.advisor.cookie, '', {'Content-Type': 'text/plain', 'X-File-Name': 'empty.txt'});
    assert.equal(emptyTxt.status, 200, emptyTxt.text);

    // 3rd upload exceeds count (3 > 2) -> 429
    assert.equal((await h.upload(h.advisor.cookie, '', {'Content-Type': 'text/plain', 'X-File-Name': 'third.txt'})).status, 429);

    // Another user (writer) still has independent quota
    assert.equal((await h.upload(h.writer.cookie, b30)).status, 200);
  } finally { await h.cleanup(); }
});

test('#59: permanent student deletion (Vn) deletes docs/<studentId>/ R2 objects while preserving other students and fee files', async () => {
  const h = await fixture();
  try {
    const upA1 = await h.upload(h.advisor.cookie, '%PDF-1.7\nA1', {}, 'doc-a');
    const upA2 = await h.upload(h.advisor.cookie, '%PDF-1.7\nA2', {}, 'doc-a');
    const upB1 = await h.upload(h.advisor.cookie, '%PDF-1.7\nB1', {}, 'doc-b');
    assert.equal(upA1.status, 200);
    assert.equal(upA2.status, 200);
    assert.equal(upB1.status, 200);

    // Plant fee files & collect QR under same bucket to ensure strict isolation
    const feeKey = 'fees/stu-a/bill-1/12345678-1234-4123-8123-123456789abc';
    const collectKey = 'settings/collect/12345678-1234-4123-8123-123456789abd';
    await h.files.put(feeKey, Buffer.from('%PDF-1.7\nfee'), {httpMetadata: {contentType: 'application/pdf'}});
    await h.files.put(collectKey, Buffer.from('%PDF-1.7\nqr'), {httpMetadata: {contentType: 'application/pdf'}});

    const del = await h.call('/api/students/stu-a', {method: 'DELETE', cookie: h.sup});
    assert.equal(del.status, 200, del.text);
    assert.equal(del.data.ok, true);
    assert.equal(del.data.filesDeleted, 2);
    assert.equal(del.data.filesFailed, 0);

    // stu-a doc files gone; stu-b doc file & fee/collect files intact
    assert.equal(await h.files.head(upA1.data.upload.key), null);
    assert.equal(await h.files.head(upA2.data.upload.key), null);
    assert.ok(await h.files.head(upB1.data.upload.key));
    assert.ok(await h.files.head(feeKey));
    assert.ok(await h.files.head(collectKey));

    // Audit detail includes R2 deletion count
    const purgeAudit = (await h.audits()).find(r => r.action === 'student-purge' && r.rec_id === 'stu-a');
    assert.ok(purgeAudit && purgeAudit.detail.includes('文书文件 2'));

    // Partial R2 failure on deleting stu-b does not fail DB purge
    h.files.delete = async () => { throw new Error('R2 delete failed'); };
    const delB = await h.call('/api/t/students/stu-b', {method: 'DELETE', cookie: h.sup});
    assert.equal(delB.status, 200, delB.text);
    assert.equal(delB.data.ok, true);
    assert.equal(delB.data.filesFailed, 1);
  } finally { await h.cleanup(); }
});

test('#59: orphan cleanup respects permissions, import lock, 24h cutoff, version/staging refs, fee isolation, maxDelete and quota pruning', async () => {
  const h = await fixture();
  try {
    // Non-supervisor & cross-origin rejected
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.advisor.cookie})).status, 403);
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.writer.cookie})).status, 403);
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.student.cookie})).status, 403);
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, headers: {Origin: 'https://evil.example'}})).status, 403);

    const oldIso = new Date(Date.now() - 25 * 3600 * 1000).toISOString();
    const recentIso = new Date(Date.now() - 2 * 3600 * 1000).toISOString();

    const upReferenced = (await h.upload(h.advisor.cookie, '%PDF-1.7\nref')).data.upload;
    const upStagedRef = (await h.upload(h.advisor.cookie, '%PDF-1.7\nstaged')).data.upload;
    const upRecentOrphan = (await h.upload(h.advisor.cookie, '%PDF-1.7\nrecent')).data.upload;
    const upOldOrphan1 = (await h.upload(h.advisor.cookie, '%PDF-1.7\nold1')).data.upload;
    const upOldOrphan2 = (await h.upload(h.advisor.cookie, '%PDF-1.7\nold2')).data.upload;

    // Reference upReferenced in active versions
    assert.equal((await h.put('versions', {id: 'v-ref', documentId: 'doc-a', kind: 'upload', upload: {key: upReferenced.key}})).status, 200);
    // Reference upStagedRef in an import staging table
    await h.db.prepare("INSERT INTO records (tbl, id, student_id, data, updated_at) VALUES (?,?,?,?,?)")
      .bind('__imp:test-tok:versions', 'v-staged', 'stu-a', JSON.stringify({id: 'v-staged', kind: 'upload', upload: {key: upStagedRef.key}}), new Date().toISOString()).run();

    // Plant old fee & collect objects that must NEVER be touched
    const feeKey = 'fees/stu-a/bill-1/22345678-1234-4123-8123-123456789abc';
    const collectKey = 'settings/collect/22345678-1234-4123-8123-123456789abd';
    await h.files.put(feeKey, Buffer.from('%PDF-1.7\nfee'));
    await h.files.put(collectKey, Buffer.from('%PDF-1.7\nqr'));

    for (const k of [upReferenced.key, upStagedRef.key, upOldOrphan1.key, upOldOrphan2.key, feeKey, collectKey]) {
      await backdateLocalR2Object(h.files, k, oldIso);
    }
    await backdateLocalR2Object(h.files, upRecentOrphan.key, recentIso);

    // Plant stale quota row >7 days old to verify opportunistic pruning
    await h.db.prepare("INSERT INTO meta (key, value) VALUES (?, ?)").bind('file:quota:2020-01-01:olduser', '{"count":1,"bytes":10}').run();

    // Active import lock blocks cleanup with 409
    await h.db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)")
      .bind('__imp:lock', JSON.stringify({token: 't1', phase: 'staging', expiresAt: Date.now() + 60000})).run();
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, body: {dryRun: true}})).status, 409);
    await h.db.prepare("DELETE FROM meta WHERE key = '__imp:lock'").run();

    // Invalid body params rejected with 400
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, body: {maxDelete: 0}})).status, 400);
    assert.equal((await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, body: {dryRun: 'yes'}})).status, 400);

    // Dry run sees exactly the 2 old orphans without deleting
    const dry = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, body: {dryRun: true}});
    assert.equal(dry.status, 200, dry.text);
    assert.equal(dry.data.dryRun, true);
    assert.equal(dry.data.eligible, 2);
    assert.equal(dry.data.deleted, 0);
    assert.ok(await h.files.head(upOldOrphan1.key));
    assert.ok(await h.files.head(upOldOrphan2.key));

    // Real run with maxDelete: 1 deletes 1 and marks truncated: true
    const run1 = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, body: {maxDelete: 1}});
    assert.equal(run1.status, 200, run1.text);
    assert.equal(run1.data.deleted, 1);
    assert.equal(run1.data.truncated, true);

    // Second real run with empty body deletes remaining 1 orphan
    const run2 = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup});
    assert.equal(run2.status, 200, run2.text);
    assert.equal(run2.data.deleted, 1);
    assert.equal(run2.data.truncated, false);

    // Verify old orphans gone, everything else intact
    assert.equal(await h.files.head(upOldOrphan1.key), null);
    assert.equal(await h.files.head(upOldOrphan2.key), null);
    assert.ok(await h.files.head(upReferenced.key));
    assert.ok(await h.files.head(upStagedRef.key));
    assert.ok(await h.files.head(upRecentOrphan.key));
    assert.ok(await h.files.head(feeKey));
    assert.ok(await h.files.head(collectKey));

    // Stale quota pruned & audit logged
    const staleQuota = await h.db.prepare("SELECT key FROM meta WHERE key = 'file:quota:2020-01-01:olduser'").first();
    assert.equal(staleQuota, null);
    assert.ok((await h.audits()).some(r => r.action === 'file-orphan-cleanup'));
  } finally { await h.cleanup(); }
});

test('#59: backup import reports explicit warnings for missing/invalid upload files and unbound storage', async () => {
  const h = await fixture();
  try {
    const up = (await h.upload(h.advisor.cookie, '%PDF-1.7\nexisting')).data.upload;
    const missingKey = 'docs/stu-a/doc-a/32345678-1234-4123-8123-123456789abc';
    const backup = {
      format: 'fq-admissions',
      version: 2,
      students: [{id: 'stu-a', name: 'Synthetic A', advisorId: h.advisor.id}],
      documents: [{id: 'doc-a', studentId: 'stu-a', title: 'Essay A'}],
      versions: [
        {id: 'v-ok', studentId: 'stu-a', documentId: 'doc-a', kind: 'upload', upload: up},
        {id: 'v-missing', studentId: 'stu-a', documentId: 'doc-a', kind: 'upload', upload: {key: missingKey, name: 'gone.pdf', size: 10, type: 'application/pdf'}},
        {id: 'v-bad', studentId: 'stu-a', documentId: 'doc-a', kind: 'upload', upload: {key: 'fees/stu-a/bill-1/bad'}},
        {id: 'v-text', studentId: 'stu-a', documentId: 'doc-a', kind: 'text', text: 'Normal text'}
      ]
    };

    const imp = await h.call('/api/admin/import', {method: 'POST', cookie: h.sup, body: backup});
    assert.equal(imp.status, 200, imp.text);
    assert.equal(imp.data.ok, true);
    assert.equal(imp.data.warnings.length, 2);
    assert.deepEqual(
      imp.data.warnings.map(w => [w.versionId, w.reason]).sort(),
      [['v-bad', 'invalid-key'], ['v-missing', 'missing']]
    );
    const impAudit = (await h.audits()).find(r => r.action === 'import');
    assert.ok(impAudit && impAudit.detail.includes('missingUploadFiles=2'));

    // Backup with only existing upload -> empty warnings
    const cleanImp = await h.call('/api/admin/import', {
      method: 'POST',
      cookie: h.sup,
      body: {...backup, versions: [backup.versions[0], backup.versions[3]]}
    });
    assert.equal(cleanImp.status, 200, cleanImp.text);
    assert.deepEqual(cleanImp.data.warnings, []);
  } finally { await h.cleanup(); }

  // Unbound FILES environment still warns instead of silently succeeding
  const hUnbound = await fixture({}, false);
  try {
    const imp = await hUnbound.call('/api/admin/import', {
      method: 'POST',
      cookie: hUnbound.sup,
      body: {
        format: 'fq-admissions',
        version: 2,
        versions: [{id: 'v-u1', studentId: 'stu-a', documentId: 'doc-a', kind: 'upload', upload: {key: 'docs/stu-a/doc-a/42345678-1234-4123-8123-123456789abc'}}]
      }
    });
    assert.equal(imp.status, 200, imp.text);
    assert.equal(imp.data.warnings.length, 1);
    assert.equal(imp.data.warnings[0].reason, 'storage-unconfigured');
  } finally { await hUnbound.cleanup(); }
});

test('#59: LocalR2 list pagination and batch delete work deterministically', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'fq-localr2-'));
  try {
    const r2 = new LocalR2(dir);
    for (const k of ['docs/a/1', 'docs/a/2', 'docs/a/3', 'fees/a/1']) {
      await r2.put(k, Buffer.from(k));
    }
    const p1 = await r2.list({prefix: 'docs/', limit: 2});
    assert.deepEqual(p1.objects.map(o => o.key), ['docs/a/1', 'docs/a/2']);
    assert.equal(p1.truncated, true);
    const p2 = await r2.list({prefix: 'docs/', limit: 2, cursor: p1.cursor});
    assert.deepEqual(p2.objects.map(o => o.key), ['docs/a/3']);
    assert.equal(p2.truncated, false);
    await r2.delete(['docs/a/1', 'docs/a/3']);
    const after = await r2.list({prefix: 'docs/'});
    assert.deepEqual(after.objects.map(o => o.key), ['docs/a/2']);
    assert.ok(await r2.head('fees/a/1'));
  } finally { await rm(dir, {recursive: true, force: true}); }
});

test('#59 hardening: first upload exceeding daily byte cap returns 429 and corrupt quota meta row recovers cleanly', async () => {
  const h = await fixture({FILE_DAILY_UPLOAD_COUNT: '5', FILE_DAILY_UPLOAD_BYTES: '20'});
  try {
    // First upload of the day (no meta row yet) larger than 20 bytes -> 429
    const b25 = '%PDF-1.7\n' + 'x'.repeat(16);
    assert.equal(Buffer.byteLength(b25), 25);
    assert.equal((await h.upload(h.advisor.cookie, b25)).status, 429);

    // Plant malformed JSON into today's quota row -> must recover cleanly instead of 500
    const day = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    await h.db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)").bind(`file:quota:${day}:${h.advisor.id}`, '{corrupt-json').run();
    const ok = await h.upload(h.advisor.cookie, '%PDF-1.7\nok');
    assert.equal(ok.status, 200, ok.text);
  } finally { await h.cleanup(); }
});

test('#59 hardening: cleanup rejects >4KB body (413), holds __imp:lock against concurrent cleanup/import, and re-checks versions before delete', async () => {
  const h = await fixture();
  try {
    // Oversize cleanup body -> 413
    const big = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup, rawBody: ' '.repeat(5000), headers: {'Content-Type': 'application/json'}});
    assert.equal(big.status, 413);

    // Prepare an >24h orphan that gets newly referenced mid-list (TOCTOU test)
    const up = (await h.upload(h.advisor.cookie, '%PDF-1.7\nrace')).data.upload;
    const oldIso = new Date(Date.now() - 25 * 3600 * 1000).toISOString();
    await backdateLocalR2Object(h.files, up.key, oldIso);

    const origList = h.files.list.bind(h.files);
    let injected = false;
    let concurrentCleanupStatus = 0;
    h.files.list = async (opts) => {
      const page = await origList(opts);
      if (!injected) {
        injected = true;
        // Concurrent cleanup must see 409 while lock is held
        const second = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup});
        concurrentCleanupStatus = second.status;
        // Reference the >24h object in versions right during R2 pagination
        await h.put('versions', {id: 'v-mid-race', documentId: 'doc-a', kind: 'upload', upload: {key: up.key}});
      }
      return page;
    };

    const first = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup});
    assert.equal(first.status, 200, first.text);
    assert.equal(concurrentCleanupStatus, 409);
    assert.equal(first.data.deleted, 0);
    // Object spared by pre-delete re-check!
    assert.ok(await h.files.head(up.key));
    // Lock released cleanly after completion
    assert.equal(await h.db.prepare("SELECT key FROM meta WHERE key = '__imp:lock'").first(), null);
  } finally { await h.cleanup(); }
});

test('#59 hardening: large backup import uses list() instead of N head() subrequests and circuit-breaks delete outage', async () => {
  const h = await fixture();
  try {
    const existing = (await h.upload(h.advisor.cookie, '%PDF-1.7\nreal')).data.upload;
    const versions = [{id: 'v-0', studentId: 'stu-a', documentId: 'doc-a', kind: 'upload', upload: existing}];
    for (let i = 1; i <= 25; i++) {
      const hex = String(i).padStart(12, '0');
      versions.push({
        id: `v-${i}`,
        studentId: 'stu-a',
        documentId: 'doc-a',
        kind: 'upload',
        upload: {key: `docs/stu-a/doc-a/12345678-1234-4123-8123-${hex}`}
      });
    }
    let headCalls = 0;
    const origHead = h.files.head.bind(h.files);
    h.files.head = async (k) => { headCalls++; return origHead(k); };
    const imp = await h.call('/api/admin/import', {
      method: 'POST',
      cookie: h.sup,
      body: {
        format: 'fq-admissions',
        version: 2,
        students: [{id: 'stu-a', name: 'Synthetic A', advisorId: h.advisor.id}],
        documents: [{id: 'doc-a', studentId: 'stu-a', title: 'Essay A'}],
        versions
      }
    });
    assert.equal(imp.status, 200, imp.text);
    assert.equal(imp.data.warnings.length, 25);
    // Because >20 keys used list() and list was not truncated, 0 individual head() calls were needed
    assert.equal(headCalls, 0);

    // Circuit-breaker: 10 failing deletes should stop after 1 batch + 3 single attempts = 4 calls
    const oldIso = new Date(Date.now() - 25 * 3600 * 1000).toISOString();
    for (let i = 0; i < 10; i++) {
      const k = `docs/stu-a/doc-a/99999999-1234-4123-8123-${String(i).padStart(12, '0')}`;
      await h.files.put(k, Buffer.from('%PDF-1.7\nx'));
      await backdateLocalR2Object(h.files, k, oldIso);
    }
    let deleteCalls = 0;
    h.files.delete = async () => { deleteCalls++; throw new Error('R2 outage'); };
    const cleanup = await h.call('/api/admin/files/cleanup', {method: 'POST', cookie: h.sup});
    assert.equal(cleanup.status, 200, cleanup.text);
    assert.equal(cleanup.data.deleted, 0);
    assert.equal(cleanup.data.failed, 10);
    assert.equal(deleteCalls, 4);
  } finally { await h.cleanup(); }
});
