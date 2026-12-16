// School assets share the existing private R2 binding, with their own logos/ namespace.
const fqReqdbLogoLimit=200*1024;
function fqReqdbLogoType(bytes,extension){
  if(extension==='webp'){
    if(bytes.length<12||new TextDecoder().decode(bytes.slice(0,4))!=='RIFF'||new TextDecoder().decode(bytes.slice(8,12))!=='WEBP')throw new I(415,'校徽内容与图片类型不一致');
  }else fqFileSignature(bytes,extension);
}
async function fqReqdbLogoHash(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');}
async function fqReqdbLogoReferenced(env,key){return !!(await xe(env))?.schools?.some(s=>s.logo==='/api/reqdb/logo/'+key);}
async function fqReqdbLogoCleanup(env,logo){
  const key=typeof logo==='string'&&logo.startsWith('/api/reqdb/logo/')?logo.slice(16):'';
  if(!fqSchoolLogoKey.test(key)||!env.FILES||await fqReqdbLogoReferenced(env,key))return;
  try{await env.FILES.delete(key);}catch{ /* A failed cleanup stays inaccessible; it never undoes a committed head. */ }
}
async function fqReqdbLogoRead(request,env,key){
  if(!await Ce(env,request)&&!await Ne(env,request))throw new I(401,'请先登录');
  if(!fqSchoolLogoKey.test(key))throw new I(400,'校徽文件键无效');
  if(!await fqReqdbLogoReferenced(env,key))throw new I(404,'校徽不存在或已更换');
  const object=await fqFileObject(fqFileStorage(env.FILES),key,'get');
  if(!object)throw new I(404,'校徽文件不存在');
  const extension=key.split('.').pop(),type={png:'image/png',webp:'image/webp',jpg:'image/jpeg'}[extension],metadata=object.customMetadata||{};
  if(object.key!==key||!Number.isSafeInteger(object.size)||object.size<1||object.size>fqReqdbLogoLimit||object.httpMetadata?.contentType!==type||metadata.purpose!=='school-logo'||!/^[a-f0-9]{64}$/.test(metadata.sha256||'')){
    await object.body?.cancel?.().catch(()=>{});throw new I(409,'校徽文件元数据无效');
  }
  const bytes=await fqReadLimitedBody({headers:new Headers(),body:object.body},fqReqdbLogoLimit);
  fqReqdbLogoType(bytes,extension);
  if(bytes.length!==object.size||await fqReqdbLogoHash(bytes)!==metadata.sha256)throw new I(409,'校徽文件校验失败');
  if(!await fqReqdbLogoReferenced(env,key))throw new I(404,'校徽已更换');
  return Te(new Response(request.method==='HEAD'?null:bytes,{headers:{'Content-Type':type,'Content-Length':String(bytes.length),'Content-Disposition':'inline; filename="school-logo.'+extension+'"','Cache-Control':'private, max-age=3600','Content-Security-Policy':"default-src 'none'; sandbox",'X-Content-Type-Options':'nosniff'}}),{'Content-Security-Policy':"default-src 'none'; sandbox"});
}
async function fqReqdbSchoolWrite(request,env,user,id,isLogo){
  if(user.role!=='supervisor'||user.mustChange)throw new I(403,'只有主管可以编辑院校');
  const source=await env.DB.prepare("SELECT value FROM meta WHERE key='reqdb:head'").first(),head=source?JSON.parse(source.value):null,school=head?.schools?.find(s=>s.id===id);
  if(!school)throw new I(404,'院校不存在');
  let uploaded='',action='reqdb-school-update',changes=[];const oldLogo=school.logo||'',oldCountry=school.country;
  if(isLogo&&request.method==='POST'){
    const storage=fqFileStorage(env.FILES);let name;
    try{name=fqFileName(decodeURIComponent(request.headers.get('X-File-Name')||''));}catch{throw new I(400,'文件名无效');}
    const extension=name.split('.').pop().toLowerCase(),type=request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
    if(!['png','webp','jpg','jpeg'].includes(extension)||type!=={png:'image/png',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg'}[extension])throw new I(415,'校徽仅支持 PNG / WebP / JPEG');
    const bytes=await fqReadLimitedBody(request,fqReqdbLogoLimit);if(!bytes.length)throw new I(400,'图片为空');fqReqdbLogoType(bytes,extension);
    const key='logos/'+id+'/'+crypto.randomUUID()+'.'+(extension==='jpeg'?'jpg':extension);
    try{await storage.put(key,bytes,{httpMetadata:{contentType:type},customMetadata:{purpose:'school-logo',uploadedBy:user.id,sha256:await fqReqdbLogoHash(bytes)}});}catch{throw new I(502,'校徽上传失败');}
    uploaded='/api/reqdb/logo/'+key;school.logo=uploaded;action='reqdb-logo-upload';
  }else if(isLogo&&request.method==='DELETE'){school.logo='';action='reqdb-logo-delete';}
  else{
    let patch;try{patch=JSON.parse(new TextDecoder().decode(await fqReadLimitedBody(request,262144)));}catch(error){if(error instanceof I)throw error;throw new I(400,'院校修改不是有效 JSON');}if(!patch||typeof patch!=='object'||Array.isArray(patch))throw new I(400,'院校修改格式无效');
    const allowed=['logo','logoBg','portals','web','system','china','verified','abbr','zh','en','country','city_zh','city_en','cycle','order','offers','related','pending','none','notOffered','deadlines'];
    if(Object.keys(patch).some(key=>!allowed.includes(key)))throw new I(400,'不支持的院校字段');
    Object.assign(school,fqReqdbSchoolFields(patch,head.taxonomy,{patch:true}));
    if(school.country!==oldCountry){const blobs=await fqReqdbBlobs(env,[id]);changes=[{key:'reqdb:school:'+id,oldValue:blobs.get(id)??null,value:JSON.stringify(fqReqdbBlobRecords(blobs,id).map(r=>({...r,country:school.country})))}];}
  }
  school.updated=j().slice(0,10);school.updatedBy=user.name||user.username||user.id;
  try{
    await fqReqdbCommit(env,source,head,user,action,id,changes);
  }catch(error){if(uploaded)await fqReqdbLogoCleanup(env,uploaded);throw error;}
  if(oldLogo!==school.logo)await fqReqdbLogoCleanup(env,oldLogo);
  return D({ok:true,logo:school.logo||'',school,head:fqReqdbPublicHead(head)});
}

const fqReqdbSmallBodyLimit=1*1024*1024;
const fqReqdbImportBodyLimit=16*1024*1024;
const fqReqdbSafeRowBytes=Math.floor(1.85*1024*1024);
async function fqReqdbBody(request,limit=fqReqdbSmallBodyLimit){
  try{return JSON.parse(new TextDecoder().decode(await fqReadLimitedBody(request,limit)));}catch(error){if(error instanceof I)throw error;throw new I(400,'请求内容不是有效 JSON');}
}
async function fqReqdbCommit(env,source,head,user,action,id,changes=[]){
  const token=crypto.randomUUID();head._assetRevision=token;
  const schoolRevs=head._schoolRevs&&typeof head._schoolRevs==='object'&&!Array.isArray(head._schoolRevs)?{...head._schoolRevs}:{};
  const liveSchoolIds=new Set((head.schools||[]).map(s=>s.id));
  for(const sid of Object.keys(schoolRevs))if(!liveSchoolIds.has(sid))delete schoolRevs[sid];
  const snapshots=[];
  for(const change of changes){
    if(change.value!==null){
      const valBytes=fqReqdbUtf8Bytes(change.value);
      if(valBytes>fqReqdbSafeRowBytes)throw new I(413,'单所院校数据（'+change.key.replace(/^reqdb:school:/,'')+'）超出 Cloudflare D1 单行安全上限（1.85 MB）');
    }
    if(change.key.startsWith('reqdb:school:')){
      const sid=change.key.slice(13);
      if(change.value===null)delete schoolRevs[sid];
      else schoolRevs[sid]=(await fqReqdbLogoHash(new TextEncoder().encode(change.value))).slice(0,16);
    }
    const prev=change.oldValue??null;
    snapshots.push({key:change.key,exists:prev!==null?1:0,len:prev!==null?prev.length:-1,head:prev!==null?prev.slice(0,32):'',tail:prev!==null?prev.slice(-32):''});
  }
  if(Object.keys(schoolRevs).length)head._schoolRevs=schoolRevs;else delete head._schoolRevs;
  const headJson=JSON.stringify(head),headBytes=fqReqdbUtf8Bytes(headJson);
  if(headBytes>fqReqdbSafeRowBytes)throw new I(413,'院校库索引（reqdb:head）超出 Cloudflare D1 单行安全上限（1.85 MB），请精简或合并截止日后重试');
  const snapshotsJson=JSON.stringify(snapshots);
  if(fqReqdbUtf8Bytes(snapshotsJson)>fqReqdbSafeRowBytes)throw new I(413,'单次提交变更院校过多，请分批导入');
  const guard="EXISTS(SELECT 1 FROM meta WHERE key='reqdb:head' AND json_extract(value,'$._assetRevision')=?)";
  const casSql="UPDATE meta SET value=? WHERE key='reqdb:head' AND value IS ? AND NOT EXISTS(SELECT 1 FROM json_each(?) AS s LEFT JOIN meta AS m ON m.key=json_extract(s.value,'$.key') WHERE (json_extract(s.value,'$.exists')=0 AND m.value IS NOT NULL) OR (json_extract(s.value,'$.exists')=1 AND (m.value IS NULL OR length(m.value)!=json_extract(s.value,'$.len') OR substr(m.value,1,32)!=json_extract(s.value,'$.head') OR substr(m.value,-32)!=json_extract(s.value,'$.tail'))))";
  const stmts=[env.DB.prepare(casSql).bind(headJson,source.value,snapshotsJson)];
  for(const change of changes)stmts.push(change.value===null?env.DB.prepare('DELETE FROM meta WHERE key=? AND '+guard).bind(change.key,token):env.DB.prepare('INSERT INTO meta(key,value) SELECT ?,? WHERE '+guard+' ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(change.key,change.value,token));
  stmts.push(env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) SELECT ?,?,?,'reqdb',?,'' WHERE "+guard).bind(j(),user.id,action,id,token));
  const result=await env.DB.batch(stmts);if(result[0].meta.changes!==1)throw new I(409,'院校库已更新，请刷新后重试');return {head,headBytes};
}
function fqReqdbMergeTaxonomy(current,incoming){
  const next={...current,...incoming};
  const vCur=Number(current?.version)||0,vInc=Number(incoming?.version)||0;
  if(vCur||vInc)next.version=Math.max(vCur,vInc);
  for(const key of ['countries','groups','majors','platforms','cats','stages','levels']){
    if(!Array.isArray(incoming[key]))continue;const map=new Map((current[key]||[]).map(row=>[row.id,row]));for(const row of incoming[key])map.set(row.id,key==='platforms'&&map.has(row.id)?map.get(row.id):{...(map.get(row.id)||{}),...row});next[key]=[...map.values()];
  }return next;
}
async function fqReqdbWrite(request,env,user,path,legacyReplace=false){
  if(user.role!=='supervisor'||user.mustChange)throw new I(403,'只有主管可以维护院校要求库');
  const source=await env.DB.prepare("SELECT value FROM meta WHERE key='reqdb:head'").first();if(!source)throw new I(404,'院校库不存在');
  const isImport=path==='/reqdb/import'||legacyReplace;
  let head=JSON.parse(source.value),body=request.method==='DELETE'?{}:await fqReqdbBody(request,isImport?fqReqdbImportBodyLimit:fqReqdbSmallBodyLimit);if(!body||typeof body!=='object'||Array.isArray(body))throw new I(400,'请求格式无效');
  const stamp=value=>({...value,updated:j().slice(0,10),updatedBy:user.name||user.username||user.id});
  if(path==='/reqdb/schools'){
    const input=body.school||body;if(typeof input.id!=='string'||!/^[a-z0-9_-]{2,64}$/.test(input.id))throw new I(400,'院校编号无效');
    if(head.schools.some(s=>s.id===input.id))throw new I(409,'院校编号已存在');
    const school=stamp({...fqReqdbSchoolFields(input,head.taxonomy,{create:true}),recordCount:0}),key='reqdb:school:'+school.id,prior=await env.DB.prepare('SELECT value FROM meta WHERE key=?').bind(key).first();
    // Do not replace a stale orphan record blob merely because its head entry is absent.
    if(prior)throw new I(409,'该院校编号仍有关联记录');head.schools.push(school);head._deletedSchoolIds=(head._deletedSchoolIds||[]).filter(id=>id!==school.id);
    await fqReqdbCommit(env,source,head,user,'reqdb-school-create',school.id,[{key,value:'[]',oldValue:null}]);return D({ok:true,school,head:fqReqdbPublicHead(head)});
  }
  if(path==='/reqdb/taxonomy'){
    const taxonomy=fqReqdbTaxonomy(body.taxonomy||body);if(head.schools.some(s=>!taxonomy.countries?.some(c=>c.id===s.country)))throw new I(400,'不能删除仍被院校引用的国家');
    head.taxonomy=taxonomy;await fqReqdbCommit(env,source,head,user,'reqdb-taxonomy-update','');return D({ok:true,taxonomy,head:fqReqdbPublicHead(head)});
  }
  if(isImport){
    const mode=legacyReplace?'replace':body.mode;if(!['merge','replace'].includes(mode))throw new I(400,'导入模式无效');
    let pruneKeep=null;
    if(!legacyReplace&&body.pruneMissingExcept!==undefined){
      if(mode!=='merge')throw new I(400,'pruneMissingExcept 仅支持搭配 merge 模式使用');
      if(!Array.isArray(body.pruneMissingExcept)||body.pruneMissingExcept.length>2000||body.pruneMissingExcept.some(id=>typeof id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(id)))throw new I(400,'pruneMissingExcept 格式无效');
      pruneKeep=new Set(body.pruneMissingExcept);
    }
    const replaceSchoolRecords=Boolean(!legacyReplace&&mode==='merge'&&body.replaceSchoolRecords);
    const incoming=fqNormalizeReqdb(legacyReplace?body:body.data),oldSchools=head.schools,blobs=await fqReqdbBlobs(env,[...oldSchools,...incoming.schools].map(s=>s.id));
    let schools=incoming.schools,records=incoming.records;
    const incomingSchoolIds=new Set(incoming.schools.map(s=>s.id));
    const touchedRecordSchools=new Set([...incoming.records.map(r=>r.school),...(replaceSchoolRecords?incomingSchoolIds:[])]);
    if(mode==='merge'){
      const bySchool=new Map(oldSchools.map(s=>[s.id,s]));
      for(const school of schools){const previous=bySchool.get(school.id);const combined={...previous,...school};if(previous)for(const key of ['logo','logoBg','portals'])if(Object.hasOwn(previous,key)&&(school[key]===undefined||school[key]===''||Array.isArray(school[key])&&!school[key].length))combined[key]=previous[key];bySchool.set(school.id,combined);}
      if(pruneKeep){for(const s of incoming.schools)pruneKeep.add(s.id);for(const id of [...bySchool.keys()])if(!pruneKeep.has(id))bySchool.delete(id);}
      schools=[...bySchool.values()];
      const survivingIds=new Set(schools.map(s=>s.id));
      const byRecord=new Map(oldSchools.filter(s=>survivingIds.has(s.id)&&(!replaceSchoolRecords||!incomingSchoolIds.has(s.id))).flatMap(s=>fqReqdbBlobRecords(blobs,s.id)).map(record=>[record.id,record]));
      for(const record of records){
        const prevRecord=byRecord.get(record.id);
        if(prevRecord&&prevRecord.school!==record.school)throw new I(409,'要求条目编号已被其他院校占用');
        byRecord.set(record.id,{...(prevRecord||{}),...record});
      }
      records=[...byRecord.values()];
      const incomingTax=structuredClone((body.data||{}).taxonomy||{}); // Do not overwrite configured platforms with normalization defaults.
      if(!Object.hasOwn(incomingTax,'platforms'))delete incomingTax.platforms;
      head={...head,version:incoming.version??head.version,exportedAt:incoming.exportedAt??head.exportedAt,taxonomy:fqReqdbTaxonomy(fqReqdbMergeTaxonomy(head.taxonomy,incomingTax)),schools};
    }else head={format:incoming.format||'fantasme-reqdb',version:incoming.version,exportedAt:incoming.exportedAt,taxonomy:incoming.taxonomy,schools};
    const liveIds=new Set(schools.map(s=>s.id));
    head._deletedSchoolIds=(mode==='replace'||pruneKeep)?(Ye.reqdb.schools||[]).filter(s=>!liveIds.has(s.id)).map(s=>s.id):(head._deletedSchoolIds||[]).filter(id=>!liveIds.has(id));
    const grouped=new Map(schools.map(s=>[s.id,[]]));for(const record of records){if(!grouped.has(record.school))throw new I(400,'要求条目所属院校不存在');grouped.get(record.school).push(record);}
    head.schools=schools.map(s=>({...s,recordCount:grouped.get(s.id).length}));
    const ids=[...new Set([...oldSchools,...schools].map(s=>s.id))],changes=[];
    let maxSchoolBytes=0;
    for(const id of ids){
      const oldValue=blobs.get(id)??null;
      if(!grouped.has(id)){
        if(oldValue!==null)changes.push({key:'reqdb:school:'+id,oldValue,value:null});
        continue;
      }
      if(mode==='merge'&&oldValue!==null&&!touchedRecordSchools.has(id)){
        const existingBytes=fqReqdbUtf8Bytes(oldValue);if(existingBytes>maxSchoolBytes)maxSchoolBytes=existingBytes;
        continue;
      }
      const newValue=JSON.stringify(grouped.get(id));
      const newBytes=fqReqdbUtf8Bytes(newValue);if(newBytes>maxSchoolBytes)maxSchoolBytes=newBytes;
      if(mode==='merge'&&newValue===oldValue)continue;
      changes.push({key:'reqdb:school:'+id,oldValue,value:newValue});
    }
    const auditAction=(mode==='replace'||pruneKeep)?'reqdb-import':'reqdb-import-merge';
    const {headBytes}=await fqReqdbCommit(env,source,head,user,auditAction,'',changes);
    for(const school of oldSchools)if(school.logo&&!head.schools.some(s=>s.logo===school.logo))await fqReqdbLogoCleanup(env,school.logo);
    return D({ok:true,head:fqReqdbPublicHead(head),counts:{schools:head.schools.length,records:records.length},metrics:{headBytes,headLimitBytes:fqReqdbD1RowLimit,maxSchoolBytes}});
  }
  const match=path.match(/^\/reqdb\/school\/([A-Za-z0-9_-]{1,64})(?:\/records(?:\/([A-Za-z0-9_-]{2,80}))?)?$/);if(!match)throw new I(404,'接口不存在');
  const [,schoolId,recordId]=match,school=head.schools.find(s=>s.id===schoolId);if(!school)throw new I(404,'院校不存在');
  const blobs=await fqReqdbBlobs(env,head.schools.map(s=>s.id)),oldValue=blobs.get(schoolId)??null,records=fqReqdbBlobRecords(blobs,schoolId),key='reqdb:school:'+schoolId;
  if(!path.includes('/records')){
    const logo=school.logo;head.schools=head.schools.filter(s=>s.id!==schoolId);head._deletedSchoolIds=[...new Set([...(head._deletedSchoolIds||[]),schoolId])];
    await fqReqdbCommit(env,source,head,user,'reqdb-school-delete',schoolId,[{key,oldValue,value:null}]);await fqReqdbLogoCleanup(env,logo);return D({ok:true,head:fqReqdbPublicHead(head)});
  }
  let record,action;
  if(request.method==='POST'){
    const input=body.record||body,id=input.id===undefined?(schoolId+'-'+(input.cat||'record')).slice(0,71)+'-'+crypto.randomUUID().slice(0,8):input.id;
    if([...blobs.values()].some(value=>JSON.parse(value).some(r=>r.id===id)))throw new I(409,'条目编号已存在');
    record=stamp(fqReqdbRecord({...input,id},school,head.taxonomy));records.push(record);action='reqdb-record-create';
  }else{
    const index=records.findIndex(r=>r.id===recordId);if(index<0)throw new I(404,'要求条目不存在');
    if(request.method==='DELETE'){records.splice(index,1);action='reqdb-record-delete';}
    else{const input=body.record||body;if(input.id!==undefined&&input.id!==recordId)throw new I(400,'条目编号不一致');record=stamp(fqReqdbRecord({...records[index],...input,id:recordId},school,head.taxonomy));records[index]=record;action='reqdb-record-update';}
  }
  school.recordCount=records.length;await fqReqdbCommit(env,source,head,user,action,record?.id||recordId,[{key,oldValue,value:JSON.stringify(records)}]);return D({ok:true,...(record?{record}:{}),records,head:fqReqdbPublicHead(head)});
}

async function fqTimingSafeEqual(a,b){
  if(typeof a!=='string'||typeof b!=='string')return false;
  const [da,db]=await Promise.all([crypto.subtle.digest('SHA-256',Dt.encode(a)),crypto.subtle.digest('SHA-256',Dt.encode(b))]);
  const va=new Uint8Array(da),vb=new Uint8Array(db);
  let diff=a.length^b.length;
  for(let i=0;i<va.length;i++)diff|=va[i]^vb[i];
  return diff===0;
}
const fqSnapshotDeadlineKinds=new Set(['app','pre','rec','doc','other']);
function fqSnapshotMajorMap(raw){
  const out={UG:[],PG:[]};
  if(raw&&typeof raw==='object'&&!Array.isArray(raw)){
    for(const [k,v]of Object.entries(raw))if(Array.isArray(v))out[k]=v.filter(x=>typeof x==='string');
  }
  return out;
}
function fqSnapshotDeadlines(rows){
  if(!Array.isArray(rows))return [];
  return rows.filter(r=>r&&typeof r==='object'&&!Array.isArray(r)).map(r=>{
    const rawK=Array.isArray(r.k)?r.k:(typeof r.k==='string'&&r.k?[r.k]:[]);
    const k=[...new Set(rawK.filter(x=>fqSnapshotDeadlineKinds.has(x)))];
    const lv=['UG','PG','ALL'].includes(r.lv)?r.lv:'ALL';
    const mj=Array.isArray(r.mj)&&r.mj.length?r.mj.filter(x=>typeof x==='string'):['*'];
    return {d:typeof r.d==='string'?r.d:'',lv,k:k.length?k:['app'],mj:mj.length?mj:['*'],p:typeof r.p==='string'?r.p:'',pen:typeof r.pen==='string'?r.pen:''};
  });
}
function fqSnapshotSchool(s,index){
  const out={
    id:String(s.id||''),
    zh:typeof s.zh==='string'?s.zh:'',
    en:typeof s.en==='string'?s.en:'',
    abbr:typeof s.abbr==='string'?s.abbr:'',
    country:typeof s.country==='string'?s.country:'',
    city_zh:typeof s.city_zh==='string'?s.city_zh:'',
    city_en:typeof s.city_en==='string'?s.city_en:'',
    web:typeof s.web==='string'?s.web.trim():'',
    order:typeof s.order==='number'&&Number.isFinite(s.order)?s.order:index+1,
    cycle:typeof s.cycle==='string'?s.cycle:'',
    offers:fqSnapshotMajorMap(s.offers),
    related:fqSnapshotMajorMap(s.related),
    pending:fqSnapshotMajorMap(s.pending),
    none:fqSnapshotMajorMap(s.none),
    notOffered:s.notOffered&&typeof s.notOffered==='object'&&!Array.isArray(s.notOffered)?s.notOffered:{},
    programmeCoverage:Array.isArray(s.programmeCoverage)?s.programmeCoverage:[],
    deadlines:fqSnapshotDeadlines(s.deadlines)
  };
  if(typeof s.system==='string'&&s.system)out.system=s.system;
  if(typeof s.china==='string'&&s.china)out.china=s.china;
  if(typeof s.verified==='string'&&s.verified)out.verified=s.verified;
  if(typeof s.updated==='string'&&s.updated)out.updated=s.updated;
  if(Array.isArray(s.portals)&&s.portals.length)out.portals=s.portals;
  return out;
}
function fqSnapshotRecord(r,school){
  const level=['UG','PG','ALL'].includes(r.level)?r.level:'ALL';
  const majors=Array.isArray(r.majors)&&r.majors.length?r.majors.filter(x=>typeof x==='string'):['*'];
  const stages=Array.isArray(r.stages)?r.stages.filter(st=>st&&typeof st==='object'&&!Array.isArray(st)).map(st=>({...st,k:st.k??'',t:typeof st.t==='string'?st.t:'',ten:typeof st.ten==='string'?st.ten:'',zh:typeof st.zh==='string'?st.zh:'',en:typeof st.en==='string'?st.en:''})):[];
  const ielts=Array.isArray(r.ielts)?r.ielts.filter(il=>il&&typeof il==='object'&&!Array.isArray(il)).map(il=>({...il,p:typeof il.p==='string'?il.p:'',pen:typeof il.pen==='string'?il.pen:'',o:il.o==null?'':String(il.o),m:il.m==null?'':String(il.m),n:typeof il.n==='string'?il.n:''})):[];
  const rawVer=r.verification&&typeof r.verification==='object'&&!Array.isArray(r.verification)?r.verification:{};
  const verification={...rawVer,cycle:typeof rawVer.cycle==='string'&&rawVer.cycle?rawVer.cycle:(school.cycle||'')};
  const out={
    id:String(r.id||''),
    school:school.id,
    country:typeof r.country==='string'&&r.country?r.country:school.country,
    level,
    majors:majors.length?majors:['*'],
    cat:typeof r.cat==='string'?r.cat:'',
    order:typeof r.order==='number'&&Number.isFinite(r.order)?r.order:0,
    prog:typeof r.prog==='string'?r.prog:'',
    zh:typeof r.zh==='string'?r.zh:'',
    en:typeof r.en==='string'?r.en:'',
    stages,
    ielts,
    src:Array.isArray(r.src)?r.src.filter(u=>typeof u==='string'):[],
    verified:typeof r.verified==='string'?r.verified:(school.verified||''),
    updated:typeof r.updated==='string'?r.updated:(school.updated||''),
    note:typeof r.note==='string'?r.note:'',
    advisorNote:typeof r.advisorNote==='string'?r.advisorNote:'',
    verification
  };
  if(typeof r.enType==='string'&&r.enType)out.enType=r.enType;
  return out;
}
async function fqReqdbBlobsBatched(env,ids){
  const unique=[...new Set(ids)];
  if(!unique.length)return new Map();
  const stmts=[];
  for(let i=0;i<unique.length;i+=40){
    stmts.push(env.DB.prepare("SELECT key,value FROM meta WHERE key IN (SELECT 'reqdb:school:' || value FROM json_each(?))").bind(JSON.stringify(unique.slice(i,i+40))));
  }
  const batches=stmts.length===1?[await stmts[0].all()]:await env.DB.batch(stmts);
  const map=new Map();
  for(const res of batches)for(const row of res?.results||[])map.set(row.key.slice(13),row.value);
  return map;
}
async function fqInternalReqSnapshot(request,env){
  if(request.method!=='GET')return D({error:'Method Not Allowed'},405,{Allow:'GET'});
  const expected=env.REQ_API_TOKEN;
  const auth=(request.headers.get('Authorization')||'').trim();
  const bearer=auth.match(/^Bearer[ \t]+(\S+)$/i);
  if(typeof expected!=='string'||!expected.trim()||!bearer||!(await fqTimingSafeEqual(bearer[1],expected))){
    return D({error:'Unauthorized'},401,{'WWW-Authenticate':'Bearer'});
  }
  const head=await xe(env);
  const emptyTax={levels:[],countries:[],groups:[],majors:[],cats:[],stages:[]};
  if(!head)return D({exportedAt:j(),taxonomy:emptyTax,schools:[],records:[]},200,{'Cache-Control':'private, max-age=60'});
  const rawTax=head.taxonomy&&typeof head.taxonomy==='object'&&!Array.isArray(head.taxonomy)?head.taxonomy:{};
  const taxonomy={
    ...rawTax,
    levels:Array.isArray(rawTax.levels)?rawTax.levels:[],
    countries:Array.isArray(rawTax.countries)?rawTax.countries:[],
    groups:Array.isArray(rawTax.groups)?rawTax.groups:[],
    majors:Array.isArray(rawTax.majors)?rawTax.majors:[],
    cats:Array.isArray(rawTax.cats)?rawTax.cats:[],
    stages:Array.isArray(rawTax.stages)?rawTax.stages:[]
  };
  const rawSchools=Array.isArray(head.schools)?head.schools.filter(s=>s&&typeof s==='object'&&typeof s.id==='string'&&s.id):[];
  const schools=rawSchools.map(fqSnapshotSchool);
  const blobs=await fqReqdbBlobsBatched(env,schools.map(s=>s.id));
  const records=[];
  for(const school of schools){
    for(const rec of fqReqdbBlobRecords(blobs,school.id)){
      if(!rec||typeof rec!=='object'||Array.isArray(rec))continue;
      if(rec.school&&rec.school!==school.id)continue;
      records.push(fqSnapshotRecord(rec,school));
    }
  }
  return D({exportedAt:j(),taxonomy,schools,records},200,{'Cache-Control':'private, max-age=60'});
}

