  const fqPay={tab:'claimed',q:'',collect:null,collectError:null,loading:false,loadedAt:0,channel:'wechat',editor:null};
  const fqFeeLabels={draft:'草稿',sent:'待付款',claimed:'待确认收款',confirmed:'待代缴',disbursed:'已完成',cancelled:'已取消'};
  const fqFeeStatusLabel=(status,student=false)=>student&&status==='confirmed'?'已确认收款 · 老师代缴中':fqFeeLabels[status]||status;
  const fqFeeMoney=fen=>(Number(fen)/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const fqFeePlainAmount=fen=>(Number(fen)/100).toFixed(2);
  const fqFeeUrl=key=>'/api/files/'+encodeURIComponent(key);
  const fqFeeStudent=()=>ae()?.role==='student';
  const fqFeeStaff=()=>['supervisor','advisor'].includes(ae()?.role)&&!le();
  const fqFeeRejectPresets=['暂未查到到账，请核对转账记录','转账金额与费用单不一致，请核实','请补传清晰完整的转账截图（含金额与时间）'];
  function fqFeeButton(bill,action,label,primary=false){return `<button type="button" class="btn sm ${primary?'primary':''}" data-act="fee-${action}" data-id="${a(bill.id)}">${label}</button>`;}
  function fqFeeGallery(rows=[]){return `<div class="fb-gal">${rows.map(file=>`<button type="button" class="fb-th" data-act="fee-preview" data-key="${a(file.key)}" data-type="${a(file.type)}" data-name="${a(file.name)}" data-note="${a(file.note||'')}">${file.type.startsWith('image/')?`<img src="${fqFeeUrl(file.key)}" alt="${a(file.name)}" loading="lazy">`:'<div class="fb-file">PDF · 点击下载</div>'}<span class="fb-cap">${a(file.note||file.name)}</span></button>`).join('')}</div>`;}
  function fqFeeCloseLightbox(){const box=document.getElementById('lightbox');if(box){box.innerHTML='';box.hidden=true;}}
  function fqFeeOpenLightbox({key,type,name,note}){
    let box=document.getElementById('lightbox');
    if(!box){box=document.createElement('div');box.id='lightbox';box.className='fb-lb';box.hidden=true;document.body.appendChild(box);}
    const url=fqFeeUrl(key),isImg=String(type||'').startsWith('image/');
    box.innerHTML=`<div class="fb-lb-bg" data-act="fee-lb-close"></div><div class="fb-lb-box" role="dialog" aria-modal="true" aria-label="${a(name||'查看文件')}"><div class="fb-lb-head"><b>${a(name||'查看文件')}</b><button type="button" class="btn sm" data-act="fee-lb-close" aria-label="关闭预览">关闭</button></div><div class="fb-lb-body">${isImg?`<img class="fb-preview" src="${url}" alt="${a(name||'预览')}">`:'<p class="small muted">PDF 文件请下载后查看。</p>'}${note?`<div class="fb-lb-note">备注：${a(note)}</div>`:''}</div><div class="fb-lb-foot"><a class="btn sm" href="${url}" download="${a(name||'download')}">${I('download')} 下载文件</a><button type="button" class="btn sm primary" data-act="fee-lb-close">完成</button></div></div>`;
    box.hidden=false;
  }
  function fqFeeLoadCollect(force=false){
    if(fqPay.loading || (!force&&((fqPay.collect&&Date.now()-fqPay.loadedAt<30000) || fqPay.collectError)))return;
    fqPay.loading=true;if(force)fqPay.collectError=null;
    ge.call('GET','/fees/collect').then(result=>{fqPay.collect=result.collect;fqPay.loadedAt=Date.now();fqPay.collectError=null;}).catch(error=>fqPay.collectError=error.message).finally(()=>{fqPay.loading=false;if(location.hash.startsWith('#/fees')||location.hash==='#/settings/collect')Vs();});
  }
  function fqFeeQR(){
    fqFeeLoadCollect();const config=fqPay.collect;
    if(!config)return `<div class="notice">${a(fqPay.collectError||'正在加载收款码…')}${fqPay.collectError?' <button type="button" class="btn sm" data-act="fee-collect-retry">重新加载</button>':''}</div>`;
    const channel=config[fqPay.channel]?fqPay.channel:config.wechat?'wechat':'alipay',file=config[channel],chName=channel==='wechat'?'微信':'支付宝';
    return `<div class="fb-qr"><div class="fb-seg">${[['wechat','微信'],['alipay','支付宝']].map(([key,label])=>`<button type="button" class="btn sm ${key===channel?'primary':''}" data-act="fee-channel" data-channel="${key}" ${!config[key]?'disabled':''}>${label}</button>`).join('')}</div>${file?`<span class="fb-ch-badge fb-ch-${channel}">${chName}经营收款码</span>${file.type.startsWith('image/')?`<img class="fb-qr-image" src="${fqFeeUrl(file.key)}" alt="${chName}经营收款码" data-act="fee-preview" data-key="${a(file.key)}" data-type="${a(file.type)}" data-name="${a(chName+'收款码.'+(file.name.split('.').pop()||'png'))}" data-note="${a('收款人：'+config.payeeName)}">`:'<span>收款码为 PDF，请保存后查看</span>'}<b>收款人：${a(config.payeeName)}</b><span class="tiny muted2">手机上：长按上方二维码保存至相册（微信内可直接长按识别），或点下方按钮保存后在「扫一扫 → 相册」识别</span><a class="btn sm" href="${fqFeeUrl(file.key)}" download="${a(file.name)}">${I('download')} 保存收款码</a>`:'<span>收款码尚未配置，请联系顾问。</span>'}</div>`;
  }
  function fqFeeStaffActions(bill){
    return `${['draft','sent'].includes(bill.status)?fqFeeButton(bill,'edit','编辑')+fqFeeButton(bill,'cancel','取消费用单'):''}${bill.status==='draft'?fqFeeButton(bill,'send','发送给学生',true):''}${bill.status==='sent'&&de()?fqFeeButton(bill,'confirm','标记已付款',true):''}${bill.status==='claimed'?fqFeeButton(bill,'reject','退回核实')+fqFeeButton(bill,'confirm','确认收到',true):''}${bill.status==='confirmed'?(de()?fqFeeButton(bill,'unconfirm','撤销确认'):'')+fqFeeButton(bill,'disburse','已代缴，上传凭证',true):''}${bill.status==='disbursed'?fqFeeButton(bill,'disburse','补充/更换代缴凭证'):''}`;
  }
  function fqFeeDetails(bill,student=false){
    const histMap={create:'创建',edit:'修改',send:'发送',cancel:'取消',claim:'学生已付款',confirm:'确认收到',unconfirm:'撤销收款确认',reject:'退回核实',disburse:'已代缴'};
    return `<section class="panel fb-detail"><div class="panel-body stack"><div class="row between"><b>${a(bill.title)}</b><span class="pill ${bill.status==='sent'?'warn':bill.status==='disbursed'||bill.status==='confirmed'?'ok':''}">${fqFeeStatusLabel(bill.status,student)}</span></div><div class="fb-amt-row"><div class="fb-amount"><small>¥</small>${fqFeeMoney(bill.totalFen)}</div><button type="button" class="btn sm fb-copy-amt" data-act="fee-copy-amount" data-amount="${fqFeePlainAmount(bill.totalFen)}">${I('copy')} 复制金额</button></div><table class="fb-items"><tbody>${bill.items.map(item=>`<tr><td>${a(item.label)}</td><td>¥${fqFeeMoney(item.amountFen)}</td></tr>`).join('')}</tbody></table>${bill.studentNote?`<div class="small muted">顾问备注：${a(bill.studentNote)}</div>`:''}${bill.status==='sent'&&bill.lastReject?`<div class="fb-note">${student?`需重新核实付款：${a(bill.lastReject.reason)}（请核对金额或补传清晰截图后再点「我已付款」）`:`已退回核实：${a(bill.lastReject.reason)}`}</div>`:''}${bill.attachments.length?`<div class="small muted">缴费截图（${bill.attachments.length} 张，点击查看大图）</div>${fqFeeGallery(bill.attachments)}`:''}<div class="small muted">付款截止 ${a(bill.dueDate||'未设置')} · 顾问 ${a($t(bt.student(bill.studentId)?.advisorId))}</div>${student&&bill.status==='sent'?`${fqFeeQR()}<div><div class="small muted">付款时请在备注里填写：</div><button type="button" class="fb-ref" data-act="fee-copy" data-code="${a(bill.refCode)}">${a(bill.refCode)} ${I('copy')}</button></div>${fqFeeButton(bill,'claim','我已付款',true)}<div class="tiny muted2">付款截图选填。顾问核实到账后会确认，请勿重复付款。</div>`:`<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><span class="small">备注码</span><button type="button" class="fb-ref sm" data-act="fee-copy" data-code="${a(bill.refCode)}">${a(bill.refCode)} ${I('copy')}</button><span class="small muted">· ${fqFeeStatusLabel(bill.status,student)}</span></div>`}${student&&bill.status==='claimed'?`<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">${fqFeeButton(bill,'claim',bill.paymentProof?'更换付款截图':'补充付款截图')}<span class="tiny muted2">顾问正在核对到账情况，请勿重复付款。</span></div>`:''}${bill.paymentProof?`<div class="small muted">付款截图</div>${fqFeeGallery([bill.paymentProof])}`:''}${bill.disburseProof?`<div class="small muted">代缴凭证</div>${fqFeeGallery([bill.disburseProof])}`:''}${!student?`<div class="fb-detail-acts">${fqFeeStaffActions(bill)}</div><details><summary>操作历史（${(bill.history||[]).length}）</summary>${(bill.history||[]).map(event=>`<div class="tiny muted2">${a(m(event.at))} · ${a($t(event.by))} · ${a(histMap[event.action]||event.action)} ${a(event.note)}</div>`).join('')}</details>`:''}</div></section>`;
  }
  function fqFeePage(){
    if(document.body.dataset.diy==='1'||!['supervisor','advisor','student'].includes(ae()?.role))return Qe('没有费用单访问权限。');
    const rows=st.all('feeBills').slice().sort((x,y)=>$(y.updatedAt,x.updatedAt));
    const head=`<div class="page-head"><div><h2>${fqFeeStudent()?'付款':'收款'}<em>Payments</em></h2><p>${fqFeeStudent()?'需要你先付款、我们再代为缴纳的费用':'费用单：发给学生付款，确认到账后再代缴'}</p></div>${fqFeeStaff()?`<button class="btn primary" data-act="fee-new">${I('plus')} 新建费用单</button>`:''}</div>`;
    if(fqFeeStudent()){const visible=rows.filter(bill=>!['draft','cancelled'].includes(bill.status));const order={sent:0,claimed:1,confirmed:2,disbursed:3};visible.sort((x,y)=>(order[x.status]??9)-(order[y.status]??9)||$(y.updatedAt,x.updatedAt));return head+visible.map(bill=>fqFeeDetails(bill,true)).join('')+(visible.length?'':Me('暂无费用单','顾问发送费用单后会在这里显示。'));}
    const tabs=['claimed','sent','confirmed','disbursed','cancelled','draft'];
    const q=(fqPay.q||'').trim().toLowerCase();
    const match=bill=>!q||[bill.refCode,bill.title,bt.student(bill.studentId)?.name||''].some(v=>String(v||'').toLowerCase().includes(q));
    const tabRows=rows.filter(bill=>bill.status===fqPay.tab&&match(bill));
    const tabSumFen=tabRows.reduce((sum,bill)=>sum+Number(bill.totalFen||0),0);
    return head+`<div class="fb-bar"><div class="tabs fb-tabs">${tabs.map(status=>`<button class="tab ${status===fqPay.tab?'active':''}" data-act="fee-tab" data-status="${status}">${fqFeeLabels[status]}<span class="count ${status==='claimed'?'hot':''}">${rows.filter(bill=>bill.status===status).length}</span></button>`).join('')}</div><input class="input fb-search" type="search" data-act="fee-search" placeholder="搜索备注码 / 学生 / 标题…" value="${a(fqPay.q||'')}"></div><div class="fb-grp"><span>${fqFeeLabels[fqPay.tab]}</span><span class="n">${tabRows.length} 单</span><span class="fb-sub">合计 ¥${fqFeeMoney(tabSumFen)}</span></div>`+tabRows.map(bill=>`<article class="fb-row" data-fee="${a(bill.id)}"><div class="fb-main"><div class="fb-title">${a(bt.student(bill.studentId)?.name||'学生')} · ${a(bill.title)}</div><div class="fb-meta"><button type="button" class="fb-ref-inline" data-act="fee-copy" data-code="${a(bill.refCode)}" title="点击复制备注码">备注码 <b>${a(bill.refCode)}</b></button><span>${a(bill.dueDate||'未设截止')}</span>${bill.claimedAt?`<span>${a(m(bill.claimedAt))} 学生标记已付</span>`:''}<span>顾问 ${a($t(bt.student(bill.studentId)?.advisorId))}</span>${bill.attachments?.length?`<span class="fb-badge">缴费图 ${bill.attachments.length}</span>`:''}${bill.paymentProof?'<span class="fb-badge ok">含付款凭证</span>':''}${bill.disburseProof?'<span class="fb-badge ok">含代缴凭证</span>':''}</div>${bill.status==='sent'&&bill.lastReject?`<div class="fb-note">已退回核实：${a(bill.lastReject.reason)}</div>`:''}</div><div class="fb-money">¥${fqFeeMoney(bill.totalFen)}</div><div class="fb-actions">${fqFeeButton(bill,'view','详情')}${['draft','sent'].includes(bill.status)?fqFeeButton(bill,'edit','编辑')+fqFeeButton(bill,'cancel','取消费用单'):''}${bill.status==='draft'?fqFeeButton(bill,'send','发送给学生',true):''}${bill.status==='sent'&&de()?fqFeeButton(bill,'confirm','标记已付款',true):''}${bill.status==='claimed'?fqFeeButton(bill,'reject','退回核实')+fqFeeButton(bill,'confirm','确认收到',true):''}${bill.status==='confirmed'?(de()?fqFeeButton(bill,'unconfirm','撤销确认'):'')+fqFeeButton(bill,'disburse','已代缴，上传凭证'):''}${bill.status==='disbursed'?fqFeeButton(bill,'disburse','补充/更换代缴凭证'):''}</div></article>`).join('')+(tabRows.length?'':Me(q?'未找到匹配的费用单':'暂无费用单'));
  }
  async function fqFeeAction(id,action,body={}){
    try{await ge.call('POST',`/fees/${encodeURIComponent(id)}/${action}`,{...body,_base:st.get('feeBills',id)?.updatedAt});await st.load();fqPay.collect=null;fqPay.collectError=null;Vs();Ae('费用单已更新');}
    catch(error){if([403,404,409].includes(error.status)){await st.load();Vs();}throw error;}
  }
  async function fqFeeCompress(file,purpose='attachment'){
    const rawName=String(file.name||'upload').trim(),rawExt=rawName.includes('.')?rawName.split('.').pop().toLowerCase():'';
    const rawType=String(file.type||'').split(';')[0].trim().toLowerCase();
    const isPdf=rawType==='application/pdf'||rawExt==='pdf';
    const isHeic=['image/heic','image/heif'].includes(rawType)||['heic','heif'].includes(rawExt);
    const isImage=rawType.startsWith('image/')||['jpg','jpeg','jfif','png','webp','heic','heif'].includes(rawExt);
    if(purpose==='collect'&&isPdf)throw Error('收款码仅支持 JPG/PNG/WEBP 图片');
    if(!isPdf&&!isImage)throw Error('仅支持 JPG/PNG/WEBP/PDF');
    if(isPdf){
      const outName=rawExt==='pdf'?rawName:rawName.replace(/\.[^.]*$/,'')+'.pdf';
      if(file.name!==outName||file.type!=='application/pdf')file=new File([file],outName,{type:'application/pdf'});
      if(!file.size||file.size>10*1024*1024)throw Error('文件须为非空且不超过10 MB');return file;
    }
    const baseName=rawName.replace(/\.[^.]*$/,'')||'image';
    let bitmap;
    try{bitmap=await createImageBitmap(file);}catch{
      if(isHeic)throw Error('当前浏览器暂不支持直接上传 HEIC 格式，请在手机相册转为 JPG/PNG 或截图后上传');
      throw Error('图片读取失败，请确认文件未损坏或更换为 JPG/PNG');
    }
    try{
      const maxDim=Math.max(bitmap.width,bitmap.height),overDim=maxDim>2400;
      const keepCollectPng=purpose==='collect'&&rawType==='image/png'&&!overDim&&file.size<=10*1024*1024;
      const needsReencode=isHeic||rawExt==='jfif'||!['image/jpeg','image/png','image/webp'].includes(rawType)||overDim||file.size>(purpose==='collect'?10*1024*1024:2*1024*1024);
      if(!keepCollectPng&&needsReencode){
        const ratio=overDim?2400/maxDim:1,canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
        const context=canvas.getContext('2d');context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
        let blob=null;
        if(purpose==='collect'&&(rawType==='image/png'||rawExt==='png')){
          blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
          if(blob&&blob.size<=10*1024*1024)file=new File([blob],baseName+'.png',{type:'image/png'});else blob=null;
        }
        if(!blob){
          for(const q of [.85,.72,.6]){
            blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',q));
            if(blob&&blob.size<=10*1024*1024)break;
          }
          if(!blob)throw Error('图片压缩失败');
          file=new File([blob],baseName+'.jpg',{type:'image/jpeg'});
        }
      }else{
        const extMap={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
        const ext=extMap[rawType]||'jpg',validExts={'image/jpeg':['jpg','jpeg'],'image/png':['png'],'image/webp':['webp']}[rawType]||['jpg'];
        if(!validExts.includes(rawExt))file=new File([file],baseName+'.'+ext,{type:rawType||'image/jpeg'});
      }
    }finally{bitmap.close();}
    if(!file.size||file.size>10*1024*1024)throw Error('文件须为非空且不超过10 MB');return file;
  }
  function fqFeeReadPreview(file){
    return new Promise(resolve=>{
      if(!file||!String(file.type||'').startsWith('image/'))return resolve(null);
      const reader=new FileReader();reader.onload=()=>resolve(typeof reader.result==='string'?reader.result:null);reader.onerror=()=>resolve(null);reader.readAsDataURL(file);
    });
  }
  function fqFeeUpload(file,billId,purpose,progress=()=>{},control={}){
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest();control.xhr=xhr;xhr.open('POST','/api/files?'+new URLSearchParams({...(billId?{billId}:{}),purpose}));xhr.responseType='json';xhr.setRequestHeader('X-FQ','1');xhr.setRequestHeader('Content-Type',file.type);xhr.setRequestHeader('X-File-Name',encodeURIComponent(file.name));
      xhr.upload.onprogress=event=>progress(event.lengthComputable?Math.round(event.loaded/event.total*100):0);
      xhr.onload=()=>xhr.status===200?resolve(xhr.response.upload):reject(Error(xhr.response?.error||'上传失败，请重试'));xhr.onerror=()=>reject(Error('网络异常，请重试'));xhr.onabort=()=>reject(Error('已取消上传'));xhr.send(file);
    });
  }
  function fqFeeItemLine(item={label:'',amountFen:0}){return `<div class="fb-line"><input class="input" name="itemLabel" aria-label="费用项目" required maxlength="80" value="${a(item.label)}"><input class="input" name="itemAmount" aria-label="人民币金额" inputmode="decimal" required placeholder="0.00" value="${item.amountFen?(item.amountFen/100).toFixed(2):''}"><button type="button" class="btn sm" data-act="fee-remove-line" aria-label="删除费用行">×</button></div>`;}
  function fqFeeEditorValues(form){
    const values=_e(form),items=[...form.querySelectorAll('.fb-line')].map(line=>{
      const amount=line.querySelector('[name=itemAmount]').value.trim();if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(amount))throw Error('金额需为正数，最多两位小数');
      const [whole,fraction='']=amount.split('.'),amountFen=Number(whole)*100+Number(fraction.padEnd(2,'0'));if(amountFen<1||amountFen>100000000)throw Error('单项金额需在0.01至1,000,000元之间');
      return {label:line.querySelector('[name=itemLabel]').value.trim(),amountFen};
    });
    return {studentId:values.studentId,title:values.title,items,dueDate:values.dueDate||null,studentNote:values.studentNote||''};
  }
  function fqFeeCanDraft(form){
    if(!form)return false;
    try{const v=fqFeeEditorValues(form);return !!(v.title&&v.title.trim()&&v.items.length&&v.items.every(x=>x.label&&x.amountFen>0));}catch{return false;}
  }
  async function fqFeeEnsureDraft(editor){
    if(editor.bill)return editor.bill;
    if(editor.creating)return editor.creating;
    const form=document.getElementById('modalForm');if(!form)throw Error('编辑窗口已关闭');
    editor.creating=ge.call('POST','/fees',fqFeeEditorValues(form)).then(result=>{
      editor.bill=result.record;const sel=form.querySelector('[name=studentId]');if(sel)sel.disabled=true;return editor.bill;
    }).finally(()=>editor.creating=null);return editor.creating;
  }
  function fqFeeUploadList(editor){
    if(fqPay.editor!==editor||!document.getElementById('fbUploads'))return;
    document.getElementById('fbUploadedCount').textContent=`已上传 ${editor.uploads.filter(file=>file.status==='done').length} / 30`;
    document.getElementById('fbUploads').innerHTML=editor.uploads.map(file=>`<div class="fb-upc"><div class="fb-up-img">${file.preview?`<img src="${a(file.preview)}" alt="${a(file.name)}">`:a(file.name)}<button type="button" class="btn sm" data-act="fee-remove-upload" data-uid="${file.id}" aria-label="删除上传">×</button></div><div class="fb-progress"><i style="width:${file.progress||0}%"></i></div><span class="tiny">${a(file.error||({done:'上传完成',uploading:'正在上传',queued:'等待上传',pending:'填完标题与金额后自动上传'}[file.status]||''))}</span>${file.status==='error'?`<button type="button" class="btn sm" data-act="fee-retry-upload" data-uid="${file.id}">重试</button>`:''}<input class="input" aria-label="截图备注" placeholder="这张是什么（选填）" maxlength="100" data-fee-note="${file.id}" value="${a(file.note)}"></div>`).join('');
  }
  function fqFeePump(editor){
    if(editor.closed)return;
    const form=document.getElementById('modalForm');
    if(!editor.bill&&!fqFeeCanDraft(form)){
      let changed=false;
      for(const row of editor.uploads)if(row.status==='queued'){row.status='pending';changed=true;}
      if(changed)fqFeeUploadList(editor);
      return;
    }
    for(const row of editor.uploads)if(row.status==='pending')row.status='queued';
    while(editor.active<3){
      const file=editor.uploads.find(row=>row.status==='queued');if(!file)break;
      editor.active++;file.status='uploading';file.error='';fqFeeUploadList(editor);
      (async()=>{
        const blob=await fqFeeCompress(file.file,'attachment');const bill=await fqFeeEnsureDraft(editor);if(file.removed||editor.closed)return;
        file.upload=await fqFeeUpload(blob,bill.id,'attachment',percent=>{file.progress=percent;const index=editor.uploads.indexOf(file),bar=document.querySelectorAll('#fbUploads .fb-progress i')[index];if(bar)bar.style.width=percent+'%';},file);
        file.status='done';file.progress=100;file.preview=file.upload.type.startsWith('image/')?fqFeeUrl(file.upload.key):null;
      })().catch(error=>{file.status='error';file.error=error.message;}).finally(()=>{editor.active--;fqFeeUploadList(editor);fqFeePump(editor);});
    }
  }
  function fqFeeEditModal(bill=null){
    const students=ce.students().filter(student=>ce.manage(student.id));if(!students.length)return Ae('请先建立并分配学生档案',{error:true});
    const isSent=bill?.status==='sent';
    const editor={bill,active:0,closed:false,uploads:(bill?.attachments||[]).map(file=>({id:i('up'),name:file.name,note:file.note,upload:file,status:'done',progress:100,preview:file.type.startsWith('image/')?fqFeeUrl(file.key):null}))};fqPay.editor=editor;
    Oe({title:bill?'编辑费用单':'新建费用单',sub:isSent?'费用单已发送给学生，保存后立即生效':'发送后学生可在「付款」里看到并扫码付款',wide:true,submitLabel:isSent?'保存修改':'发送给学生',footExtra:isSent?'':'<button type="button" class="btn" data-act="fee-save-draft">保存草稿</button>',body:`<div id="fbEditor" class="stack"><div class="form-grid">${Le('studentId','学生',bill?.studentId||students[0].id,'select',{required:true,options:students.map(student=>[student.id,student.name]),attrs:bill?'disabled':''})}${Le('title','标题',bill?.title||'','text',{required:true})}</div><div><div class="label">费用明细（人民币）*</div><div id="fbItems">${(bill?.items||[{}]).map(fqFeeItemLine).join('')}</div><button type="button" class="btn sm" data-act="fee-add-line">${I('plus')} 添加一行</button><div class="fb-total">合计 <b id="fbTotal">¥${fqFeeMoney(bill?.totalFen||0)}</b></div></div><div class="form-grid">${Le('dueDate','付款截止',bill?.dueDate||'','date')}</div>${Le('studentNote','给学生的备注',bill?.studentNote||'','textarea',{full:true})}<div class="row between"><span>学校缴费截图（最多30张，每张可写备注）</span><span id="fbUploadedCount" class="tiny muted2"></span></div><div id="fbUploads" class="fb-up"></div><label class="btn">选择图片（可多选）<input type="file" data-act="fee-files" multiple accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif,.jfif" hidden></label><div class="tiny muted2">并发上传3张，单张≤10 MB；超过2 MB或2400px的图片将自动压缩。可先选图，填完标题和金额后自动上传。</div></div>`,onSubmit:async(values,form)=>{
      const intent=editor.intent||(isSent?'edit':'send');editor.intent=null;
      if(editor.uploads.some(file=>file.status==='pending')){fqFeePump(editor);Ae('正在上传待传图片，请稍候完成后再提交',{error:true});return false;}
      if(editor.active||editor.uploads.some(file=>file.status!=='done')){Ae('请等待上传完成；失败的文件请重试或删除',{error:true});return false;}
      const bill=await fqFeeEnsureDraft(editor),body=fqFeeEditorValues(form);body.studentId=bill.studentId;
      const result=await ge.call('PATCH','/fees/'+bill.id,{...body,_base:bill.updatedAt,attachments:editor.uploads.map(file=>({...file.upload,note:file.note}))});editor.bill=result.record;
      if(intent==='send'&&editor.bill.status==='draft')await ge.call('POST','/fees/'+bill.id+'/send',{_base:editor.bill.updatedAt});
      await st.load();fqPay.tab=intent==='send'||isSent?'sent':'draft';fqPay.collect=null;fqPay.collectError=null;Vs();Ae(isSent?'费用单修改已保存':intent==='send'?'费用单已发送':'草稿已保存');
    }});
    fqFeeUploadList(editor);
    const observer=new MutationObserver(()=>{if(!document.getElementById('fbEditor')){editor.closed=true;for(const file of editor.uploads){file.xhr?.abort();}observer.disconnect();if(editor.bill)st.refresh();}});observer.observe(document.getElementById('modal'),{childList:true,subtree:true});
  }
  function fqFeeCollectPanel(){
    fqFeeLoadCollect();const config=fqPay.collect;
    if(!config)return `<div class="panel-body">${a(fqPay.collectError||'正在加载收款码…')}${fqPay.collectError?' <button type="button" class="btn sm" data-act="fee-collect-retry">重新加载</button>':''}</div>`;
    return `<form id="fbCollectForm" class="panel-body stack"><div class="notice info">统一使用主管经营收款码。请核对收款人名称；仅主管可修改，收款码仅支持 JPG/PNG/WEBP 图片。</div>${Le('payeeName','收款人名称',config.payeeName,'text',{required:true})}<div class="form-grid">${[['wechat','微信'],['alipay','支付宝']].map(([channel,label])=>`<div class="stack"><b>${label}经营收款码</b>${config[channel]?fqFeeGallery([config[channel]]):'<span class="small muted">未配置</span>'}<input class="input" type="file" name="${channel}" accept="image/jpeg,image/png,image/webp,.heic,.heif,.jfif"><label class="small"><input type="checkbox" name="remove-${channel}">移除此收款码</label></div>`).join('')}</div><div class="tiny muted2" id="fbCollectProgress"></div><button class="btn primary" type="submit">保存收款码</button></form>`;
  }
  ms['fee-new']=()=>fqFeeEditModal();
  ms['fee-edit']=button=>fqFeeEditModal(st.get('feeBills',button.dataset.id));
  ms['fee-tab']=button=>{fqPay.tab=button.dataset.status;Vs();};
  ms['fee-channel']=button=>{fqPay.channel=button.dataset.channel;Vs();};
  ms['fee-collect-retry']=()=>{fqPay.collectError=null;fqFeeLoadCollect(true);Vs();};
  ms['fee-view']=button=>{const bill=st.get('feeBills',button.dataset.id);if(bill)Oe({title:'费用单详情',sub:bill.refCode,wide:true,body:fqFeeDetails(bill)});};
  ms['fee-preview']=button=>fqFeeOpenLightbox({key:button.dataset.key,type:button.dataset.type,name:button.dataset.name,note:button.dataset.note||''});
  ms['fee-lb-close']=()=>fqFeeCloseLightbox();
  ms['fee-copy']=button=>{(navigator.clipboard?.writeText(button.dataset.code)||Promise.reject()).then(()=>Ae('备注码已复制：'+button.dataset.code)).catch(()=>Ae('请长按备注码复制：'+button.dataset.code));};
  ms['fee-copy-amount']=button=>{const amt=button.dataset.amount||'';(navigator.clipboard?.writeText(amt)||Promise.reject()).then(()=>Ae('金额已复制：¥'+amt)).catch(()=>Ae('请手动输入金额：¥'+amt));};
  for(const action of ['send','cancel','confirm'])ms['fee-'+action]=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const directConfirm=action==='confirm'&&bill.status==='sent';
    Oe({title:directConfirm?'标记已付款':{send:'发送费用单',cancel:'取消费用单',confirm:'确认收到款项'}[action],sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · 备注码 ${a(bill.refCode)}</p><p>${directConfirm?'学生未在系统点「我已付款」时，由主管直接确认已收款；确认后将直接进入「待代缴」。请核对经营收款账户已实际到账。':action==='confirm'?'请核对经营收款账户已实际到账。系统不会自动验证转账。':action==='cancel'?'取消后不能恢复，请确认学生尚未付款。':'发送后学生可查看明细与收款码。'}</p>`,submitLabel:'确认',danger:action==='cancel',onSubmit:()=>fqFeeAction(bill.id,action)});
  };
  ms['fee-unconfirm']=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const targetLabel=bill.claimedAt?'待确认收款':'待付款';
    Oe({title:'撤销收款确认',sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · 备注码 ${a(bill.refCode)}</p><p class="small muted">撤销后费用单将退回「${targetLabel}」状态，此操作会写入审计日志。</p>${Le('reason','撤销原因（必填）','','textarea',{required:true,full:true})}`,submitLabel:'确认撤销',danger:true,onSubmit:values=>fqFeeAction(bill.id,'unconfirm',{reason:values.reason})});
  };
  ms['fee-reject']=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const chips=fqFeeRejectPresets.map(text=>`<button type="button" class="btn sm fb-chip" data-act="fee-reject-preset" data-text="${a(text)}">${a(text)}</button>`).join('');
    Oe({title:'退回核实 / 补传凭证',sub:bill.title,body:`<div class="stack"><div class="small muted">常用说明（点击填入）：</div><div class="fb-chips">${chips}</div>${Le('reason','请向学生说明需核实的内容','','textarea',{required:true,full:true})}</div>`,submitLabel:'退回待付款',onSubmit:values=>fqFeeAction(bill.id,'reject',{reason:values.reason})});
  };
  ms['fee-reject-preset']=button=>{const box=document.querySelector('#modalForm [name=reason]');if(box){box.value=button.dataset.text||'';box.focus();}};
  for(const action of ['claim','disburse'])ms['fee-'+action]=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const updating=(action==='claim'&&bill.status==='claimed')||(action==='disburse'&&bill.status==='disbursed');
    const title=action==='claim'?(updating?'补充 / 更换付款凭证':'我已付款'):(updating?'补充 / 更换代缴凭证':'登记已代缴');
    const proofLabel=action==='claim'?(updating?'新付款截图（必填，将替换当前凭证）':'付款截图（选填）'):(updating?'新代缴凭证（必填，将替换当前凭证）':'代缴凭证（选填）');
    Oe({title,sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · ${a(bill.refCode)}</p><label class="field full"><span class="label">${proofLabel}</span><input class="input" type="file" name="proof" ${updating?'required':''} accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif,.jfif"></label><div id="fbProofProgress" class="tiny muted2"></div>`,submitLabel:'确认提交',onSubmit:async(values,form)=>{
      const file=form.querySelector('[name=proof]').files[0],payload={};
      if(updating&&!file){Ae('请选择需要上传的凭证文件',{error:true});return false;}
      if(file){const purpose=action==='claim'?'payment':'disburse',blob=await fqFeeCompress(file,purpose),upload=await fqFeeUpload(blob,bill.id,purpose,percent=>{const target=document.getElementById('fbProofProgress');if(target)target.textContent='上传 '+percent+'%';});payload[action==='claim'?'paymentProof':'disburseProof']=upload;}
      await fqFeeAction(bill.id,action,payload);
    }});
  };
  ms['fee-add-line']=()=>{const target=document.getElementById('fbItems');if(target.children.length>=50)return Ae('最多50行',{error:true});target.insertAdjacentHTML('beforeend',fqFeeItemLine());};
  ms['fee-remove-line']=button=>{if(document.querySelectorAll('#fbItems .fb-line').length<=1)return Ae('请至少保留一行',{error:true});button.closest('.fb-line').remove();fqFeeUpdateTotal();if(fqPay.editor&&!fqPay.editor.bill&&fqPay.editor.uploads.some(f=>f.status==='pending')&&fqFeeCanDraft(document.getElementById('modalForm')))fqFeePump(fqPay.editor);};
  ms['fee-save-draft']=()=>{if(fqPay.editor)fqPay.editor.intent='draft';document.getElementById('modalForm')?.requestSubmit();};
  ms['fee-remove-upload']=button=>{
    const editor=fqPay.editor,file=editor?.uploads.find(file=>file.id===button.dataset.uid);if(!file)return;
    file.removed=true;file.xhr?.abort();editor.uploads=editor.uploads.filter(row=>row!==file);fqFeeUploadList(editor);
  };
  ms['fee-retry-upload']=button=>{const editor=fqPay.editor,file=editor?.uploads.find(file=>file.id===button.dataset.uid);if(!file)return;file.status='queued';file.progress=0;fqFeePump(editor);};
  function fqFeeUpdateTotal(){const form=document.getElementById('modalForm'),total=document.getElementById('fbTotal');if(!total||!form)return;try{total.textContent='¥'+fqFeeMoney(fqFeeEditorValues(form).items.reduce((sum,item)=>sum+item.amountFen,0));}catch{total.textContent='请检查金额';}}
  let fqFeeSearchTimer=null;
  document.addEventListener('input',event=>{
    if(event.target.dataset.act==='fee-search'){
      fqPay.q=event.target.value;clearTimeout(fqFeeSearchTimer);
      fqFeeSearchTimer=setTimeout(()=>{if(!document.getElementById('modal')?.innerHTML&&location.hash.startsWith('#/fees')){Vs();const el=document.querySelector('[data-act="fee-search"]');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}},180);
      return;
    }
    if(event.target.closest('#fbItems'))fqFeeUpdateTotal();
    if(event.target.closest('#fbEditor')&&fqPay.editor&&!fqPay.editor.bill&&fqPay.editor.uploads.some(f=>f.status==='pending')&&fqFeeCanDraft(document.getElementById('modalForm')))fqFeePump(fqPay.editor);
    if(event.target.dataset.feeNote){const file=fqPay.editor?.uploads.find(file=>file.id===event.target.dataset.feeNote);if(file)file.note=event.target.value;}
  });
  document.addEventListener('change',event=>{
    if(event.target.dataset.act!=='fee-files')return;
    const editor=fqPay.editor;if(!editor)return;
    const files=[...event.target.files];event.target.value='';
    if(files.length+editor.uploads.length>30)return Ae('每单最多30张，请减少选择数量',{error:true});
    for(const file of files){
      const entry={id:i('up'),name:file.name,note:'',file,status:'queued',progress:0,preview:null};
      editor.uploads.push(entry);
      fqFeeReadPreview(file).then(url=>{if(url&&!entry.preview&&!entry.removed&&!editor.closed){entry.preview=url;fqFeeUploadList(editor);}});
    }
    fqFeePump(editor);fqFeeUploadList(editor);
  });
  document.addEventListener('submit',async event=>{
    const form=event.target;if(form.id!=='fbCollectForm')return;event.preventDefault();
    const button=form.querySelector('button[type=submit]');if(button.disabled)return;button.disabled=true;
    try{
      const body={payeeName:form.elements.payeeName.value.trim(),wechat:fqPay.collect?.wechat||null,alipay:fqPay.collect?.alipay||null};
      for(const channel of ['wechat','alipay']){
        if(form.elements['remove-'+channel].checked)body[channel]=null;
        const file=form.elements[channel].files[0];if(file)body[channel]=await fqFeeUpload(await fqFeeCompress(file,'collect'),null,'collect',percent=>{document.getElementById('fbCollectProgress').textContent='上传 '+percent+'%';});
      }
      const result=await ge.call('PUT','/fees/collect',body);fqPay.collect=result.collect;fqPay.loadedAt=Date.now();fqPay.collectError=null;Vs();Ae('收款码已保存');
    }catch(error){Ae(error.message,{error:true});}finally{button.disabled=false;}
  });
  {
    const style=document.createElement('style');style.id='fq-payments-style';style.textContent=`
.fb-amt-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fb-amount{font-size:30px;font-weight:750;color:var(--accent)}.fb-amount small{font-size:15px;margin-right:2px}.fb-items{width:100%;border-collapse:collapse;font-size:13px}.fb-items td{padding:9px 0;border-bottom:1px dashed var(--line);overflow-wrap:anywhere}.fb-items td:last-child{text-align:right;white-space:nowrap;font-weight:600;padding-left:8px}
.fb-ref{display:inline-flex;align-items:center;gap:8px;background:#FFF4E8;color:#8A3B12;border:0;border-radius:8px;padding:6px 10px;font-weight:700;font-size:15px;letter-spacing:.06em;cursor:pointer}.fb-ref.sm{font-size:13px;padding:4px 8px}.fb-ref-inline{background:transparent;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline dotted}.fb-qr{display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;background:var(--panel2);border-radius:12px;text-align:center}.fb-qr-image{width:min(240px,72vw);max-width:100%;max-height:300px;height:auto;object-fit:contain;background:#fff;padding:8px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.06);cursor:zoom-in}.fb-seg{display:flex;gap:6px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:3px}.fb-ch-badge{display:inline-block;font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px}.fb-ch-wechat{background:#E8F8EE;color:#0A7E3B}.fb-ch-alipay{background:#E8F3FF;color:#1468D4}
.fb-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:4px}.fb-search{width:220px;max-width:100%}.fb-sub{margin-left:auto;color:var(--accent);font-weight:700}.fb-badge{background:var(--panel2);color:var(--muted);padding:1px 7px;border-radius:99px;font-size:11px}.fb-badge.ok{background:#E8F8EE;color:#0A7E3B}
.fb-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:14px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px}.fb-title{font-weight:650;font-size:14px}.fb-main{min-width:0;overflow-wrap:anywhere}.fb-meta{font-size:12px;color:var(--muted2);margin-top:4px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.fb-money{font-weight:700;font-size:15px;white-space:nowrap}.fb-actions{display:flex;gap:8px;flex-wrap:wrap;max-width:320px}.fb-detail-acts{display:flex;gap:8px;flex-wrap:wrap;padding-top:4px}.fb-note{font-size:12.5px;color:#8A3B12;background:#FFF4E8;border-radius:8px;padding:7px 10px;margin-top:6px;overflow-wrap:anywhere}.fb-grp{margin:16px 0 8px;font-size:12px;font-weight:700;color:var(--muted);display:flex;gap:8px;align-items:center}.fb-detail{margin-bottom:16px;overflow-wrap:anywhere}.fb-detail .btn.primary{justify-content:center;padding:12px}
.fb-chips{display:flex;flex-wrap:wrap;gap:6px}.fb-chip{font-size:12px;text-align:left;white-space:normal}
.fb-line{display:grid;grid-template-columns:minmax(0,1fr) 130px 32px;gap:8px;align-items:center;margin-bottom:8px}.fb-line input{width:100%;min-width:0}.fb-total{text-align:right;margin-top:6px;color:var(--accent)}.fb-total b{font-size:20px}
.fb-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.fb-th{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;padding:0;text-align:left;min-width:0;cursor:pointer}.fb-th img,.fb-file{width:100%;height:72px;object-fit:contain;background:var(--panel2)}.fb-file{display:flex;align-items:center;justify-content:center;font-size:11px}.fb-cap{display:block;font-size:11px;padding:5px 6px;color:var(--fg);overflow-wrap:anywhere}.fb-preview{max-width:100%;max-height:70vh;display:block;margin:auto}
.fb-lb{position:fixed;inset:0;z-index:150;display:grid;place-items:center;padding:16px}.fb-lb[hidden]{display:none}.fb-lb-bg{position:absolute;inset:0;background:rgba(20,14,32,.66)}.fb-lb-box{position:relative;z-index:1;background:#fff;border-radius:14px;width:min(820px,96vw);max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35)}.fb-lb-head,.fb-lb-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line)}.fb-lb-foot{border-bottom:0;border-top:1px solid var(--line);justify-content:flex-end}.fb-lb-body{padding:14px;overflow:auto;text-align:center}.fb-lb-note{margin-top:10px;font-size:13px;color:var(--muted);background:var(--panel2);padding:8px 12px;border-radius:8px;text-align:left;overflow-wrap:anywhere}
.fb-up{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.fb-upc{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;min-width:0}.fb-upc>input{border:0;border-top:1px solid var(--line);width:100%;min-width:0;padding:7px 8px;font-size:12px}.fb-up-img{height:74px;background:var(--panel2);position:relative;overflow:hidden}.fb-up-img img{width:100%;height:100%;object-fit:contain}.fb-up-img>button{position:absolute;right:4px;top:4px;background:#fff}.fb-upc>.tiny{display:block;padding:3px 6px;overflow-wrap:anywhere}.fb-progress{height:3px;background:#E7E2EC}.fb-progress i{display:block;height:3px;background:var(--accent)}
@media(max-width:700px){.fb-row{grid-template-columns:minmax(0,1fr) auto;gap:10px}.fb-actions{grid-column:1/-1;max-width:none}.fb-search{width:100%}.fb-tabs{flex-wrap:wrap}.fb-tabs .tab{padding:10px 8px;font-size:12px}.fb-line{grid-template-columns:minmax(0,1fr) 90px 28px}.fb-line .btn{padding:4px}#fbEditor .form-grid{grid-template-columns:1fr}.fb-detail .panel-body{padding:14px}.fb-up{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}.fb-ref{max-width:100%;overflow-wrap:anywhere}}
`;document.head.append(style);
  }
