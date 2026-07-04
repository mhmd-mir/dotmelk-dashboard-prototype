/* ============================================================
   Mobile General Content — all 7 public_content pages.
   Depends on: ../assets/dashboard.js · ../assets/general-content.js
   ============================================================ */

/* ---- shell helpers ---- */
function mDrawer(open){
  document.getElementById('mDrawer').classList.toggle('open',open);
  document.getElementById('mDrawerOv').classList.toggle('open',open);
}
function mSheet(id,open){ document.getElementById(id).classList.toggle('open',open); }
function mScreen(id,open){ document.getElementById(id).classList.toggle('open',open); }

/* ==============================================================
   1. CONTENT EDITOR  (about / ads-desc / rules)
   ============================================================== */
let __mEdKey = null;

function initMEditor(opts){
  __mEdKey = opts.key;
  const doc = CONTENT_DOCS[opts.key];
  const root = document.getElementById('mEdRoot'); if(!root) return;
  root.innerHTML = `
    <div class="m-editor-meta">
      <span><i data-lucide="clock"></i>&nbsp;${doc.updatedAt}</span>
      <span class="dirty" id="mEdDirty"><span class="dot"></span>ذخیره‌نشده</span>
    </div>
    <div class="m-ed-info"><i data-lucide="user-round"></i>&nbsp;ویرایش‌کننده: ${doc.updater}</div>
    <div class="m-editor">
      <textarea id="mEdTa" placeholder="${opts.hint||''}" oninput="mEdInput()">${esc(doc.content)}</textarea>
    </div>`;
  mEdSync();
  if(window.lucide) lucide.createIcons();
}

function mEdInput(){ mEdSync(); }

function mEdSync(){
  const ta = document.getElementById('mEdTa'); if(!ta) return;
  const dirty = ta.value !== CONTENT_DOCS[__mEdKey].content;
  const d = document.getElementById('mEdDirty'); if(d) d.classList.toggle('show', dirty);
  const btn = document.getElementById('mEdSaveBtn'); if(btn) btn.disabled = !dirty;
  const cnt = document.getElementById('mEdCountVal'); if(cnt) cnt.textContent = faNum(ta.value.length);
}

function mEdReset(){
  document.getElementById('mEdTa').value = CONTENT_DOCS[__mEdKey].content;
  mEdSync();
}

function mEdSave(){
  const val = document.getElementById('mEdTa').value;
  CONTENT_DOCS[__mEdKey].content = val;
  CONTENT_DOCS[__mEdKey].updatedAt = 'همین الان';
  mEdSync();
  toast('تغییرات ذخیره شد','success');
}

/* ==============================================================
   2. APP VERSIONS  (application.html)
   ============================================================== */
let __mVerLinks = [];
let __mVerEditId = null;

function mRenderVersions(){
  const box = document.getElementById('mVerList'); if(!box) return;
  if(!APP_VERSIONS.length){
    box.innerHTML = mGcEmpty('package-x','نسخه‌ای ثبت نشده','اولین نسخه را ثبت کنید.');
    if(window.lucide) lucide.createIcons(); return;
  }
  box.innerHTML = APP_VERSIONS.map(v=>{
    const pm = platformMeta(v.platform);
    const extCnt = (v.externalLinks||[]).length;
    const intCnt = (v.internalLinks||[]).length;
    return `<div class="m-entity-row" onclick="mOpenVerLinks('${v.id}')">
      <div class="er-ico ${pm.cls}"><i data-lucide="${pm.icon}"></i></div>
      <div class="er-body">
        <div class="er-title">${esc(v.versionName||'—')}</div>
        <div class="er-desc">${pm.title} · شماره نسخه ${faNum(v.version)}</div>
        <div style="display:flex;gap:5px;margin-top:5px;flex-wrap:wrap">
          ${v.forceUpdate?'<span class="badge warning">آپدیت اجباری</span>':'<span class="badge neutral">اختیاری</span>'}
          ${extCnt?`<span class="badge info">${faNum(extCnt)} مارکت</span>`:''}
          ${intCnt?`<span class="badge neutral">${faNum(intCnt)} فایل داخلی</span>`:''}
        </div>
      </div>
      <div class="er-more" onclick="event.stopPropagation();mOpenVerSheet('${v.id}')"><i data-lucide="more-vertical"></i></div>
    </div>`;
  }).join('');
  if(window.lucide) lucide.createIcons();
}

