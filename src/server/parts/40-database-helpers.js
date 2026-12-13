var qn = ["CREATE TABLE IF NOT EXISTS records (tbl TEXT NOT NULL, id TEXT NOT NULL, student_id TEXT, data TEXT NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (tbl, id))", "CREATE INDEX IF NOT EXISTS records_student ON records (tbl, student_id)", "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL, role TEXT NOT NULL, student_id TEXT, active INTEGER NOT NULL DEFAULT 1, pw_hash TEXT, pw_salt TEXT, must_change INTEGER NOT NULL DEFAULT 1, created_at TEXT, updated_at TEXT, last_login TEXT)", "CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER, ip TEXT, ua TEXT)", "CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER, locked_until INTEGER, updated_at INTEGER)", "CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)", "CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT, user_id TEXT, action TEXT, tbl TEXT, rec_id TEXT, detail TEXT)"],
  Wt = new WeakSet();
async function Hn(t) {
  if (!t.DB || !Wt.has(t.DB)) {
    if (!t.DB) throw new I(500, "\u7533\u8BF7\u7CFB\u7EDF\u672A\u7ED1\u5B9A D1 \u6570\u636E\u5E93\uFF08wrangler.toml \u4E2D\u7684 APPLY_DB\uFF09");
    await t.DB.batch([...qn, ...Ht].map(e => t.DB.prepare(e)));
    try {
      let e = await t.DB.prepare("SELECT value FROM meta WHERE key = 'reqdb:head'").first();
      if (e && e.value) {
        let i = JSON.parse(e.value);
        if (i && i.format === "fantasme-reqdb" && Array.isArray(i.schools) && i.schools.some(s => s.id === "rcm") && Array.isArray(Ye?.reqdb?.schools)) {
          let n = new Set(i.schools.map(s => s.id)),
            o = Ye.reqdb.schools.filter(s => !n.has(s.id));
          const before=JSON.stringify(i);
          i.taxonomy ||= {};
          if (!Object.hasOwn(i.taxonomy,'platforms')) i.taxonomy.platforms=fqValidatePlatforms();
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
  }))), await t.DB.batch(n);
}
async function xe(t) {
  let e = await t.DB.prepare("SELECT value FROM meta WHERE key = 'reqdb:head'").first();
  return e ? JSON.parse(e.value) : null;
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
    return {...school,...(Object.hasOwn(school,'web')?{web:fqReqdbUrl(school.web)}:{}),logo:fqValidateSchoolLogo(school.logo),logoBg:fqValidateLogoBg(school.logoBg),portals:fqValidatePortals(school.portals)};
  });
  return {...data,schools,taxonomy:{...data.taxonomy,platforms:fqValidatePlatforms(data.taxonomy.platforms)}};
}
