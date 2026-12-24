var qn = ["CREATE TABLE IF NOT EXISTS records (tbl TEXT NOT NULL, id TEXT NOT NULL, student_id TEXT, data TEXT NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (tbl, id))", "CREATE INDEX IF NOT EXISTS records_student ON records (tbl, student_id)", "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL, role TEXT NOT NULL, student_id TEXT, active INTEGER NOT NULL DEFAULT 1, pw_hash TEXT, pw_salt TEXT, must_change INTEGER NOT NULL DEFAULT 1, created_at TEXT, updated_at TEXT, last_login TEXT)", "CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER, ip TEXT, ua TEXT)", "CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER, locked_until INTEGER, updated_at INTEGER)", "CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)", "CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, user_id TEXT, action TEXT, tbl TEXT, rec_id TEXT, detail TEXT)"],
  Wt = new WeakSet(),
  fqCfD1Ready = !1,
  fqCachedBootStamp = "";
function fqFastRev(str) {
  const s = String(str || "");
  let h1 = 2166136261 >>> 0, h2 = 5381 >>> 0;
  for (let k = 0; k < s.length; k++) {
    const c = s.charCodeAt(k);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = (Math.imul(h2, 33) ^ c) >>> 0;
  }
  return s.length.toString(36) + "-" + h1.toString(36) + h2.toString(36);
}
function fqBootStamp() {
  if (!fqCachedBootStamp) {
    const schools = Array.isArray(Ye?.reqdb?.schools) ? Ye.reqdb.schools : [];
    const sig = schools.map(s => `${s.id}:${s.logo || ""}:${s.logoBg || ""}:${(s.portals || []).length}`).join("|");
    fqCachedBootStamp = `boot:v1:${Ye?.reqdb?.taxonomy?.version || 0}:${schools.length}:${fqFastRev(sig)}`;
  }
  return fqCachedBootStamp;
}
globalThis.__fqResetCfD1Ready = () => { fqCfD1Ready = !1; fqCachedBootStamp = ""; };
async function Hn(t) {
  if (!t.DB) throw new I(500, "\u7533\u8BF7\u7CFB\u7EDF\u672A\u7ED1\u5B9A D1 \u6570\u636E\u5E93\uFF08wrangler.toml \u4E2D\u7684 APPLY_DB\uFF09");
  const isCfD1 = t.DB.constructor?.name === "D1Database";
  if (isCfD1) {
    if (fqCfD1Ready) return;
    try {
      const boot = await t.DB.prepare("SELECT value FROM meta WHERE key = 'fq:boot_ready'").first();
      if (boot && boot.value === fqBootStamp()) {
        fqCfD1Ready = !0;
        return;
      }
    } catch {}
  } else if (Wt.has(t.DB)) {
    return;
  }
  await t.DB.batch([...qn, ...Ht].map(e => t.DB.prepare(e)));
  let hasHead = !1;
  try {
    let e = await t.DB.prepare("SELECT value FROM meta WHERE key = 'reqdb:head'").first();
    if (e && e.value) {
      hasHead = !0;
      let i = JSON.parse(e.value);
      if (i && i.format === "fantasme-reqdb" && Array.isArray(i.schools) && i.schools.some(s => s.id === "rcm") && Array.isArray(Ye?.reqdb?.schools)) {
        let n = new Set(i.schools.map(s => s.id)),
          o = Ye.reqdb.schools.filter(s => !n.has(s.id)&&!(i._deletedSchoolIds||[]).includes(s.id));
        const before=JSON.stringify(i);
        i.taxonomy ||= {};
        for(const key of ['groups','majors','platforms']) {
          const base=Ye.reqdb.taxonomy?.[key]||(key==='platforms'?FQ_DEFAULT_PLATFORMS:[]);
          if(i.taxonomy[key]==null||Array.isArray(i.taxonomy[key])) {
            const rows=i.taxonomy[key]||[],ids=new Set(rows.map(row=>row.id));
            i.taxonomy[key]=[...rows,...base.filter(row=>!ids.has(row.id))];
          }
        }
        if(Number(i.taxonomy.version||0)<Number(Ye.reqdb.taxonomy?.version||0))i.taxonomy.version=Ye.reqdb.taxonomy.version;
        for (const school of i.schools) {
          const seed=Ye.reqdb.schools.find(item=>item.id===school.id);if(!seed)continue;
          for(const key of ['logo','logoBg','portals'])if(Object.hasOwn(seed,key)&&!Object.hasOwn(school,key))school[key]=seed[key];
        }
        if (o.length || before!==JSON.stringify(i)) {
          let r = [];
          for (let s of o) {
            let a = (Ye.reqdb.records || []).filter(c => c.school === s.id);
            i.schools.push(Object.assign({}, s, { recordCount: a.length }));
            r.push(t.DB.prepare("INSERT OR IGNORE INTO meta (key, value) VALUES (?,?)").bind("reqdb:school:" + s.id, JSON.stringify(a)));
          }
          r.push(t.DB.prepare("UPDATE meta SET value=? WHERE key='reqdb:head' AND value=?").bind(JSON.stringify(i),e.value));
          await t.DB.batch(r);
        }
      }
    }
  } catch {}
  if (isCfD1) {
    if (hasHead) {
      try {
        await t.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('fq:boot_ready', ?)").bind(fqBootStamp()).run();
        fqCfD1Ready = !0;
      } catch {}
    }
  } else {
    Wt.add(t.DB);
  }
}
var I = class extends Error {
    constructor(e, i, n) {
      super(i), this.status = e, this.extra = n;
    }
  },
  ot = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'"
  };
