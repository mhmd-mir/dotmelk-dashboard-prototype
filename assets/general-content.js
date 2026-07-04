/* ============================================================
   General Content section — shared data + logic for all 7 pages
   (application/versions, ads-desc, guides, rules, faqs, about, contact).
   Field names & structure mirror the Flutter dashboard source:
   public_content/{application,ads_desc,guide,rules,faqs,about,contact}_page.dart
   ============================================================ */

/* ---- option sources (from constants.dart) ---- */
const PLATFORMS = [
  {id:'web', title:'وب', icon:'globe', cls:'web'},
  {id:'android', title:'اندروید', icon:'smartphone', cls:'android'},
  {id:'ios', title:'iOS', icon:'apple', cls:'ios'},
  {id:'desktop', title:'دسکتاپ', icon:'monitor', cls:'desktop'},
];
const APP_STORES = [
  {id:1,title:'گوگل پلی'},{id:2,title:'بازار'},{id:3,title:'مایکت'},{id:4,title:'اپ استور'},
  {id:5,title:'سیبچه'},{id:6,title:'سیب اپ'},{id:7,title:'اناردونی'},{id:8,title:'مایکروسافت اپ استور'},
];
const ARCH_TYPES = [
  {id:1,title:'Arm64 (v8)'},{id:2,title:'Arm32 (v7)'},{id:3,title:'x86-64'},
  {id:4,title:'همه اندروید'},{id:6,title:'ویندوز ۶۴بیتی'},{id:8,title:'iOS'},
];
const YN = [{id:1,title:'بله'},{id:0,title:'خیر'}];

const platformMeta = id => PLATFORMS.find(p=>p.id===id) || PLATFORMS[0];
const storeTitle = id => (APP_STORES.find(s=>s.id===id)||{}).title || '—';
const archTitle = id => (ARCH_TYPES.find(a=>a.id===id)||{}).title || '—';

/* ---- app versions (ApplicationEntity) ---- */
let APP_VERSIONS = [
  {id:'v1', platform:'android', version:42, versionName:'2.4.0', forceUpdate:true,
    externalLinks:[{type:1,url:'https://play.google.com/store/apps/details?id=ir.dotmelk'},{type:2,url:'https://cafebazaar.ir/app/ir.dotmelk'}],
    internalLinks:[{architecture_type:1,url:'https://dl.dotmelk.ir/android/arm64/dotmelk-2.4.0.apk'},{architecture_type:2,url:'https://dl.dotmelk.ir/android/arm32/dotmelk-2.4.0.apk'},{architecture_type:4,url:'https://dl.dotmelk.ir/android/all/dotmelk-2.4.0.apk'}]},
  {id:'v2', platform:'ios', version:18, versionName:'2.3.5', forceUpdate:false,
    externalLinks:[{type:4,url:'https://apps.apple.com/ir/app/dotmelk/id123456'}], internalLinks:null},
  {id:'v3', platform:'web', version:1, versionName:'1.4.0', forceUpdate:false, externalLinks:[], internalLinks:null},
  {id:'v4', platform:'desktop', version:5, versionName:'0.0.19', forceUpdate:false,
    externalLinks:[], internalLinks:[{architecture_type:6,url:'https://dl.dotmelk.ir/windows/dotmelk-setup-0.0.19.exe'}]},
  {id:'v5', platform:'android', version:39, versionName:'2.2.0', forceUpdate:false,
    externalLinks:[{type:1,url:'https://play.google.com/store/apps/details?id=ir.dotmelk'}], internalLinks:null},
];

