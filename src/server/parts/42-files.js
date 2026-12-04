const fqFileLimit = 20 * 1024 * 1024;
const fqFileTypes = {
  pdf:['application/pdf'], doc:['application/msword'],
  docx:['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  pages:['application/vnd.apple.pages','application/x-iwork-pages-sffpages'],
  txt:['text/plain'], md:['text/markdown','text/plain'], rtf:['application/rtf','text/rtf'],
  jpg:['image/jpeg'], jpeg:['image/jpeg'], png:['image/png']
};
function fqFileName(value) {
  if (typeof value !== 'string' || !value.trim() || /[\\/\x00-\x1f\x7f]/.test(value) || new TextEncoder().encode(value).length > 255) throw new I(400,'文件名无效');
  return value.trim();
}
function fqFileType(name, contentType) {
  const extension = name.split('.').pop().toLowerCase(), type = String(contentType || '').split(';')[0].trim().toLowerCase();
  if (!Object.hasOwn(fqFileTypes,extension) || !fqFileTypes[extension].includes(type)) throw new I(415,'文件扩展名或类型不支持');
  return {extension,type};
}
function fqFileSignature(bytes, extension) {
  const starts = values => values.every((value,index) => bytes[index] === value);
  let valid = false;
  if (extension === 'pdf') valid = starts([37,80,68,70,45]);
  else if (extension === 'doc') valid = starts([208,207,17,224,161,177,26,225]);
  else if (extension === 'docx' || extension === 'pages') valid = starts([80,75,3,4]) || starts([80,75,5,6]) || starts([80,75,7,8]);
  else if (extension === 'jpg' || extension === 'jpeg') valid = starts([255,216,255]);
  else if (extension === 'png') valid = starts([137,80,78,71,13,10,26,10]);
  else if (extension === 'rtf') valid = starts([123,92,114,116,102]);
  else {
    try {
      const decoder = new TextDecoder('utf-8',{fatal:true});
      for (let offset = 0; offset < bytes.length; offset += 65536) {
        const chunk = bytes.subarray(offset,offset + 65536);
        if (chunk.includes(0)) throw new Error('Binary text');
        decoder.decode(chunk,{stream:true});
      }
      decoder.decode(); valid = true;
    } catch { valid = false; }
  }
  if (!valid) throw new I(415,'文件内容与声明的类型不一致');
}
function fqFileKey(key) {
  if (typeof key !== 'string') throw new I(400,'文件键无效');
  const segments = key.split('/');
  if (segments.length !== 4 || segments[0] !== 'docs' || !Kn.test(segments[1]) || !Kn.test(segments[2]) || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(segments[3])) throw new I(400,'文件键无效');
  return {studentId:segments[1],documentId:segments[2]};
}
const fqFileDailyCountDefault = 50;
const fqFileDailyBytesDefault = 500 * 1024 * 1024;
const fqFileOrphanMinAgeMs = 24 * 60 * 60 * 1000;
const fqFileQuotaKeepDays = 7;

function fqFilePositiveInt(raw, fallback) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const text = String(raw).trim();
  if (!/^[1-9]\d*$/.test(text)) return fallback;
  const num = Number(text);
  return Number.isSafeInteger(num) && num >= 1 ? num : fallback;
}
function fqFileQuotaConfig(env) {
  return {
    maxCount: fqFilePositiveInt(env?.FILE_DAILY_UPLOAD_COUNT, fqFileDailyCountDefault),
    maxBytes: fqFilePositiveInt(env?.FILE_DAILY_UPLOAD_BYTES, fqFileDailyBytesDefault)
  };
}
function fqFileQuotaDay(nowMs = Date.now()) {
  return new Date(nowMs + 8 * 3600000).toISOString().slice(0, 10);
}
async function fqFileReserveQuota(env, userId, byteLength) {
  const {maxCount, maxBytes} = fqFileQuotaConfig(env);
  const key = 'file:quota:' + fqFileQuotaDay() + ':' + userId;
  const curCount = "CASE WHEN json_valid(meta.value) THEN MAX(0, COALESCE(CAST(json_extract(meta.value, '$.count') AS INTEGER), 0)) ELSE 0 END";
  const curBytes = "CASE WHEN json_valid(meta.value) THEN MAX(0, COALESCE(CAST(json_extract(meta.value, '$.bytes') AS INTEGER), 0)) ELSE 0 END";
  const result = await env.DB.prepare(
    "INSERT INTO meta (key, value) " +
    "SELECT ?, json_object('count', 1, 'bytes', ?) WHERE 1 <= ? AND ? <= ? " +
    "ON CONFLICT(key) DO UPDATE SET value = json_object(" +
    `'count', (${curCount}) + 1, ` +
    `'bytes', (${curBytes}) + ?) ` +
    `WHERE (${curCount}) + 1 <= ? AND (${curBytes}) + ? <= ?`
  ).bind(key, byteLength, maxCount, byteLength, maxBytes, byteLength, maxCount, byteLength, maxBytes).run();
  if (!result?.meta || result.meta.changes !== 1) throw new I(429, '今日文件上传已达上限（次数或总量），请明日再试或联系主管');
  return key;
}
async function fqFileReleaseQuota(env, key, byteLength) {
  try {
    const curCount = "CASE WHEN json_valid(value) THEN MAX(0, COALESCE(CAST(json_extract(value, '$.count') AS INTEGER), 0)) ELSE 0 END";
    const curBytes = "CASE WHEN json_valid(value) THEN MAX(0, COALESCE(CAST(json_extract(value, '$.bytes') AS INTEGER), 0)) ELSE 0 END";
    await env.DB.prepare(
      "UPDATE meta SET value = json_object(" +
      `'count', MAX(0, (${curCount}) - 1), ` +
      `'bytes', MAX(0, (${curBytes}) - ?)) ` +
      "WHERE key = ?"
    ).bind(byteLength, key).run();
  } catch {}
}
function fqFileStorage(storage, extraMethods = []) {
  const required = ['put','get','head', ...extraMethods];
  if (!storage || required.some(method => typeof storage[method] !== 'function')) throw new I(503,'文件存储未配置');
  return storage;
}
async function fqFileDeleteBatch(storage, keys) {
  const deleted = [], failed = [];
  let consecutiveSingleErrors = 0;
  for (let offset = 0; offset < keys.length; offset += 100) {
    const chunk = keys.slice(offset, offset + 100);
    if (consecutiveSingleErrors >= 3) {
      failed.push(...chunk);
      continue;
    }
    try {
      await storage.delete(chunk);
      deleted.push(...chunk);
      consecutiveSingleErrors = 0;
    } catch {
      for (let idx = 0; idx < chunk.length; idx++) {
        if (consecutiveSingleErrors >= 3) {
          failed.push(...chunk.slice(idx));
          break;
        }
        try {
          await storage.delete(chunk[idx]);
          deleted.push(chunk[idx]);
          consecutiveSingleErrors = 0;
        } catch {
          failed.push(chunk[idx]);
          consecutiveSingleErrors++;
        }
      }
    }
  }
  return {deleted, failed};
}
async function fqDeleteStudentDocFiles(env, studentId) {
  if (!Kn.test(studentId || '') || !env?.FILES || typeof env.FILES.list !== 'function' || typeof env.FILES.delete !== 'function') {
    return {skipped: true, deleted: 0, failed: 0, truncated: false};
  }
  const prefix = `docs/${studentId}/`;
  const keys = [];
  let cursor, truncated = false;
  try {
    for (let pageIndex = 0; pageIndex < 2; pageIndex++) {
      const page = await env.FILES.list(cursor ? {prefix, cursor, limit: 1000} : {prefix, limit: 1000});
      for (const object of page?.objects || []) {
        if (typeof object?.key === 'string' && object.key.startsWith(prefix)) keys.push(object.key);
      }
      if (!page?.truncated || !page?.cursor) { truncated = Boolean(page?.truncated); break; }
      cursor = page.cursor;
      truncated = true;
    }
  } catch {
    return {skipped: false, deleted: 0, failed: Math.max(1, keys.length), truncated: true};
  }
  const result = await fqFileDeleteBatch(env.FILES, keys);
  return {skipped: false, deleted: result.deleted.length, failed: result.failed.length, truncated};
}
async function fqPruneOldFileQuotas(env, nowMs) {
  try {
    const cutoff = fqFileQuotaDay(nowMs - fqFileQuotaKeepDays * 86400000);
    await env.DB.prepare(
      "DELETE FROM meta WHERE key GLOB 'file:quota:[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]:*' AND substr(key, 12, 10) < ?"
    ).bind(cutoff).run();
  } catch {}
}
async function fqReadReferencedUploadKeys(env) {
  const versionRows = (await env.DB.prepare("SELECT data FROM records WHERE tbl = 'versions' OR tbl GLOB '__imp:*:versions'").all()).results || [];
  const referenced = new Set();
  for (const row of versionRows) {
    let parsed;
    try { parsed = JSON.parse(row.data); }
    catch { throw new I(500, '文书版本记录损坏，已中止孤儿清理'); }
    if (parsed && parsed.kind === 'upload' && typeof parsed.upload?.key === 'string' && parsed.upload.key) {
      referenced.add(parsed.upload.key);
    }
  }
  return referenced;
}
async function fqCleanupOrphanDocFiles(env, user, options = {}) {
  if (!user || user.role !== 'supervisor') throw new I(403, '只有申请主管可以清理孤儿文件');
  if (options.dryRun !== undefined && typeof options.dryRun !== 'boolean') throw new I(400, 'dryRun 必须为布尔值');
  if (options.maxDelete !== undefined && (!Number.isInteger(options.maxDelete) || options.maxDelete < 1)) throw new I(400, 'maxDelete 必须为正整数');
  const dryRun = options.dryRun === true;
  const maxDelete = Math.min(options.maxDelete ?? 200, 500);
  const storage = fqFileStorage(env.FILES, ['list', 'delete']);
  const nowMs = Date.now();
  let lockToken = null;
  if (dryRun) {
    const lockRow = await env.DB.prepare('SELECT value FROM meta WHERE key = ?').bind(fqImportLockKey).first();
    if (lockRow) {
      let active = true;
      try {
        const lock = JSON.parse(lockRow.value);
        active = !Number.isFinite(Number(lock?.expiresAt)) || Number(lock.expiresAt) > nowMs;
      } catch { active = true; }
      if (active) throw new I(409, '备份导入或清理正在进行，请稍后再试');
    }
  } else {
    lockToken = crypto.randomUUID();
    const lockValue = JSON.stringify({token: lockToken, phase: 'cleanup', expiresAt: nowMs + 120000});
    const acquired = await env.DB.prepare(
      "INSERT INTO meta(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value " +
      "WHERE json_valid(meta.value) AND CAST(json_extract(meta.value,'$.expiresAt') AS INTEGER) <= ?"
    ).bind(fqImportLockKey, lockValue, nowMs).run();
    if (!acquired?.meta || acquired.meta.changes !== 1) throw new I(409, '备份导入或清理正在进行，请稍后再试');
  }
  try {
    const referenced = await fqReadReferencedUploadKeys(env);
    const eligibleKeys = [];
    let scanned = 0, cursor, truncated = false;
    for (let pageIndex = 0; pageIndex < 20; pageIndex++) {
      let page;
      try { page = await storage.list(cursor ? {prefix: 'docs/', cursor, limit: 1000} : {prefix: 'docs/', limit: 1000}); }
      catch { throw new I(502, '文件存储列表读取失败，请稍后重试'); }
      const objects = page?.objects || [];
      let reachedCap = false;
      for (const object of objects) {
        if (typeof object?.key !== 'string' || !object.key.startsWith('docs/')) continue;
        scanned++;
        if (referenced.has(object.key)) continue;
        const uploadedMs = object.uploaded instanceof Date ? object.uploaded.getTime() : Date.parse(object.uploaded);
        if (!Number.isFinite(uploadedMs) || nowMs - uploadedMs < fqFileOrphanMinAgeMs) continue;
        if (eligibleKeys.length >= maxDelete) { reachedCap = true; truncated = true; break; }
        eligibleKeys.push(object.key);
      }
      if (reachedCap) break;
      if (!page?.truncated || !page?.cursor) { truncated = Boolean(page?.truncated); break; }
      cursor = page.cursor;
      truncated = true;
    }
    if (dryRun) {
      return {ok: true, dryRun: true, scanned, eligible: eligibleKeys.length, deleted: 0, failed: 0, truncated, keys: eligibleKeys.slice(0, 100)};
    }
    // Re-verify lock ownership and referenced versions immediately before deleting objects.
    const stillOwned = await env.DB.prepare(
      "SELECT 1 AS ok FROM meta WHERE key = ? AND json_valid(value) AND json_extract(value,'$.token') = ? " +
      "AND json_extract(value,'$.phase') = 'cleanup' AND CAST(json_extract(value,'$.expiresAt') AS INTEGER) > ?"
    ).bind(fqImportLockKey, lockToken, Date.now()).first();
    if (!stillOwned) throw new I(409, '清理锁已失效，请重试');
    const latestReferenced = await fqReadReferencedUploadKeys(env);
    const finalKeys = eligibleKeys.filter(key => !latestReferenced.has(key));
    const result = await fqFileDeleteBatch(storage, finalKeys);
    await fqPruneOldFileQuotas(env, nowMs);
    await N(env, user.id, 'file-orphan-cleanup', 'files', '', `scanned=${scanned}, eligible=${finalKeys.length}, deleted=${result.deleted.length}, failed=${result.failed.length}, truncated=${truncated}`);
    return {ok: true, dryRun: false, scanned, eligible: finalKeys.length, deleted: result.deleted.length, failed: result.failed.length, truncated, keys: result.deleted.slice(0, 100)};
  } finally {
    if (lockToken) {
      try {
        await env.DB.prepare("DELETE FROM meta WHERE key = ? AND json_valid(value) AND json_extract(value,'$.token') = ?")
          .bind(fqImportLockKey, lockToken).run();
      } catch {}
    }
  }
}
async function fqCheckImportedUploadFiles(env, backup, tables) {
  if (!tables.includes('versions')) return {warnings: [], warningsTotal: 0, warningsTruncated: false};
  const uploads = (backup.versions || []).filter(row => row && row.kind === 'upload');
  if (!uploads.length) return {warnings: [], warningsTotal: 0, warningsTruncated: false};
  const warnings = [];
  let warningsTotal = 0;
  const pushWarning = (versionId, documentId, key, reason) => {
    warningsTotal++;
    if (warnings.length < 200) {
      warnings.push({
        versionId: typeof versionId === 'string' ? versionId.slice(0, 120) : '',
        documentId: typeof documentId === 'string' ? documentId.slice(0, 120) : '',
        key: typeof key === 'string' ? key.slice(0, 200) : '',
        reason
      });
    }
  };
  const hasHead = Boolean(env?.FILES && typeof env.FILES.head === 'function');
  const hasList = Boolean(env?.FILES && typeof env.FILES.list === 'function');
  const validEntries = [];
  const uniqueKeys = [];
  const seenKeys = new Set();
  for (const row of uploads) {
    const key = typeof row.upload?.key === 'string' ? row.upload.key : '';
    let keyValid = false;
    try { fqFileKey(key); keyValid = true; } catch {}
    if (!keyValid) {
      pushWarning(row.id, row.documentId, key, 'invalid-key');
      continue;
    }
    if (!hasHead) {
      pushWarning(row.id, row.documentId, key, 'storage-unconfigured');
      continue;
    }
    validEntries.push({versionId: row.id, documentId: row.documentId, key});
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      uniqueKeys.push(key);
    }
  }
  const statusByKey = new Map();
  if (uniqueKeys.length > 20 && hasList) {
    const present = new Set();
    let cursor, listTruncated = false, listFailed = false;
    try {
      for (let pageIndex = 0; pageIndex < 20; pageIndex++) {
        const page = await env.FILES.list(cursor ? {prefix: 'docs/', cursor, limit: 1000} : {prefix: 'docs/', limit: 1000});
        for (const object of page?.objects || []) {
          if (typeof object?.key === 'string') present.add(object.key);
        }
        if (!page?.truncated || !page?.cursor) { listTruncated = Boolean(page?.truncated); break; }
        cursor = page.cursor;
        listTruncated = true;
      }
    } catch { listFailed = true; }
    for (const key of uniqueKeys) {
      if (present.has(key)) statusByKey.set(key, 'ok');
      else if (listFailed) statusByKey.set(key, 'storage-error');
      else if (!listTruncated) statusByKey.set(key, 'missing');
    }
  }
  const remaining = uniqueKeys.filter(key => !statusByKey.has(key));
  const maxHeadChecks = 40;
  const toHead = remaining.slice(0, maxHeadChecks);
  for (let offset = 0; offset < toHead.length; offset += 10) {
    const chunk = toHead.slice(offset, offset + 10);
    const results = await Promise.all(chunk.map(async key => {
      try { return [key, (await env.FILES.head(key)) ? 'ok' : 'missing']; }
      catch { return [key, 'storage-error']; }
    }));
    for (const [key, status] of results) statusByKey.set(key, status);
  }
  for (const entry of validEntries) {
    const status = statusByKey.get(entry.key) || 'check-truncated';
    if (status !== 'ok') pushWarning(entry.versionId, entry.documentId, entry.key, status);
  }
  return {warnings, warningsTotal, warningsTruncated: warningsTotal > warnings.length};
}
async function fqFileObject(storage, key, method) {
  try { return await storage[method](key); }
  catch { throw new I(502,'文件读取失败，请稍后重试'); }
}
function fqFileInfo(object) {
  if (!object) throw new I(404,'文件不存在');
  // R2 读回的 customMetadata 键名大小写不作假设（S3 兼容层会转小写），统一按小写匹配。
  const meta = Object.fromEntries(Object.entries(object.customMetadata || {}).map(([k,v]) => [String(k).toLowerCase(),v]));
  const name = fqFileName(meta.filename), {type, extension} = fqFileType(name,object.httpMetadata?.contentType);
  const size = object.size, sha256 = meta.sha256;
  if (!Number.isSafeInteger(size) || size < 0 || size > fqFileLimit || !/^[0-9a-f]{64}$/.test(sha256 || '')) throw new I(409,'文件元数据无效');
  return {key:object.key,name,size,type,extension,sha256};
}
async function fqFileVersion(storage, key, document) {
  const parsed = fqFileKey(key);
  if (parsed.studentId !== document.studentId || parsed.documentId !== document.id) throw new I(403,'文件不属于当前文书');
  const object = await fqFileObject(fqFileStorage(storage),key,'head');
  if (!object) throw new I(409,'上传文件不存在，请重新上传');
  if (object.key !== key) throw new I(409,'文件键与存储元数据不一致');
  const info = fqFileInfo(object);
  return {key:info.key,name:info.name,size:info.size,type:info.type,sha256:info.sha256};
}
function fqFileWriteAccess(context, document) {
  if (!(document.writerId === context.user.id || De(context,document.studentId))) throw new I(403,'只有负责的文书老师或顾问可以上传文件');
  if (document.archived === true) throw new I(409,'文书已归档，请先恢复后操作');
  if (!['drafting','revising'].includes(document.status || 'drafting')) throw new I(403,'文书当前不在撰写 / 修改阶段');
}
async function fqFiles(request, env, user, url) {
  let fqFeeDownload=false;
  if(url.pathname.startsWith('/api/files/')) {
    try {const key=decodeURIComponent(url.pathname.slice('/api/files/'.length));fqFeeDownload=key.startsWith('fees/')||key.startsWith('settings/collect/');} catch {}
  }
  if((url.pathname==='/api/files'&&(url.searchParams.has('billId')||url.searchParams.has('purpose')))||fqFeeDownload) return fqFeeFiles(request,env,user,url);
  if (url.pathname === '/api/files' && request.method === 'POST') {
    const documentId = url.searchParams.get('documentId');
    if (!Kn.test(documentId || '')) throw new I(400,'文书编号无效');
    const document = await ue(env,'documents',documentId);
    if (!document) throw new I(404,'文书不存在');
    fqFileWriteAccess(await de(env,user),document);
    const storage = fqFileStorage(env.FILES);
    let name;
    try { name = decodeURIComponent(request.headers.get('X-File-Name') || ''); }
    catch { throw new I(400,'文件名编码无效'); }
    name = fqFileName(name);
    const {type,extension} = fqFileType(name,request.headers.get('Content-Type'));
    const bytes = await fqReadLimitedBody(request,fqFileLimit);
    fqFileSignature(bytes,extension);
    const latest = await ue(env,'documents',documentId);
    if (!latest) throw new I(404,'文书不存在');
    fqFileWriteAccess(await de(env,user),latest);
    const sha256 = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),value=>value.toString(16).padStart(2,'0')).join('');
    const key = `docs/${latest.studentId}/${latest.id}/${crypto.randomUUID()}`;
    // Also reject legacy malformed IDs before deriving any object key.
    fqFileKey(key);
    const quotaKey = await fqFileReserveQuota(env, user.id, bytes.byteLength);
    try { await storage.put(key,bytes,{httpMetadata:{contentType:type},customMetadata:{uploadedBy:user.id,fileName:name,sha256}}); }
    catch {
      await fqFileReleaseQuota(env, quotaKey, bytes.byteLength);
      throw new I(502,'文件上传失败，请稍后重试');
    }
    await N(env, user.id, 'file-upload', 'documents', latest.id, `${key} (${bytes.byteLength}B)`);
    return D({upload:{key,name,size:bytes.byteLength,type,sha256}});
  }
  if (url.pathname.startsWith('/api/files/') && ['GET','HEAD'].includes(request.method)) {
    let key;
    try { key = decodeURIComponent(url.pathname.slice('/api/files/'.length)); }
    catch { throw new I(400,'文件键编码无效'); }
    const parsed = fqFileKey(key), context = await de(env,user);
    if (!$e(context,parsed.studentId)) throw new I(403,'没有这位学生的文件访问权限');
    const storage = fqFileStorage(env.FILES);
    const object = await fqFileObject(storage,key,request.method === 'HEAD' ? 'head' : 'get');
    const info = fqFileInfo(object);
    if (request.method === 'GET') await N(env, user.id, 'file-download', 'documents', parsed.documentId, key);
    const name = encodeURIComponent(info.name).replace(/[!'()*]/g,value=>'%'+value.charCodeAt(0).toString(16).toUpperCase());
    return Te(new Response(request.method === 'HEAD' ? null : object.body,{headers:{
      'Content-Type':info.type,'Content-Length':String(info.size),
      'Content-Disposition':`attachment; filename="download.${info.extension}"; filename*=UTF-8''${name}`,
      'X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store'
    }}));
  }
  throw new I(405,'不支持的文件操作');
}