function mOpenVerLinks(id){
  const v = APP_VERSIONS.find(x=>x.id===id);
  const all = [...(v.externalLinks||[]), ...(v.internalLinks||[])];
  document.getElementById('mVerLinkTitle').textContent = `${v.versionName} · ${platformMeta(v.platform).title}`;
  document.getElementById('mVerLinkBody').innerHTML = all.length
    ? all.map(l=>`
      <div class="gc-link-row">
        <i data-lucide="${'architecture_type' in l?'cpu':'store'}"></i>
        <div class="gc-lr-b">
          <div>${'architecture_type' in l ? archTitle(l.architecture_type) : storeTitle(l.type)}</div>
          <div class="gc-lr-url">${esc(l.url)}</div>
        </div>
        <button class="m-iconbtn" onclick="toast('لینک کپی شد','success')"><i data-lucide="copy"></i></button>
      </div>`).join('')
    : '<div class="gc-empty">لینکی ثبت نشده است.</div>';
  mSheet('mVerLinkSheet', true);
  if(window.lucide) lucide.createIcons();
}

function mOpenVerSheet(id){
  document.getElementById('mVerActEdit').onclick = ()=>{ mSheet('mVerSheet',false); mOpenVerForm(id); };
  document.getElementById('mVerActDel').onclick  = ()=>{ mSheet('mVerSheet',false); mDeleteVer(id); };
  mSheet('mVerSheet', true);
}

function mOpenVerFormNew(){ mOpenVerForm(null); }

function mOpenVerForm(id){
  const v = id ? APP_VERSIONS.find(x=>x.id===id) : null;
  __mVerEditId = id||null;
  __mVerLinks = (v?.externalLinks||[]).slice();
  document.getElementById('mVerFormTitle').textContent = v ? 'ویرایش نسخه' : 'ثبت نسخه جدید';
  document.getElementById('mVerFName').value  = v?.versionName||'';
  document.getElementById('mVerFNum').value   = v?.version||'';
  document.getElementById('mVerFPlat').value  = v?.platform||'';
  document.getElementById('mVerFForce').value = v ? (v.forceUpdate?'1':'0') : '';
  mRenderVerLinks();
  mScreen('mVerForm', true);
}

function mRenderVerLinks(){
  const box = document.getElementById('mVerFLinks'); if(!box) return;
  box.innerHTML = __mVerLinks.length
    ? __mVerLinks.map((l,i)=>`
      <div class="gc-link-row">
        <i data-lucide="store"></i>
        <div class="gc-lr-b"><div>${storeTitle(l.type)}</div><div class="gc-lr-url">${esc(l.url)}</div></div>
        <button class="m-iconbtn" onclick="mRemVerLink(${i})"><i data-lucide="x"></i></button>
      </div>`).join('')
    : '<div class="gc-empty">لینکی افزوده نشده است.</div>';
  if(window.lucide) lucide.createIcons();
}

function mRemVerLink(i){ __mVerLinks.splice(i,1); mRenderVerLinks(); }

function mOpenLinkForm(){
  document.getElementById('mLinkFStore').value = '';
  document.getElementById('mLinkFUrl').value   = '';
  mScreen('mLinkForm', true);
}

function mConfirmLink(){
  const store = document.getElementById('mLinkFStore').value;
  const url   = document.getElementById('mLinkFUrl').value.trim();
  if(!store||!url){ toast('مارکت و لینک را وارد کنید','error'); return; }
  __mVerLinks.push({type:+store, url});
  mRenderVerLinks();
  mScreen('mLinkForm', false);
}

function mSaveVer(){
  const versionName = document.getElementById('mVerFName').value.trim();
  const version     = document.getElementById('mVerFNum').value;
  const platform    = document.getElementById('mVerFPlat').value;
  const force       = document.getElementById('mVerFForce').value;
  if(!platform||!version){ toast('پلتفرم و شماره نسخه الزامی است','error'); return; }
  if(__mVerEditId){
    const v = APP_VERSIONS.find(x=>x.id===__mVerEditId);
    Object.assign(v,{versionName, version:+version, platform, forceUpdate:force==='1', externalLinks:__mVerLinks.slice()});
  } else {
    APP_VERSIONS.push({id:'v'+Date.now(), versionName, version:+version, platform, forceUpdate:force==='1', externalLinks:__mVerLinks.slice(), internalLinks:null});
  }
  mScreen('mVerForm', false);
  mRenderVersions();
  toast('نسخه ذخیره شد','success');
}

function mDeleteVer(id){
  const v = APP_VERSIONS.find(x=>x.id===id);
  if(!confirm(`آیا از حذف نسخه «${v.versionName}» مطمئن هستید؟`)) return;
  APP_VERSIONS = APP_VERSIONS.filter(x=>x.id!==id);
  mRenderVersions();
  toast('نسخه حذف شد','success');
}

/* ==============================================================
   3. GUIDES  (guides.html)
   ============================================================== */
let __mGuideSrch = '';
let __mGuideEditId = null;
let __mGuideFile = null;