function Te(t, e = {}) {
  let i = new Response(t.body, t);
  for (let [n, o] of Object.entries({
    ...ot,
    ...e
  })) i.headers.set(n, o);
  return i;
}
var D = (t, e = 200, i = {}) => new Response(JSON.stringify(t), {
  status: e,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...ot,
    ...i
  }
});
// Bound raw bytes before parsing or allocating JSON; Content-Length is only an early check.
async function fqReadLimitedBody(request, limit) {
  const declared = request.headers.get('Content-Length');
  if (declared !== null && /^\d+$/.test(declared) && Number(declared) > limit) throw new I(413, '请求体超过大小限制');
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader(), chunks = []; let size = 0;
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel().catch(() => {}); throw new I(413, '请求体超过大小限制'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk,offset); offset += chunk.byteLength; }
  return bytes;
}
async function fqReadImportRequest(request) {
  const bytes = await fqReadLimitedBody(request,20 * 1024 * 1024);
  try { return JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw new I(400, '请求内容不是有效的 JSON'); }
}
async function X(t) {
  try {
    return await t.json();
  } catch {
    throw new I(400, "\u8BF7\u6C42\u5185\u5BB9\u4E0D\u662F\u6709\u6548\u7684 JSON");
  }
}
var j = () => new Date().toISOString(),
  Kn = /^[A-Za-z0-9_-]{2,80}$/;