/* ---- content docs (single-field settings pages) ---- */
let CONTENT_DOCS = {
  adsDesc:{ content:'داتملک، بستری برای انتشار و مشاهده آگهی‌های خرید، فروش، رهن و اجاره ملک است. تمامی آگهی‌های ثبت‌شده پیش از انتشار توسط تیم پشتیبانی بررسی می‌شوند تا از صحت اطلاعات، تصاویر و قیمت درج‌شده اطمینان حاصل شود. کاربران موظف‌اند اطلاعات ملک، موقعیت مکانی و شرایط معامله را به‌صورت دقیق و صادقانه وارد کنند. آگهی‌های حاوی اطلاعات نادرست، تبلیغاتی نامرتبط یا محتوای نامناسب حذف خواهند شد.', updatedAt:'۲۸ اردیبهشت ۱۴۰۴', updater:'مریم صادقی' },
  rules:{ content:'استفاده از خدمات داتملک به منزله پذیرش کامل قوانین و مقررات این سامانه است. کاربران متعهد می‌شوند اطلاعات هویتی صحیح ارائه دهند و از ثبت آگهی یا درخواست جعلی خودداری کنند. آژانس‌های املاک عضو، ملزم به رعایت اصول اخلاق حرفه‌ای و پاسخ‌گویی به مشتریان در بازه زمانی معقول هستند. داتملک هیچ‌گونه مسئولیتی در قبال معاملات نهایی بین طرفین ندارد و صرفاً نقش واسط اطلاع‌رسانی را ایفا می‌کند. تخلف از این قوانین می‌تواند منجر به مسدودسازی موقت یا دائم حساب کاربری شود.', updatedAt:'۱۵ اردیبهشت ۱۴۰۴', updater:'حسین رضوانی' },
  about:{ content:'داتملک یک پلتفرم هوشمند و نقشه‌محور برای کشف، بررسی و مدیریت ملک است. ما با ترکیب داده‌های مکانی، ارزیابی محیطی و ابزارهای حرفه‌ای املاک، تلاش می‌کنیم تصمیم‌گیری در خرید، فروش، رهن و اجاره ملک را برای همه کاربران—از خریدار عادی تا مشاور حرفه‌ای—سریع‌تر، دقیق‌تر و قابل‌اعتمادتر کنیم. تیم داتملک متشکل از متخصصان فناوری، GIS و بازار املاک است که با هدف ساده‌سازی تجربه ملکی در ایران فعالیت می‌کند.', updatedAt:'۱۰ فروردین ۱۴۰۴', updater:'مدیر سامانه' },
};

/* ---- guides (GuideEntity) ---- */
let GUIDES = [
  {id:'g1', title:'راهنمای ثبت آگهی برای مشاوران', description:'مراحل کامل ثبت آگهی، افزودن تصویر و ارسال برای تایید', fileLink:'guide-register-ad.pdf'},
  {id:'g2', title:'راهنمای فعال‌سازی اشتراک Pro', description:'روش خرید، تمدید و مدیریت اشتراک برای مشاوران و آژانس‌ها', fileLink:'guide-subscription.pdf'},
  {id:'g3', title:'آموزش استفاده از نقشه داتملک', description:'جستجوی مکانی، لایه‌ها، کد نوسازی و ارزیابی محیطی ملک', fileLink:'guide-map.pdf'},
  {id:'g4', title:'راهنمای مدیریت پرسنل آژانس', description:'افزودن، حذف و تغییر سطح دسترسی اعضای آژانس', fileLink:null},
  {id:'g5', title:'آموزش ثبت درخواست ملک', description:'تفاوت ثبت درخواست با آگهی و نکات تکمیل فرم', fileLink:'guide-request.pdf'},
  {id:'g6', title:'راهنمای کیف پول و تراکنش‌ها', description:'شارژ کیف پول، مشاهده تراکنش‌ها و رفع مشکلات پرداخت', fileLink:'guide-wallet.pdf'},
];

