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
  let uploaded='',action='reqdb-school-update';const oldLogo=school.logo||'';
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
    let patch;try{patch=JSON.parse(new TextDecoder().decode(await fqReadLimitedBody(request,32768)));}catch(error){if(error instanceof I)throw error;throw new I(400,'院校修改不是有效 JSON');}if(!patch||typeof patch!=='object'||Array.isArray(patch))throw new I(400,'院校修改格式无效');
    const allowed=['logo','logoBg','portals','web','system','china','verified'];if(Object.keys(patch).some(key=>!allowed.includes(key)))throw new I(400,'不支持的院校字段');
    if(Object.hasOwn(patch,'logo')){if(typeof patch.logo!=='string'||patch.logo!==''&&!fqSchoolLogoStatic.test(patch.logo))throw new I(400,'请使用校徽上传接口或静态校徽路径');school.logo=fqValidateSchoolLogo(patch.logo);}
    if(Object.hasOwn(patch,'logoBg'))school.logoBg=fqValidateLogoBg(patch.logoBg);
    if(Object.hasOwn(patch,'portals'))school.portals=fqValidatePortals(patch.portals);
    if(Object.hasOwn(patch,'web'))school.web=fqReqdbUrl(patch.web);
    for(const key of ['system','china','verified'])if(Object.hasOwn(patch,key))school[key]=fqReqdbText(patch[key],key==='verified'?40:500,key);
  }
  const token=crypto.randomUUID();head._assetRevision=token;
  const guard="EXISTS(SELECT 1 FROM meta WHERE key='reqdb:head' AND json_extract(value,'$._assetRevision')=?)";
  try{
    const results=await env.DB.batch([
      env.DB.prepare("UPDATE meta SET value=? WHERE key='reqdb:head' AND value=?").bind(JSON.stringify(head),source.value),
      env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) SELECT ?,?,?,'reqdb',?,'' WHERE "+guard).bind(j(),user.id,action,id,token)
    ]);
    if(results[0].meta.changes!==1)throw new I(409,'院校库已更新，请刷新后重试');
  }catch(error){if(uploaded)await fqReqdbLogoCleanup(env,uploaded);throw error;}
  if(oldLogo!==school.logo)await fqReqdbLogoCleanup(env,oldLogo);
  return D({ok:true,logo:school.logo||'',school,head});
}