async function Vn(t, e, i) {
  if (e.role !== "supervisor") throw new I(403, "\u53EA\u6709\u7533\u8BF7\u4E3B\u7BA1\u53EF\u4EE5\u5F7B\u5E95\u5220\u9664\u5B66\u751F");
  let n = await ue(t, "students", i);
  if (!n) throw new I(404, "\u5B66\u751F\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664");
  let o = (await t.DB.prepare("SELECT tbl, COUNT(*) AS n FROM records WHERE student_id = ? AND tbl NOT GLOB '__imp:*' GROUP BY tbl").bind(i).all()).results,
    r = (await t.DB.prepare("SELECT id FROM users WHERE role = 'student' AND student_id = ?").bind(i).all()).results.map(s => s.id);
  await t.DB.batch([t.DB.prepare("DELETE FROM records WHERE student_id = ?").bind(i), t.DB.prepare("DELETE FROM records WHERE tbl = 'students' AND id = ?").bind(i), ...r.map(s => t.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(s)), t.DB.prepare("DELETE FROM users WHERE role = 'student' AND student_id = ?").bind(i)]);
  let f = await fqDeleteStudentDocFiles(t, i),
    fDetail = f.skipped ? "" : (f.deleted || f.failed ? `\uFF0C\u6587\u4E66\u6587\u4EF6 ${f.deleted}` + (f.failed ? `\uFF08\u5931\u8D25 ${f.failed}\uFF09` : "") : "");
  return await N(t, e.id, "student-purge", "students", i, `${n.name || ""}\uFF1A` + o.map(s => `${s.tbl} ${s.n}`).join("\uFF0C") + (r.length ? `\uFF0C\u5B66\u751F\u8D26\u53F7 ${r.length}` : "") + fDetail), D(f.skipped ? {
    ok: !0
  } : {
    ok: !0,
    filesDeleted: f.deleted,
    filesFailed: f.failed,
    filesTruncated: f.truncated
  });
}
async function N(t, e, i, n = "", o = "", r = "") {
  try {
    await t.DB.prepare("INSERT INTO audit (at, user_id, action, tbl, rec_id, detail) VALUES (?,?,?,?,?,?)").bind(j(), e || "", i, n, o, String(r).slice(0, 500)).run();
  } catch {}
}
async function ue(t, e, i) {
  let n = await t.DB.prepare("SELECT data FROM records WHERE tbl = ? AND id = ?").bind(e, i).first();
  return n ? JSON.parse(n.data) : null;
}
function Yt(t, e, i) {
  return t.DB.prepare("INSERT INTO records (tbl, id, student_id, data, updated_at) VALUES (?,?,?,?,?) ON CONFLICT(tbl, id) DO UPDATE SET student_id = excluded.student_id, data = excluded.data, updated_at = excluded.updated_at").bind(e, i.id, e === "students" ? i.id : i.studentId || null, JSON.stringify(i), i.updatedAt);
}
async function Zt(t) {
  return (await t.DB.prepare("SELECT * FROM users ORDER BY created_at").all()).results.map(se);
}
function fqValidateImportReqdb(e) {
  Object.assign(e || {}, fqNormalizeReqdb(e));
}
async function at(t, e) {
  // Keep authored seed fields distinct from normalized storage defaults.
  e = fqNormalizeReqdb(e);
  let n = (await t.DB.prepare("SELECT key FROM meta WHERE key LIKE 'reqdb:school:%'").all()).results.map(r => r.key).map(r => t.DB.prepare("DELETE FROM meta WHERE key = ?").bind(r)),
    o = {};
  for (let r of e.schools) {
    let s = e.records.filter(a => a.school === r.id);
    o[r.id] = s.length, n.push(t.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?,?)").bind("reqdb:school:" + r.id, JSON.stringify(s)));
  }
  n.push(t.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?,?)").bind("reqdb:head", JSON.stringify({
    format: e.format,
    version: e.version,
    exportedAt: e.exportedAt,
    taxonomy: e.taxonomy,
    schools: e.schools.map(r => Object.assign({}, r, {
      recordCount: o[r.id] || 0
    }))
  })));
  if (t.DB.constructor?.name === "D1Database") n.push(t.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('fq:boot_ready', ?)").bind(fqBootStamp()));
  await t.DB.batch(n);
  if (t.DB.constructor?.name === "D1Database") fqCfD1Ready = !0;
}
async function xe(t) {
  let e = await t.DB.prepare("SELECT value FROM meta WHERE key = 'reqdb:head'").first();
  if (!e || !e.value) return null;
  const parsed = JSON.parse(e.value);
  if (parsed && typeof parsed === "object") Object.defineProperty(parsed, "_rawRev", { value: fqFastRev(e.value), enumerable: !1 });
  return parsed;
}
async function Xt(t) {
  let e = await xe(t);
  if (!e) return null;
  let i = (await t.DB.prepare("SELECT value FROM meta WHERE key LIKE 'reqdb:school:%'").all()).results;
  return {
    format: e.format,
    version: e.version,
    exportedAt: e.exportedAt,
    taxonomy: e.taxonomy,
    schools: e.schools.map(n => {
      let o = Object.assign({}, n);
      return delete o.recordCount, o;
    }),
    records: i.flatMap(n => JSON.parse(n.value))
  };
}
async function rt(t, e, {
  wipe: i = !1
} = {}) {
  let n = [];
  i && n.push(t.DB.prepare("DELETE FROM records"));
  let o = j();
  for (let r of we.filter(table => !['boardTasks','feeBills'].includes(table))) for (let s of e[r] || []) s.updatedAt = s.updatedAt || o, s.createdAt = s.createdAt || o, n.push(Yt(t, r, s));
  for (let r = 0; r < n.length; r += 80) await t.DB.batch(n.slice(r, r + 80));
}
async function Jt(t, e) {
  await rt(t, Ze, {
    wipe: !0
  });
  let i = j(),
    n = [],
    o = [t.DB.prepare("DELETE FROM users WHERE id != ?").bind(e || "")];
  for (let r of Ze.users || []) {
    if (r.role === "supervisor" && e) continue;
    let s = ee(),
      a = await H(s);
    n.push({
      name: r.name,
      role: r.role,
      username: r.username,
      password: s
    }), o.push(t.DB.prepare("INSERT OR REPLACE INTO users (id, username, name, role, student_id, active, pw_hash, pw_salt, must_change, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(r.id, r.username, r.name, r.role, r.studentId || null, 1, a.hash, a.salt, 1, i, i));
  }
  return await t.DB.batch(o), e && (await t.DB.prepare(`UPDATE records SET data = REPLACE(data, '"u-sup"', ?) WHERE data LIKE '%"u-sup"%'`).bind(JSON.stringify(e)).run()), n;
}

// Shared fallbacks are public platform entry points, never school-specific codes.
const FQ_DEFAULT_PLATFORMS = [
  ['ucas_conservatoires','UCAS Conservatoires','英国音乐学院主网申','shared','https://www.ucas.com/conservatoires'],
  ['ucas_ug','UCAS Undergraduate','英国综合大学本科','shared','https://www.ucas.com'],
  ['common_app','Common App','美国本科通用网申','shared','https://apply.commonapp.org'],
  ['acceptd','Acceptd','音乐预审与作品集平台','media','https://app.getacceptd.com'],
  ['slideroom','SlideRoom','艺术与音乐作品集平台','media','https://www.slideroom.com'],
  ['embark','Embark','院校预审与面试系统','media','https://app.embark.com'],
  ['decision_desk','DecisionDesk','院校媒体评审平台','media','https://www.decisiondesk.com'],
  ['school_portal','学校官网网申','院校自有申请系统','direct',''],
  ['direct','学校直申','院校官网直申','direct',''],['other','其他平台','其他申请渠道','other','']
].map(([id,name,zh,kind,url])=>({id,name,zh,kind,url,hint:''}));
const fqSchoolLogoStatic=/^\/school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg)$/;
const fqSchoolLogoKey=/^logos\/[A-Za-z0-9_-]{1,64}\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(png|webp|jpg)$/;
function fqReqdbText(value,max,label,required=false){
  if(value===undefined&&!required)return '';
  if(typeof value!=='string'||value.length>max||(required&&!value.trim()))throw new I(400,label+'格式无效');
  return value.trim();
}
function fqReqdbUrl(value,required=false){
  const text=fqReqdbText(value,500,'链接',required);if(!text)return text;
  let url;try{url=new URL(text);}catch{}
  if(!/^https?:\/\//i.test(text)||!url||!['https:','http:'].includes(url.protocol))throw new I(400,'链接仅支持 http:// 或 https://');return text;
}
function fqValidateSchoolLogo(value=''){
  if(typeof value!=='string'||(value!==''&&!fqSchoolLogoStatic.test(value)&&!(value.startsWith('/api/reqdb/logo/')&&fqSchoolLogoKey.test(value.slice(16)))))throw new I(400,'院校 Logo 路径无效');
  return value;
}
function fqValidateLogoBg(value=''){
  if(typeof value!=='string'||value!==''&&!/^#[0-9A-Fa-f]{3}([0-9A-Fa-f]{3})?$/.test(value))throw new I(400,'Logo 背景颜色无效');return value;
}
function fqValidatePortals(value=[]){
  if(!Array.isArray(value)||value.length>12)throw new I(400,'申请通道最多 12 项');const ids=new Set();
  return value.map((item,index)=>{
    if(!item||typeof item!=='object'||Array.isArray(item))throw new I(400,'申请通道格式无效');
    const id=item.id===undefined?'p-'+index:item.id,platform=item.platform===undefined?'school_portal':item.platform,role=item.role===undefined?'primary':item.role,levels=item.levels===undefined?['UG','PG']:item.levels;
    if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(id)||ids.has(id)||typeof platform!=='string'||!/^[a-z0-9_-]{1,40}$/.test(platform)||!['primary','media','status','info'].includes(role)||!Array.isArray(levels)||!levels.length||levels.some(level=>!['UG','PG','ALL'].includes(level)))throw new I(400,'申请通道字段无效');ids.add(id);
    if(typeof item.label!=='string'||!item.label.trim())throw new I(400,'请填写申请通道名称');
    return {id,platform,label:item.label.trim().slice(0,60),role,levels:[...new Set(levels)],url:fqReqdbUrl(item.url,true),code:fqReqdbText(item.code,40,'院校代码'),note:fqReqdbText(item.note,200,'通道说明')};
  });
}
function fqValidatePlatforms(value=[]){
  if(!Array.isArray(value)||value.length>100)throw new I(400,'通用平台字典格式无效');const ids=new Set(),custom=value.map(item=>{
    if(!item||typeof item!=='object'||Array.isArray(item)||typeof item.id!=='string'||!/^[a-z0-9_-]{1,40}$/.test(item.id)||ids.has(item.id)||!['shared','media','direct','other'].includes(item.kind))throw new I(400,'通用平台字段无效');ids.add(item.id);
    return {id:item.id,name:fqReqdbText(item.name,80,'平台名称',true),zh:fqReqdbText(item.zh,80,'平台中文名称'),kind:item.kind,url:fqReqdbUrl(item.url),hint:fqReqdbText(item.hint,200,'平台说明')};
  });
  return [...FQ_DEFAULT_PLATFORMS.filter(item=>!ids.has(item.id)).map(item=>({...item})),...custom];
}
function fqNormalizeReqdb(data){
  if(!data||!Array.isArray(data.schools)||!Array.isArray(data.records)||!data.taxonomy||typeof data.taxonomy!=='object'||Array.isArray(data.taxonomy))throw new I(400,'院校库格式无效');
  const ids=new Set();const schools=data.schools.map(school=>{
    if(!school||typeof school!=='object'||Array.isArray(school)||typeof school.id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(school.id)||ids.has(school.id))throw new I(400,'院校编号无效或重复');ids.add(school.id);
    return {...fqReqdbSchoolFields(school,data.taxonomy),logo:fqValidateSchoolLogo(school.logo),logoBg:fqValidateLogoBg(school.logoBg),portals:fqValidatePortals(school.portals)};
  });
  const taxonomy=fqReqdbTaxonomy(data.taxonomy);
  const schoolById=new Map(schools.map(s=>[s.id,s])),recordIds=new Set();
  const records=data.records.map(record=>{if(!record||!schoolById.has(record.school))throw new I(400,'要求条目所属院校无效');if(recordIds.has(record.id))throw new I(400,'要求条目编号重复');recordIds.add(record.id);return fqReqdbRecord(record,schoolById.get(record.school),taxonomy,{strict:false});});
  return {...data,schools,records,taxonomy};
}

function fqSanitizeStudentRecord(record){const safe={...record};for(const key of ['note','advisorNote','updatedBy'])delete safe[key];return safe;}
function fqReqdbStudentSchool(school){
  return Object.fromEntries(['id','order','country','abbr','zh','en','city_zh','city_en','web','system','china','verified','cycle','offers','related','notOffered','deadlines','recordCount','logo','logoBg','portals','majors','levels'].filter(key=>Object.hasOwn(school,key)).map(key=>[key,school[key]]));
}
const fqReqdbD1RowLimit=2*1024*1024;
function fqReqdbUtf8Bytes(text){return new TextEncoder().encode(String(text||'')).byteLength;}
function fqReqdbPublicHead(head,schools){if(!head||typeof head!=='object')return head;const out={...head};delete out._assetRevision;delete out._deletedSchoolIds;delete out._schoolRevs;if(schools)out.schools=schools;return out;}
function fqReqdbStudentHead(head,schools){return {...Object.fromEntries(['format','version','exportedAt','taxonomy'].filter(k=>Object.hasOwn(head,k)).map(k=>[k,head[k]])),schools:schools.map(fqReqdbStudentSchool)};}
async function fqReqdbStudentIds(env,user){
  if(user.role!=='student'||!user.studentId)return new Set();
  return new Set((await env.DB.prepare("SELECT json_extract(data,'$.schoolId') AS school FROM records WHERE tbl='applications' AND student_id=?").bind(user.studentId).all()).results.map(row=>row.school).filter(Boolean));
}
async function fqReqdbBlobs(env,ids){
  if(!ids.length)return new Map();
  const rows=(await env.DB.prepare("SELECT key,value FROM meta WHERE key IN (SELECT 'reqdb:school:' || value FROM json_each(?))").bind(JSON.stringify([...new Set(ids)])).all()).results;
  return new Map(rows.map(row=>[row.key.slice(13),row.value]));
}
function fqReqdbBlobRecords(blobs,id){return JSON.parse(blobs.get(id)||'[]');}
async function fqReqdbQuery(env,user,country=''){
  const head=await xe(env)||{taxonomy:{},schools:[]},allowed=ve(user)?null:await fqReqdbStudentIds(env,user);
  const schools=head.schools.filter(s=>(!country||s.country===country)&&(!allowed||allowed.has(s.id))),blobs=await fqReqdbBlobs(env,schools.map(s=>s.id));
  const records=schools.flatMap(s=>fqReqdbBlobRecords(blobs,s.id).filter(r=>r.school===s.id).map(r=>allowed?fqSanitizeStudentRecord(r):r));
  if(allowed)return D({ok:true,head:fqReqdbStudentHead(head,schools),records});
  let maxSchoolBytes=0;
  for(const raw of blobs.values()){const b=fqReqdbUtf8Bytes(raw);if(b>maxSchoolBytes)maxSchoolBytes=b;}
  return D({ok:true,head:fqReqdbPublicHead(head,schools),records,metrics:{headBytes:fqReqdbUtf8Bytes(JSON.stringify(head)),headLimitBytes:fqReqdbD1RowLimit,maxSchoolBytes}});
}
function fqReqdbNumber(value,min,max,label){if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)throw new I(400,label+'无效');return value;}
function fqReqdbArray(value,label,max=300){if(!Array.isArray(value)||value.length>max)throw new I(400,label+'格式无效');return value;}
function fqReqdbMajorIds(value){return fqReqdbArray(value,'专业').map(id=>{if(typeof id!=='string'||!/^(?:@?[A-Za-z0-9_-]{1,80}|\*)$/.test(id))throw new I(400,'专业编号无效');return id;});}
function fqReqdbCompactDeadlines(rows){
  const merged=[],byKey=new Map();
  for(const row of rows){
    const kinds=row.k===undefined?'':(Array.isArray(row.k)?[...new Set(row.k)].sort().join(','):String(row.k));
    const extras=Object.keys(row).filter(key=>!['k','lv','d','p','pen','mj'].includes(key)).sort().map(key=>[key,row[key]]);
    const sig=JSON.stringify([kinds,row.lv??'',row.d??'',row.p??'',row.pen??'',extras]);
    const prev=byKey.get(sig);
    if(!prev){
      const copy={...row};
      if(Array.isArray(row.mj))copy.mj=row.mj.includes('*')?['*']:[...new Set(row.mj)];
      byKey.set(sig,copy);
      merged.push(copy);
    }else if(prev.mj===undefined||row.mj===undefined){
      delete prev.mj;
    }else{
      const combined=[...new Set([...prev.mj,...row.mj])];
      prev.mj=combined.includes('*')?['*']:combined;
    }
  }
  return merged;
}
function fqReqdbTaxonomy(tax){
  if(!tax||typeof tax!=='object'||Array.isArray(tax))throw new I(400,'分类字典格式无效');const next={...tax};
  for(const key of ['countries','groups','majors','levels','cats','stages'])if(Object.hasOwn(tax,key)){
    const ids=new Set();next[key]=fqReqdbArray(tax[key],key,300).map(row=>{
      if(!row||typeof row!=='object'||Array.isArray(row)||typeof row.id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(row.id)||ids.has(row.id))throw new I(400,'分类编号无效或重复');ids.add(row.id);
      const out={...row};for(const field of ['zh','en','name','group','color','hint'])if(Object.hasOwn(out,field))out[field]=fqReqdbText(out[field],field==='hint'?500:200,field);
      for(const field of ['url','web'])if(Object.hasOwn(out,field))out[field]=fqReqdbUrl(out[field]);return out;
    });
  }
  if(Object.hasOwn(tax,'version'))fqReqdbNumber(tax.version,1,1000,'分类版本');
  next.platforms=fqValidatePlatforms(tax.platforms);return next;
}
function fqReqdbSchoolFields(school,taxonomy,{create=false,patch=false}={}){
  if(!school||typeof school!=='object'||Array.isArray(school))throw new I(400,'院校格式无效');const next={...school};
  const text={abbr:80,zh:200,en:200,country:64,city_zh:120,city_en:120,system:500,china:500,verified:40,cycle:80,updated:40,updatedBy:120};
  for(const [key,max]of Object.entries(text))if(Object.hasOwn(school,key)||create&&['abbr','zh','en','country'].includes(key))next[key]=fqReqdbText(school[key],max,key,create&&['abbr','zh','en','country'].includes(key));
  if(Object.hasOwn(school,'country')&&Array.isArray(taxonomy?.countries)&&!taxonomy.countries.some(c=>c.id===next.country))throw new I(400,'国家不存在');
  if(Object.hasOwn(school,'web'))next.web=fqReqdbUrl(school.web);
  if(Object.hasOwn(school,'logo')){next.logo=fqValidateSchoolLogo(school.logo);if((create||patch)&&next.logo&&!fqSchoolLogoStatic.test(next.logo))throw new I(400,'请使用校徽上传接口或静态路径');}
  if(Object.hasOwn(school,'logoBg'))next.logoBg=fqValidateLogoBg(school.logoBg);
  if(Object.hasOwn(school,'portals'))next.portals=fqValidatePortals(school.portals);
  if(Object.hasOwn(school,'order'))next.order=fqReqdbNumber(school.order,-100000,100000,'排序');
  for(const key of ['offers','related','pending','none'])if(Object.hasOwn(school,key)){
    const map=school[key];if(!map||typeof map!=='object'||Array.isArray(map)||Object.keys(map).some(k=>!['UG','PG','ALL'].includes(k)))throw new I(400,key+'格式无效');
    next[key]=Object.fromEntries(Object.entries(map).map(([level,ids])=>[level,fqReqdbMajorIds(ids)]));
  }
  if(Object.hasOwn(school,'notOffered')){
    const map=school.notOffered;if(!map||typeof map!=='object'||Array.isArray(map)||Object.keys(map).length>300)throw new I(400,'未开设方向格式无效');
    next.notOffered=Object.fromEntries(Object.entries(map).map(([key,value])=>[fqReqdbText(key,100,'方向',true),fqReqdbText(value,2000,'方向说明')]));
  }
  if(Object.hasOwn(school,'deadlines')){
    const normalizedDeadlines=fqReqdbArray(school.deadlines,'截止日',2000).map(row=>{
      if(!row||typeof row!=='object'||Array.isArray(row))throw new I(400,'截止日格式无效');const out={...row};
      if(row.lv!==undefined&&!['UG','PG','ALL'].includes(row.lv))throw new I(400,'截止日层次无效');
      if(row.mj!==undefined)out.mj=fqReqdbMajorIds(row.mj);
      if(row.d!==undefined){out.d=fqReqdbText(row.d,10,'截止日');if(out.d&&(!/^\d{4}-\d{2}-\d{2}$/.test(out.d)||!Number.isFinite(Date.parse(out.d))||new Date(out.d).toISOString().slice(0,10)!==out.d))throw new I(400,'截止日无效');}
      if(row.k!==undefined){const kinds=Array.isArray(row.k)?row.k:[row.k];if(!kinds.length||kinds.some(k=>!['app','pre','rec','doc','other'].includes(k)))throw new I(400,'截止类型无效');out.k=Array.isArray(row.k)?[...new Set(kinds)]:row.k;}
      for(const key of ['p','pen'])if(row[key]!==undefined)out[key]=fqReqdbText(row[key],200,'截止说明');return out;
    });
    const compacted=fqReqdbCompactDeadlines(normalizedDeadlines);
    if(compacted.length>100)throw new I(400,'截止日合并去重后仍超过 100 条上限');
    next.deadlines=compacted;
  }
  return next;
}
function fqReqdbRecord(record,school,taxonomy,{strict=true}={}){
  if(!record||typeof record!=='object'||Array.isArray(record))throw new I(400,'要求条目格式无效');const next={...record};
  if(typeof record.id!=='string'||!Kn.test(record.id))throw new I(400,'条目编号无效');
  if((strict||record.cat!==undefined)&&(typeof record.cat!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(record.cat)||((taxonomy?.cats||[]).length&&!(taxonomy?.cats||[]).some(c=>c.id===record.cat))))throw new I(400,'要求类目无效');
  if((strict||record.level!==undefined)&&!['UG','PG','ALL'].includes(record.level))throw new I(400,'要求层次无效');if(strict||record.majors!==undefined)next.majors=fqReqdbMajorIds(record.majors||[]);
  for(const [key,max]of Object.entries({prog:200,zh:20000,en:20000,note:4000,advisorNote:4000,updatedBy:120,verified:40,updated:40}))if(Object.hasOwn(record,key))next[key]=fqReqdbText(record[key],max,key);
  if(record.enType!==undefined&&!['original','summary',''].includes(record.enType))throw new I(400,'英文类型无效');
  if(record.order!==undefined)next.order=fqReqdbNumber(record.order,-100000,100000,'条目排序');
  if(record.src!==undefined)next.src=fqReqdbArray(record.src,'来源',40).map(url=>fqReqdbUrl(url,true));
  if(record.stages!==undefined)next.stages=fqReqdbArray(record.stages,'考试环节',30).map(stage=>{
    if(!stage||typeof stage!=='object'||Array.isArray(stage))throw new I(400,'考试环节无效');const out={...stage},kinds=Array.isArray(stage.k)?stage.k:[stage.k];
    if(kinds.some(k=>!(taxonomy?.stages||[]).some(s=>s.id===k)))throw new I(400,'考试环节类型无效');
    for(const key of ['zh','en','t','ten'])if(stage[key]!==undefined)out[key]=fqReqdbText(stage[key],20000,'环节说明');return out;
  });
  if(record.ielts!==undefined)next.ielts=fqReqdbArray(record.ielts,'语言线',40).map(row=>{
    if(!row||typeof row!=='object'||Array.isArray(row))throw new I(400,'语言线无效');const out={...row};
    for(const [key,value]of Object.entries(row)){if(key==='mj'){out.mj=fqReqdbMajorIds(value);continue;}if(typeof value!=='string'&&typeof value!=='number')throw new I(400,'语言线字段无效');if(String(value).length>2000)throw new I(400,'语言线说明过长');}return out;
  });
  return {...next,school:school.id,country:school.country||''};
}