/* ---- faqs (FaqEntity) ---- */
let FAQS = [
  {id:'f1', question:'چطور می‌توانم آگهی ملک خود را ثبت کنم؟', answer:'از منوی «داتملک من» گزینه «ثبت آگهی» را انتخاب کنید، نوع معامله، کاربری و نوع ملک را مشخص کرده و فرم مربوطه را تکمیل کنید. پس از بررسی توسط تیم داتملک، آگهی شما منتشر خواهد شد.'},
  {id:'f2', question:'تفاوت آگهی و درخواست ملک چیست؟', answer:'آگهی برای عرضه ملک (فروش، اجاره و...) استفاده می‌شود، در حالی که درخواست برای اعلام نیاز به خرید یا اجاره یک ملک با مشخصات مشخص است.'},
  {id:'f3', question:'اشتراک Pro چه امکاناتی اضافه می‌کند؟', answer:'اشتراک Pro شامل ثبت آگهی نامحدود، دسترسی به نقشه اختصاصی داتملک، ارزیابی محیطی ملک، مدیریت قراردادها و جلسات، و کد نوسازی است.'},
  {id:'f4', question:'چگونه می‌توانم آژانس املاک خود را ثبت کنم؟', answer:'از بخش «آژانس» در حساب کاربری خود گزینه «ثبت آژانس» را انتخاب کرده و مدارک و اطلاعات لازم را وارد کنید. پس از تایید، امکان مدیریت پرسنل و آگهی‌های آژانس فعال می‌شود.'},
  {id:'f5', question:'چرا آگهی من در وضعیت «نیاز به ویرایش» قرار گرفته؟', answer:'این وضعیت معمولاً به دلیل ناقص بودن اطلاعات، عدم تطابق تصاویر یا نیاز به اصلاح قیمت/موقعیت رخ می‌دهد. جزئیات دلیل را می‌توانید در صفحه آگهی مشاهده کنید.'},
  {id:'f6', question:'موقعیت مکانی نمایش‌داده‌شده روی نقشه دقیق است؟', answer:'برای حفظ حریم خصوصی مالکان، موقعیت برخی آگهی‌ها به‌صورت تقریبی نمایش داده می‌شود. آدرس دقیق پس از شروع گفتگو با آگهی‌دهنده در دسترس قرار می‌گیرد.'},
  {id:'f7', question:'چگونه با آگهی‌دهنده گفتگو کنم؟', answer:'در صفحه جزئیات هر آگهی یا درخواست، دکمه «شروع گفتگو» وجود دارد که شما را مستقیماً به چت مرتبط با همان آیتم متصل می‌کند.'},
  {id:'f8', question:'کیف پول در داتملک چه کاربردی دارد؟', answer:'کیف پول برای پرداخت هزینه ثبت آگهی، نردبان‌کردن آگهی، تمدید اشتراک و سایر خدمات ویژه سامانه استفاده می‌شود و از طریق درگاه بانکی قابل شارژ است.'},
];

/* ---- contact info ---- */
let CONTACT = { website:'https://dotmelk.ir', lng:'51.389822', tel:'02188776655', lat:'35.700058', telegram:'@dotmelk_support', instagram:'dotmelk.ir', address:'تهران، خیابان ولیعصر، بالاتر از میدان ونک، برج داتملک، طبقه ۶' };

/* ============================================================
   1) CONTENT EDITOR — generic single-field settings page
   (used by: ads-desc.html, rules.html, about.html)
   ============================================================ */
let editorCtx = null;
function initContentEditor(opts){
  editorCtx = opts;
  const doc = CONTENT_DOCS[opts.key];
  const root = document.getElementById('editorRoot');
  root.innerHTML = `
    <div class="card card-pad editor-card">
      <div class="editor-meta">
        <span class="em-item"><i data-lucide="clock"></i>آخرین ویرایش: ${doc.updatedAt}</span>
        <span class="em-item"><i data-lucide="user-round"></i>ویرایش‌کننده: ${doc.updater}</span>
        <span class="em-badge"><span class="editor-dirty" id="edDirty"><span class="dot"></span>تغییرات ذخیره‌نشده</span></span>
      </div>
      <textarea class="editor-textarea" id="edText" placeholder="${opts.hint||''}" oninput="onEditorInput()">${esc(doc.content)}</textarea>
      <div class="editor-footer">
        <span class="editor-count"><b id="edCount">0</b> کاراکتر</span>
        <div class="grow"></div>
        <button class="btn btn-outline" onclick="resetEditor()"><i data-lucide="rotate-ccw"></i>انصراف</button>
        <button class="btn btn-primary" onclick="saveEditor()"><i data-lucide="save"></i>ذخیره تغییرات</button>
      </div>
    </div>`;
  updateEditorCount();
  if(window.lucide) lucide.createIcons();
}
function updateEditorCount(){
  const t=document.getElementById('edText'); if(!t) return;
  document.getElementById('edCount').textContent = faNum(t.value.length);
  const dirty = t.value !== CONTENT_DOCS[editorCtx.key].content;
  document.getElementById('edDirty').classList.toggle('show', dirty);
}
function onEditorInput(){ updateEditorCount(); }
function resetEditor(){ document.getElementById('edText').value = CONTENT_DOCS[editorCtx.key].content; updateEditorCount(); }
function saveEditor(){
  const t=document.getElementById('edText').value;
  CONTENT_DOCS[editorCtx.key].content = t;
  CONTENT_DOCS[editorCtx.key].updatedAt = 'همین الان';
  updateEditorCount();
  toast('تغییرات با موفقیت ذخیره شد','success');
}