function mRenderGuides(){
  const box = document.getElementById('mGuideList'); if(!box) return;
  const q = __mGuideSrch.trim();
  const list = q ? GUIDES.filter(g=>g.title.includes(q)||(g.description||'').includes(q)) : GUIDES;
  const cnt = document.getElementById('mGuideCount'); if(cnt) cnt.textContent = `${faNum(list.length)} راهنما`;
  if(!list.length){ box.innerHTML = mGcEmpty('book-x','راهنمایی پیدا نشد','عبارت جستجو را تغییر دهید.'); if(window.lucide) lucide.createIcons(); return; }
  box.innerHTML = list.map(g=>`
    <div class="m-entity-row">
      <div class="er-ico"><i data-lucide="book-open"></i></div>
      <div class="er-body">
        <div class="er-title">${esc(g.title)}</div>
        <div class="er-desc">${esc(g.description||'')}</div>
        <div style="margin-top:5px">
          ${g.fileLink?'<span class="badge success"><i data-lucide="paperclip"></i>فایل ضمیمه</span>':'<span class="badge neutral">بدون فایل</span>'}
        </div>
      </div>
      <div class="er-more" onclick="mOpenGuideSheet('${g.id}')"><i data-lucide="more-vertical"></i></div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}

function mOpenGuideSheet(id){
  document.getElementById('mGuideActEdit').onclick = ()=>{ mSheet('mGuideSheet',false); mOpenGuideForm(id); };
  document.getElementById('mGuideActDel').onclick  = ()=>{ mSheet('mGuideSheet',false); mDelGuide(id); };
  mSheet('mGuideSheet', true);
}

function mOpenGuideFormNew(){ mOpenGuideForm(null); }

function mOpenGuideForm(id){
  const g = id ? GUIDES.find(x=>x.id===id) : null;
  __mGuideEditId = id||null;
  __mGuideFile   = g?.fileLink||null;
  document.getElementById('mGuideFormTitle').textContent = g ? 'ویرایش راهنما' : 'راهنمای جدید';
  document.getElementById('mGuideFTitle').value = g?.title||'';
  document.getElementById('mGuideFDesc').value  = g?.description||'';
  mRenderGuideFile();
  mScreen('mGuideForm', true);
}

function mRenderGuideFile(){
  const box = document.getElementById('mGuideFFile'); if(!box) return;
  box.innerHTML = __mGuideFile
    ? `<div class="gc-file-row"><i data-lucide="file-check-2"></i><span class="grow">${esc(__mGuideFile)}</span><button class="m-iconbtn" onclick="__mGuideFile=null;mRenderGuideFile()"><i data-lucide="x"></i></button></div>`
    : `<div class="gc-dropzone" onclick="document.getElementById('mGuideFFileIn').click()"><i data-lucide="upload-cloud"></i><span>انتخاب فایل</span></div>`;
  if(window.lucide) lucide.createIcons();
}

function onMGuideFile(inp){ const f=inp.files[0]; if(f){ __mGuideFile=f.name; mRenderGuideFile(); } }

function mSaveGuide(){
  const title = document.getElementById('mGuideFTitle').value.trim();
  const desc  = document.getElementById('mGuideFDesc').value.trim();
  if(!title){ toast('عنوان الزامی است','error'); return; }
  if(!__mGuideEditId && !__mGuideFile){ toast('فایل راهنما الزامی است','error'); return; }
  if(__mGuideEditId){ const g=GUIDES.find(x=>x.id===__mGuideEditId); Object.assign(g,{title, description:desc, fileLink:__mGuideFile}); }
  else GUIDES.unshift({id:'g'+Date.now(), title, description:desc, fileLink:__mGuideFile});
  mScreen('mGuideForm', false);
  mRenderGuides();
  toast('راهنما ذخیره شد','success');
}

function mDelGuide(id){
  const g = GUIDES.find(x=>x.id===id);
  if(!confirm(`آیا از حذف «${g.title}» مطمئن هستید؟`)) return;
  GUIDES = GUIDES.filter(x=>x.id!==id);
  mRenderGuides();
  toast('راهنما حذف شد','success');
}

/* ==============================================================
   4. FAQS  (faqs.html)
   ============================================================== */
let __mFaqSrch = '';
let __mFaqOpen = null;
let __mFaqEditId = null;

function mRenderFaqs(){
  const box = document.getElementById('mFaqList'); if(!box) return;
  const q = __mFaqSrch.trim();
  const list = q ? FAQS.filter(f=>f.question.includes(q)||f.answer.includes(q)) : FAQS;
  const cnt = document.getElementById('mFaqCount'); if(cnt) cnt.textContent = `${faNum(list.length)} سوال`;
  if(!list.length){ box.innerHTML = mGcEmpty('message-circle-question','سوالی پیدا نشد','عبارت جستجو را تغییر دهید.'); if(window.lucide) lucide.createIcons(); return; }
  box.innerHTML = list.map(f=>`
    <div class="m-faq-item ${__mFaqOpen===f.id?'open':''}" id="mfaq-${f.id}">
      <div class="m-faq-q" onclick="mToggleFaq('${f.id}')">
        <span style="color:var(--primary);flex-shrink:0"><i data-lucide="help-circle" style="width:17px;height:17px"></i></span>
        <span class="fq-text">${esc(f.question)}</span>
        <button class="m-faq-more" onclick="event.stopPropagation();mOpenFaqSheet('${f.id}')"><i data-lucide="more-vertical"></i></button>
        <i data-lucide="chevron-down" class="fq-chev"></i>
      </div>
      <div class="m-faq-a"><div class="m-faq-a-in">${esc(f.answer)}</div></div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}

function mToggleFaq(id){ __mFaqOpen = __mFaqOpen===id ? null : id; mRenderFaqs(); }

function mOpenFaqSheet(id){
  document.getElementById('mFaqActEdit').onclick = ()=>{ mSheet('mFaqSheet',false); mOpenFaqForm(id); };
  document.getElementById('mFaqActDel').onclick  = ()=>{ mSheet('mFaqSheet',false); mDelFaq(id); };
  mSheet('mFaqSheet', true);
}

function mOpenFaqFormNew(){ mOpenFaqForm(null); }

function mOpenFaqForm(id){
  const f = id ? FAQS.find(x=>x.id===id) : null;
  __mFaqEditId = id||null;
  document.getElementById('mFaqFormTitle').textContent = f ? 'ویرایش سوال' : 'سوال جدید';
  document.getElementById('mFaqFQ').value = f?.question||'';
  document.getElementById('mFaqFA').value = f?.answer||'';
  mScreen('mFaqForm', true);
}

function mSaveFaq(){
  const question = document.getElementById('mFaqFQ').value.trim();
  const answer   = document.getElementById('mFaqFA').value.trim();
  if(!question||!answer){ toast('سوال و پاسخ الزامی است','error'); return; }
  if(__mFaqEditId){ const f=FAQS.find(x=>x.id===__mFaqEditId); Object.assign(f,{question,answer}); }
  else FAQS.unshift({id:'f'+Date.now(), question, answer});
  mScreen('mFaqForm', false);
  mRenderFaqs();
  toast('سوال ذخیره شد','success');
}

function mDelFaq(id){
  if(!confirm('آیا از حذف این سوال مطمئن هستید؟')) return;
  FAQS = FAQS.filter(x=>x.id!==id);
  mRenderFaqs();
  toast('سوال حذف شد','success');
}

/* ==============================================================
   5. CONTACT  (contact.html)
   ============================================================== */
function mInitContact(){
  const f = CONTACT;
  ['mcWebsite','mcTel','mcTelegram','mcInstagram','mcLat','mcLng'].forEach(id=>{
    const key = id.replace('mc','').charAt(0).toLowerCase() + id.replace('mc','').slice(1);
    const fieldKey = {mcWebsite:'website',mcTel:'tel',mcTelegram:'telegram',mcInstagram:'instagram',mcLat:'lat',mcLng:'lng'}[id];
    const el = document.getElementById(id); if(el) el.value = f[fieldKey]||'';
  });
  const addr = document.getElementById('mcAddress'); if(addr) addr.value = f.address||'';
  mUpdatePin();
}

function mUpdatePin(){
  const lat = document.getElementById('mcLat')?.value;
  const lng = document.getElementById('mcLng')?.value;
  const el  = document.getElementById('mcCoords');
  if(el) el.textContent = (lat&&lng) ? `${lat}, ${lng}` : '—';
}

function mResetContact(){ mInitContact(); toast('تغییرات لغو شد','info'); }

function mSaveContact(){
  CONTACT = {
    website:   document.getElementById('mcWebsite').value.trim(),
    tel:       document.getElementById('mcTel').value.trim(),
    telegram:  document.getElementById('mcTelegram').value.trim(),
    instagram: document.getElementById('mcInstagram').value.trim(),
    lat:       document.getElementById('mcLat').value.trim(),
    lng:       document.getElementById('mcLng').value.trim(),
    address:   document.getElementById('mcAddress').value.trim(),
  };
  toast('اطلاعات تماس ذخیره شد','success');
}

/* ---- shared ---- */
function mGcEmpty(icon, title, desc){
  return `<div class="empty"><div class="e-ic"><i data-lucide="${icon}"></i></div><h4>${title}</h4><p>${desc}</p></div>`;
}
