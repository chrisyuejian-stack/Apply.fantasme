// Offline synthetic-data UI check. First run npm test.
// NODE_PATH=$(npm root -g) node tests/e2e/issue-101-review-checks.browser.mjs
// Requires playwright and Chromium. CHROMIUM_EXECUTABLE overrides /usr/bin/chromium.
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,mkdir,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {DatabaseSync} from 'node:sqlite';
import {createRequire} from 'node:module';
import {startHttpsServer} from '../regression/helpers.mjs';
const require=createRequire(new URL('../../package.json',import.meta.url)),{chromium}=require('playwright');
const configured=process.env.REVIEW_NO_KEY!=='1';
const directory=await mkdtemp(join(tmpdir(),'fq-review-ui-')),shots=process.env.REVIEW_EVIDENCE_DIR||join(directory,'shots');await mkdir(shots,{recursive:true});
const hook=join(directory,'model-hook.mjs');
await writeFile(hook,`globalThis.__fqaiModelHook=async(cfg,body)=>{if(body.fqAction!=='essay-review-checks')throw Error('Unexpected model action');const input=JSON.parse(body.messages[1].content);return {choices:[{message:{content:JSON.stringify({items:input.items.map(item=>({hash:item.hash,status:'handled',reason:'离线核对：请老师核实',quote:item.passages[0]||''}))})}}],usage:{prompt_tokens:10,completion_tokens:5}};};`);
const server=await startHttpsServer({setupKey:'SyntheticReviewSetup2026',extraEnv:{DEEPSEEK_API_KEY:configured?'synthetic-offline-hook-key':'',AI_WEB:'off',NODE_OPTIONS:'--import='+hook}}),base='https://localhost:'+server.port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const context=await browser.newContext({ignoreHTTPSErrors:true,viewport:{width:1280,height:900}}),page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));
async function api(method,path,body){const response=await context.request.fetch(base+'/api'+path,{method,headers:{'X-FQ':'1','Content-Type':'application/json'},data:body===undefined?undefined:JSON.stringify(body)});const data=await response.json();assert.ok(response.ok(),JSON.stringify({path,status:response.status(),data}));return data;}
let db;
try{
 await api('POST','/setup',{setupKey:'SyntheticReviewSetup2026',name:'主管',username:'sup',password:'Supervisor2026',demo:false});
 const writer=await api('POST','/users',{username:'writer.review',name:'文书老师',role:'writer'}),other=await api('POST','/users',{username:'writer.other',name:'其他老师',role:'writer'});
 await api('PUT','/t/students/student-one',{id:'student-one',name:'李晓明',englishName:'Li Xiaoming',status:'active',writerIds:[writer.user.id,other.user.id],profile:{phone:'13800001234'}});
 db=new DatabaseSync(join(server.dir,'apply.sqlite'));
 const put=(table,id,data)=>db.prepare('INSERT OR REPLACE INTO records(tbl,id,student_id,data,updated_at) VALUES(?,?,?,?,?)').run(table,id,'student-one',JSON.stringify({id,studentId:'student-one',...data}),data.updatedAt||'2026-11-30T00:00:00.000Z');
 const old='Vibrato was difficult. Community concerts made me proud.\n\nMy musical career began with Li Xiaoming (13800001234).';
 const current=old.replace('Vibrato was difficult.','Vibrato became easier.');
 put('documents','doc-one',{title:'文书退回核对测试',type:'ps',applicationIds:[],writerId:writer.user.id,status:'revising',currentVersionId:'version-current',updatedAt:'2026-11-30T00:00:00.000Z'});
 put('versions','version-old',{documentId:'doc-one',kind:'text',text:old,no:1,createdBy:writer.user.id});
 put('versions','version-current',{documentId:'doc-one',kind:'text',text:current,no:2,createdBy:writer.user.id});
 put('reviews','review-one',{documentId:'doc-one',versionId:'version-old',stage:'supervisor',decision:'changes',comment:'1. 修改 vibrato 表达。\n2. 补充 community 经历；③ 说明 musical career 目标。',createdAt:'2026-11-30T00:00:00.000Z'});
 await api('POST','/logout');await api('POST','/login',{username:'writer.review',password:writer.password});await api('POST','/password',{old:writer.password,new:'WriterPassword2026'});
 await page.goto(base+'/#/doc/doc-one');await page.getByText('程序粗判，仅供参考。',{exact:false}).waitFor();
 assert.equal(await page.locator('.rc-row').count(),3);assert.equal(await page.getByText('已在正文中找到相关修改',{exact:true}).count(),1);
 assert.equal((await api('GET','/ai/status')).usage.used,0);
 const checkbox=page.locator('[data-act=review-check-toggle]').nth(1);await checkbox.check();await page.getByText('已手工标记处理',{exact:true}).waitFor();
 await page.reload();await page.getByText('已手工标记处理',{exact:true}).waitFor();assert.equal((await api('GET','/ai/status')).usage.used,0);
 await page.locator('[data-act=review-check-toggle]').nth(1).uncheck();
 let usage;
 if(configured){await page.getByRole('button',{name:'核对还没勾的几条（2）'}).waitFor();
 await page.locator('[data-review-tier]').selectOption('pro');await page.locator('[data-act=review-check-model]').click();await page.locator('.rc-model').first().waitFor();
 usage=(await api('GET','/ai/status')).usage;assert.equal(usage.used,1);assert.equal(usage.pro,1);
 assert.equal(await page.getByText('模型：已处理',{exact:true}).count(),1);assert.equal(await page.getByText('模型：不确定',{exact:true}).count(),1);
 }else{await page.getByText('模型未配置；程序粗判与手工勾选仍可使用。',{exact:true}).waitFor();assert.equal(await page.locator('[data-act=review-check-model]').count(),0);usage=(await api('GET','/ai/status')).usage;assert.equal(usage.used,0);}
 assert.equal(JSON.parse(db.prepare("SELECT data FROM records WHERE tbl='versions' AND id='version-current'").get().data).text,current);
 await page.waitForTimeout(3500);await page.screenshot({path:join(shots,'review-checklist-desktop.png'),fullPage:true});
 await page.setViewportSize({width:375,height:812});await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),375);await page.screenshot({path:join(shots,'review-checklist-375.png'),fullPage:true});
 const version=JSON.parse(db.prepare("SELECT data FROM records WHERE tbl='versions' AND id='version-current'").get().data);put('versions','version-current',{...version,kind:'upload',text:undefined,upload:{key:'not-a-real-file',name:'文书.docx'}});
 await page.locator('[data-act=review-check-refresh]').click();await page.getByText('当前版本为网盘或上传文件，系统读不到正文；仅显示意见与手工勾选。',{exact:true}).waitFor();
 assert.equal(await page.locator('[data-act=review-check-model]').count(),0);assert.equal(await page.locator('.rc-model').count(),0);
 await page.locator('[data-act=review-check-toggle]').first().check();await page.getByText('已手工标记处理',{exact:true}).waitFor();
 await api('POST','/logout');await api('POST','/login',{username:'writer.other',password:other.password});await api('POST','/password',{old:other.password,new:'OtherPassword2026'});await page.reload();await page.locator('.content').waitFor();assert.equal(await page.locator('.rc-panel').count(),0);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({pass:true,offlineModel:configured,chat:usage.used,pro:usage.pro,width:375,errors,shots}));
}finally{db?.close();await browser.close();await server.cleanup();await rm(directory,{recursive:true,force:true});}