/* ============================================================
   2) APPLICATION / VERSIONS — table + modals
   ============================================================ */
function renderVersionsTable(){
  const body=document.getElementById('verBody');
  if(!body) return;
  body.innerHTML = APP_VERSIONS.map(v=>{
    const pm=platformMeta(v.platform);
    const linkCount = (v.externalLinks||[]).length + (v.internalLinks||[]).length;
    return `<tr>
      <td><div class="plat-badge ${pm.cls}"><span class="pb-ico"><i data-lucide="${pm.icon}"></i></span>${pm.title}</div></td>
      <td class="mono" style="font-weight:800">${esc(v.versionName)}</td>
      <td class="mono muted-cell">${faNum(v.version)}</td>
      <td>${v.forceUpdate?'<span class="badge warning">اجباری</span>':'<span class="badge neutral">اختیاری</span>'}</td>
      <td>${linkCount?`<span class="badge info">${faNum(linkCount)} لینک</span>`:'<span class="muted-cell">بدون لینک</span>'}</td>
      <td><div class="row-actions">
        ${v.internalLinks&&v.internalLinks.length?`<button class="act-i" title="لینک‌های داخلی (معماری‌ها)" onclick="openArchModal('${v.id}')"><i data-lucide="package"></i></button>`:''}
        <button class="act-i" title="آپلود فایل" onclick="openUploadModal('${v.id}')"><i data-lucide="upload"></i></button>
        <button class="act-i edit" title="ویرایش" onclick="openVersionModal('${v.id}')"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteVersion('${v.id}')"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join('');
  if(window.lucide) lucide.createIcons();
}

let verLinksWorking = [];
function openVersionModal(id){
  const v = id ? APP_VERSIONS.find(x=>x.id===id) : null;
  window.__verEditId = id||null;
  verLinksWorking = v ? (v.externalLinks||[]).slice() : [];
  document.getElementById('verModalTitle').textContent = v ? 'ویرایش نسخه' : 'ثبت نسخه جدید';
  document.getElementById('verVersionName').value = v?.versionName || '';
  document.getElementById('verVersion').value = v?.version ?? '';
  document.getElementById('verPlatform').value = v?.platform || '';
  document.getElementById('verForce').value = v ? (v.forceUpdate?1:0) : '';
  renderVerLinks();
  openModal('versionModal');
}
function renderVerLinks(){
  const box=document.getElementById('verLinksBox');
  box.innerHTML = verLinksWorking.length ? verLinksWorking.map((l,i)=>`
    <div class="link-row"><span class="lr-ico"><i data-lucide="store"></i></span>
      <div class="lr-body"><div class="lr-store">${storeTitle(l.type)}</div><div class="lr-url">${esc(l.url)}</div></div>
      <div class="lr-act"><button class="act-i del" onclick="removeVerLink(${i})"><i data-lucide="x"></i></button></div>
    </div>`).join('') : `<div class="t-caption" style="padding:8px 2px">هنوز لینکی افزوده نشده است.</div>`;
  if(window.lucide) lucide.createIcons();
}
function removeVerLink(i){ verLinksWorking.splice(i,1); renderVerLinks(); }
function openAddLinkModal(){ document.getElementById('addLinkStore').value=''; document.getElementById('addLinkUrl').value=''; openModal('addLinkModal'); }
function confirmAddLink(){
  const store=document.getElementById('addLinkStore').value, url=document.getElementById('addLinkUrl').value.trim();
  if(!store || !url){ toast('مارکت و لینک را وارد کنید','error'); return; }
  verLinksWorking.push({type:+store, url}); renderVerLinks(); closeModal('addLinkModal');
}
function saveVersion(){
  const versionName=document.getElementById('verVersionName').value.trim();
  const version=document.getElementById('verVersion').value;
  const platform=document.getElementById('verPlatform').value;
  const force=document.getElementById('verForce').value;
  if(!platform || !version){ toast('پلتفرم و شماره نسخه الزامی است','error'); return; }
  const id=window.__verEditId;
  if(id){
    const v=APP_VERSIONS.find(x=>x.id===id);
    Object.assign(v,{versionName, version:+version, platform, forceUpdate:force==='1', externalLinks:verLinksWorking.slice()});
  } else {
    APP_VERSIONS.push({id:'v'+Date.now(), versionName, version:+version, platform, forceUpdate:force==='1', externalLinks:verLinksWorking.slice(), internalLinks:null});
  }
  closeModal('versionModal'); renderVersionsTable();
  toast('اطلاعات نسخه ذخیره شد','success');
}
function deleteVersion(id){
  const v=APP_VERSIONS.find(x=>x.id===id);
  confirmDialog({title:'حذف نسخه', message:`آیا از حذف نسخه «${v.versionName}» (${platformMeta(v.platform).title}) مطمئن هستید؟`,
    onConfirm:()=>{ APP_VERSIONS=APP_VERSIONS.filter(x=>x.id!==id); renderVersionsTable(); toast('نسخه حذف شد','success'); }});
}
function openArchModal(id){
  const v=APP_VERSIONS.find(x=>x.id===id);
  document.getElementById('archModalSub').textContent = `پلتفرم ${platformMeta(v.platform).title} · ${v.versionName}`;
  document.getElementById('archBody').innerHTML = (v.internalLinks||[]).map(l=>`
    <div class="link-row"><span class="lr-ico"><i data-lucide="cpu"></i></span>
      <div class="lr-body"><div class="lr-store">${archTitle(l.architecture_type)}</div><div class="lr-url">${esc(l.url)}</div></div>
      <div class="lr-act"><button class="act-i" title="کپی لینک" onclick="copyLink('${esc(l.url)}')"><i data-lucide="copy"></i></button></div>
    </div>`).join('');
  openModal('archModal');
  if(window.lucide) lucide.createIcons();
}
function copyLink(url){ toast('لینک کپی شد','success'); }
function openUploadModal(id){ window.__uploadVerId=id; document.getElementById('upArch').value=''; document.getElementById('upFileBox').innerHTML=uploadDropzoneHTML(); openModal('uploadModal'); if(window.lucide) lucide.createIcons(); }
function uploadDropzoneHTML(fileName){
  return fileName ? `<div class="dropzone-file"><i data-lucide="file-check-2"></i><span class="grow">${esc(fileName)}</span></div>`
    : `<div class="dropzone" onclick="document.getElementById('upFileInput').click()"><div><i data-lucide="upload-cloud"></i><div>فایل نصبی را بکشید یا کلیک کنید</div></div></div>`;
}
function onUploadFilePick(input){ const f=input.files[0]; if(f){ document.getElementById('upFileBox').innerHTML=uploadDropzoneHTML(f.name); window.__uploadFileName=f.name; if(window.lucide) lucide.createIcons(); } }
function confirmUpload(){
  const arch=document.getElementById('upArch').value;
  if(!arch || !window.__uploadFileName){ toast('معماری و فایل را انتخاب کنید','error'); return; }
  const v=APP_VERSIONS.find(x=>x.id===window.__uploadVerId);
  if(!v.internalLinks) v.internalLinks=[];
  v.internalLinks.push({architecture_type:+arch, url:`https://dl.dotmelk.ir/${v.platform}/${window.__uploadFileName}`});
  closeModal('uploadModal'); window.__uploadFileName=null; renderVersionsTable();
  toast('فایل با موفقیت آپلود شد','success');
}

/* ============================================================
   3) GUIDES — search + list + add/edit + delete
   ============================================================ */
let guideSearch='';
function renderGuides(){
  const box=document.getElementById('guideList'); if(!box) return;
  const q=guideSearch.trim();
  const list = q ? GUIDES.filter(g=>g.title.includes(q)||g.description.includes(q)) : GUIDES;
  document.getElementById('guideCount').textContent = `${faNum(list.length)} راهنما`;
  if(!list.length){ box.innerHTML=emptyStateHTML('book-x','راهنمایی پیدا نشد','عبارت جستجو را تغییر دهید.'); if(window.lucide) lucide.createIcons(); return; }
  box.innerHTML = list.map(g=>`
    <div class="entity-row">
      <span class="er-ico"><i data-lucide="book-open"></i></span>
      <div class="er-body"><div class="er-title">${esc(g.title)}</div><div class="er-desc">${esc(g.description)}</div></div>
      <div class="er-meta">${g.fileLink?`<span class="badge success"><i data-lucide="paperclip"></i>فایل ضمیمه</span>`:`<span class="badge neutral">بدون فایل</span>`}</div>
      <div class="er-actions">
        <button class="act-i edit" title="ویرایش" onclick="openGuideModal('${g.id}')"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteGuide('${g.id}')"><i data-lucide="trash-2"></i></button>
      </div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}
function onGuideSearch(v){ guideSearch=v; renderGuides(); }
function openGuideModal(id){
  const g=id?GUIDES.find(x=>x.id===id):null;
  window.__guideEditId=id||null; window.__guideFileName=g?.fileLink||null;
  document.getElementById('guideModalTitle').textContent = g?'ویرایش راهنما':'راهنمای جدید';
  document.getElementById('guideTitleInput').value=g?.title||'';
  document.getElementById('guideDescInput').value=g?.description||'';
  document.getElementById('guideFileBox').innerHTML = guideDropzoneHTML(g?.fileLink);
  document.getElementById('guideFileHint').textContent = g ? 'در صورت نیاز فایل جدید بارگذاری کنید' : 'بارگذاری فایل برای راهنمای جدید الزامی است';
  openModal('guideModal');
  if(window.lucide) lucide.createIcons();
}
function guideDropzoneHTML(fileName){
  return fileName ? `<div class="dropzone-file"><i data-lucide="file-check-2"></i><span class="grow">${esc(fileName)}</span></div>`
    : `<div class="dropzone" onclick="document.getElementById('guideFileInput').click()"><div><i data-lucide="upload-cloud"></i><div>فایل راهنما را بکشید یا کلیک کنید</div></div></div>`;
}
function onGuideFilePick(input){ const f=input.files[0]; if(f){ window.__guideFileName=f.name; document.getElementById('guideFileBox').innerHTML=guideDropzoneHTML(f.name); if(window.lucide) lucide.createIcons(); } }
function saveGuide(){
  const title=document.getElementById('guideTitleInput').value.trim();
  const description=document.getElementById('guideDescInput').value.trim();
  if(!title){ toast('عنوان الزامی است','error'); return; }
  const id=window.__guideEditId;
  if(!id && !window.__guideFileName){ toast('برای راهنمای جدید، بارگذاری فایل الزامی است','error'); return; }
  if(id){ const g=GUIDES.find(x=>x.id===id); Object.assign(g,{title, description, fileLink:window.__guideFileName}); }
  else GUIDES.unshift({id:'g'+Date.now(), title, description, fileLink:window.__guideFileName});
  closeModal('guideModal'); renderGuides();
  toast('راهنما ذخیره شد','success');
}
function deleteGuide(id){
  const g=GUIDES.find(x=>x.id===id);
  confirmDialog({title:'حذف راهنما', message:`آیا از حذف «${g.title}» مطمئن هستید؟`,
    onConfirm:()=>{ GUIDES=GUIDES.filter(x=>x.id!==id); renderGuides(); toast('راهنما حذف شد','success'); }});
}

/* ============================================================
   4) FAQ — accordion + search + add/edit + delete
   ============================================================ */
let faqSearch='';
let faqOpenId=null;
function renderFaqs(){
  const box=document.getElementById('faqList'); if(!box) return;
  const q=faqSearch.trim();
  const list = q ? FAQS.filter(f=>f.question.includes(q)||f.answer.includes(q)) : FAQS;
  document.getElementById('faqCount').textContent = `${faNum(list.length)} سوال`;
  if(!list.length){ box.innerHTML=emptyStateHTML('message-circle-question','سوالی پیدا نشد','عبارت جستجو را تغییر دهید.'); if(window.lucide) lucide.createIcons(); return; }
  box.innerHTML = list.map(f=>`
    <div class="faq-item ${faqOpenId===f.id?'open':''}" id="faq-${f.id}">
      <div class="faq-q" onclick="toggleFaq('${f.id}')">
        <span class="fq-ico"><i data-lucide="help-circle"></i></span>
        <span class="fq-text">${esc(f.question)}</span>
        <div class="fq-actions">
          <button class="act-i edit" title="ویرایش" onclick="event.stopPropagation();openFaqModal('${f.id}')"><i data-lucide="pencil"></i></button>
          <button class="act-i del" title="حذف" onclick="event.stopPropagation();deleteFaq('${f.id}')"><i data-lucide="trash-2"></i></button>
        </div>
        <i data-lucide="chevron-down" class="fq-chev"></i>
      </div>
      <div class="faq-a"><div class="faq-a-in">${esc(f.answer)}</div></div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}
function onFaqSearch(v){ faqSearch=v; renderFaqs(); }
function toggleFaq(id){ faqOpenId = faqOpenId===id ? null : id; renderFaqs(); }
function openFaqModal(id){
  const f=id?FAQS.find(x=>x.id===id):null;
  window.__faqEditId=id||null;
  document.getElementById('faqModalTitle').textContent = f?'ویرایش سوال':'سوال جدید';
  document.getElementById('faqQInput').value=f?.question||'';
  document.getElementById('faqAInput').value=f?.answer||'';
  openModal('faqModal');
}
function saveFaq(){
  const question=document.getElementById('faqQInput').value.trim();
  const answer=document.getElementById('faqAInput').value.trim();
  if(!question||!answer){ toast('سوال و پاسخ الزامی است','error'); return; }
  const id=window.__faqEditId;
  if(id){ const f=FAQS.find(x=>x.id===id); Object.assign(f,{question,answer}); }
  else FAQS.unshift({id:'f'+Date.now(), question, answer});
  closeModal('faqModal'); renderFaqs();
  toast('سوال ذخیره شد','success');
}
function deleteFaq(id){
  const f=FAQS.find(x=>x.id===id);
  confirmDialog({title:'حذف سوال', message:`آیا از حذف «${f.question}» مطمئن هستید؟`,
    onConfirm:()=>{ FAQS=FAQS.filter(x=>x.id!==id); renderFaqs(); toast('سوال حذف شد','success'); }});
}

/* ============================================================
   5) CONTACT — form
   ============================================================ */
function initContactForm(){
  const f=CONTACT;
  document.getElementById('cWebsite').value=f.website;
  document.getElementById('cLng').value=f.lng;
  document.getElementById('cTel').value=f.tel;
  document.getElementById('cLat').value=f.lat;
  document.getElementById('cTelegram').value=f.telegram;
  document.getElementById('cInstagram').value=f.instagram;
  document.getElementById('cAddress').value=f.address;
  updateContactPin();
}
function updateContactPin(){
  const lat=document.getElementById('cLat').value, lng=document.getElementById('cLng').value;
  const c=document.getElementById('cCoords'); if(c) c.textContent = `${lat||'—'}, ${lng||'—'}`;
}
function resetContactForm(){ initContactForm(); }
function saveContactForm(){
  CONTACT = {
    website:document.getElementById('cWebsite').value.trim(),
    lng:document.getElementById('cLng').value.trim(),
    tel:document.getElementById('cTel').value.trim(),
    lat:document.getElementById('cLat').value.trim(),
    telegram:document.getElementById('cTelegram').value.trim(),
    instagram:document.getElementById('cInstagram').value.trim(),
    address:document.getElementById('cAddress').value.trim(),
  };
  toast('اطلاعات تماس ذخیره شد','success');
}

/* ---- shared empty-state markup ---- */
function emptyStateHTML(icon,title,desc){
  return `<div class="empty"><div class="e-ic"><i data-lucide="${icon}"></i></div><h4>${title}</h4><p>${desc}</p></div>`;
}

/* ---- auto-init per page (guarded so this file is safe to include everywhere) ---- */
document.addEventListener('DOMContentLoaded',()=>{
  if(document.getElementById('verBody')) renderVersionsTable();
  if(document.getElementById('guideList')) renderGuides();
  if(document.getElementById('faqList')) renderFaqs();
  if(document.getElementById('cWebsite')) initContactForm();
});
