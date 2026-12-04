  // No model request runs from rendering; only the explicit check button spends quota.
  const fqReviewUI={entries:new Map(),aiStatus:null};
  const fqReviewStamp=doc=>[doc.updatedAt,doc.currentVersionId].join(':');
  function fqReviewEligible(doc){return doc.status==='revising'&&!doc.archived&&(de()||(ne()&&ce.manage(doc.studentId))||(oe()&&doc.writerId===ae()?.id));}
  function fqReviewFetch(doc,entry){
    entry.loading=true;
    fqReviewUI.aiStatus ||= ge.call('GET','/ai/status').catch(()=>({enabled:false,essay:false}));
    Promise.all([ge.call('GET','/documents/'+encodeURIComponent(doc.id)+'/review-checks'),fqReviewUI.aiStatus]).then(([data,status])=>{
      entry.list=data.checklist;entry.ai=status;entry.error='';
    }).catch(error=>entry.error=error.message).finally(()=>{entry.loading=false;if(location.hash==='#/doc/'+doc.id)Vs();});
  }
  function fqReviewPanel(doc){
    if(!fqReviewEligible(doc))return '';
    let entry=fqReviewUI.entries.get(doc.id);
    if(!entry||entry.stamp!==fqReviewStamp(doc)){
      entry={stamp:fqReviewStamp(doc),loading:false,list:null,busy:false};fqReviewUI.entries.set(doc.id,entry);fqReviewFetch(doc,entry);
    }
    const list=entry.list;
    const head=`<div class="panel-head"><div><h3>${I('checksq')} 退回意见清单</h3><p>对照最近一条顾问或主管的退回意见，逐条检查。</p></div><button class="btn sm" data-act="review-check-refresh" data-id="${a(doc.id)}" ${entry.busy?'disabled':''}>刷新</button></div>`;
    if(entry.loading||!list)return `<section class="panel rc-panel">${head}<div class="panel-body small muted">${a(entry.error||'正在读取退回意见…')}</div></section>`;
    const eligible=list.lines.filter(line=>!line.manual&&line.program!=='found'&&line.model?.status!=='handled');
    return `<section class="panel rc-panel">${head}<div class="panel-body stack tight">${!list.readable?'<div class="notice">当前版本为网盘或上传文件，系统读不到正文；仅显示意见与手工勾选。</div>':`<div class="tiny muted2">程序粗判，仅供参考。${list.comparisonAvailable?'发现相关句子变化不等于完整落实意见，请老师逐条核实。':'上一版正文不可读，程序无法比较；可手工核对。'}</div>`}${list.omitted?`<div class="tiny muted2">仅列前12条，另有${list.omitted}条请对照原始审核意见。</div>`:''}${list.lines.map(line=>{
      const label=line.manual?'已手工标记处理':line.model?({handled:'已处理（模型核对）',unhandled:'未处理（模型核对）',uncertain:'不确定（模型核对）'}[line.model.status]||'不确定（模型核对）'):line.program==='found'?'已在正文中找到相关修改':list.readable?'正文里还没看到':'待手工核对';
      const model=line.model;
      return `<div class="rc-row"><label class="rc-toggle"><input type="checkbox" data-act="review-check-toggle" data-id="${a(doc.id)}" data-hash="${line.hash}" aria-label="标记已处理：${a(line.text)}" ${line.manual?'checked':''} ${entry.busy?'disabled':''}></label><div class="rc-main"><div>${a(line.text)}</div><div class="rc-meta"><span class="pill ${line.manual?'ok':line.program==='found'?'info':''}">${label}</span><span class="tiny muted2">${line.manual?'取消勾选可重新核对':'勾选表示已手工处理'}</span></div>${model?`<div class="rc-model"><b>模型：${{handled:'已处理',unhandled:'未处理',uncertain:'不确定'}[model.status]||'不确定'}</b> · ${a(model.reason)}${model.quote?`<blockquote>${a(model.quote)}</blockquote>`:''}</div>`:''}</div></div>`;
    }).join('')||'<div class="small muted">还没有可拆分的退回意见。</div>'}${list.readable&&list.lines.length?entry.ai?.enabled&&entry.ai?.essay?`<div class="rc-actions"><select class="select" data-review-tier="${a(doc.id)}" aria-label="核对模型" ${entry.busy?'disabled':''}><option value="flash" ${entry.mode!=='pro'?'selected':''}>自动 · Flash</option><option value="pro" ${entry.mode==='pro'?'selected':''}>Pro</option></select><button class="btn sm primary" data-act="review-check-model" data-id="${a(doc.id)}" ${entry.busy||!eligible.length?'disabled':''}>${entry.busy?'正在核对…':'核对还没勾的几条（'+eligible.length+'）'}</button></div><div class="tiny muted2">点击才扣 chat 额度（Pro另计）；只发送待确认意见与相关句段，已粗判有改动或已手工处理的条目不外发。结果不会修改正文。</div>`:`<div class="tiny muted2">${entry.ai?.essay?'模型未配置':'模型核对未对当前角色开放'}；程序粗判与手工勾选仍可使用。</div>`:''}</div></section>`;
  }
  ms['review-check-refresh']=button=>{fqReviewUI.entries.delete(button.dataset.id);fqReviewUI.aiStatus=null;Vs();};
  async function fqReviewUIWrite(id,change){
    const entry=fqReviewUI.entries.get(id);if(!entry?.list||entry.busy)return;
    const list=entry.list,mode=document.querySelector('[data-review-tier="'+id+'"]')?.value||entry.mode||'flash';entry.mode=mode;entry.busy=true;Vs();
    try{
      const base={base:list.base,reviewId:list.reviewId,versionId:list.versionId};
      const result=change?await ge.call('POST','/documents/'+encodeURIComponent(id)+'/review-checks',{...base,...change}):await ge.call('POST','/ai/review-checks',{...base,docId:id,mode});
      const nextDoc=result.document,curDoc=st.get('documents',id);
      if(nextDoc){
        const idx=(st.data.documents||[]).findIndex(d=>d.id===id);
        if(idx>=0)st.data.documents[idx]=Object.assign(st.data.documents[idx],nextDoc);
        if(nextDoc.updatedAt&&st.stamps)st.stamps['documents:'+id]=nextDoc.updatedAt;
      }else if(curDoc&&result.checklist?.base){
        curDoc.updatedAt=result.checklist.base;
        if(st.stamps)st.stamps['documents:'+id]=result.checklist.base;
      }
      const doc=st.get('documents',id);entry.list=result.checklist;if(doc)entry.stamp=fqReviewStamp(doc);entry.error='';
      Ae(change?'手工核对已保存':'核对完成；请老师核实结果，正文未改动');
    }catch(error){
      if(error.status===409){await st.load();fqReviewUI.entries.delete(id);}
      Ae(error.message,{error:true});
    }finally{entry.busy=false;Vs();}
  }
  ms['review-check-model']=button=>{fqReviewUIWrite(button.dataset.id).catch(error=>Ae(error.message,{error:true}));};
  document.addEventListener('change',event=>{
    const target=event.target;if(target.dataset.reviewTier){const entry=fqReviewUI.entries.get(target.dataset.reviewTier);if(entry)entry.mode=target.value;return;}if(target.dataset.act==='review-check-toggle')fqReviewUIWrite(target.dataset.id,{lineHash:target.dataset.hash,checked:target.checked}).catch(error=>Ae(error.message,{error:true}));
  });
  {
    const style=document.createElement('style');style.id='fq-review-check-styles';style.textContent=`.rc-panel{min-width:0}.rc-row{display:grid;grid-template-columns:20px minmax(0,1fr);gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}.rc-toggle{padding-top:2px}.rc-main{min-width:0;overflow-wrap:anywhere;white-space:pre-wrap}.rc-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px}.rc-model{font-size:12px;color:var(--muted);margin-top:8px}.rc-model blockquote{margin:6px 0 0;padding-left:10px;border-left:3px solid var(--line);overflow-wrap:anywhere}.rc-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.rc-actions .select{width:auto;max-width:100%}@media(max-width:600px){.rc-panel .panel-head{flex-wrap:wrap;gap:8px}.rc-main .pill{white-space:normal}.rc-actions>*{max-width:100%}}`;document.head.append(style);
  }
