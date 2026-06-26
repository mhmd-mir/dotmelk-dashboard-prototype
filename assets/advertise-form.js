/* ============================================================
   Advertise form (detail / add) — schema-driven tabbed form.
   Mirrors ModifyAdvertiseDialog: tabs = groups, fields by
   InputType, per-tab + overall completion %, status selector.
   Field names use the real Flutter tag names.
   ============================================================ */

/* ---- option sources (from constants.dart) ---- */
const OPT = {
  display:['فقط کاربران مردمی مشاهده نمایند','همه کاربران آژانس‌های املاک ببینند','برای همه نمایش داده شود','فقط برای همکاران خودم نمایش داده شود','فقط برای خودم نمایش داده شود'],
  document:['بدون سند','سند شخصی','اوقافی','تعاونی','دولتی','آستان قدس','شرکت سهامی خاص','شرکت سهامی عام','مشاع','اراضی ملی','وکالتی','قولنامه','تک برگ'],
  floor:['زیر همکف','همکف','طبقه اول','طبقه دوم','طبقه سوم','طبقه چهارم','طبقه پنجم','طبقه ششم','طبقه هفتم','طبقه هشتم','طبقه نهم','طبقه دهم','بالاتر از طبقه دهم'],
  floorType:['پارکت چوب','پارکت لمینت','سنگ','سرامیک','PVC','سیمان','موزاییک','اپوکسی','سایر'],
  province:['تهران','البرز','اصفهان','خراسان رضوی','فارس','مازندران','هرمزگان'],
  town:['تهران','شمیرانات','ری','کرج','رامسر','کیش'],
  city:['تهران','لواسان','شهریار','کرج','رامسر','کیش','ورامین'],
  area:['منطقه ۱','منطقه ۲','منطقه ۳','منطقه ۵','منطقه ۶','منطقه ۹','منطقه ۱۲','منطقه ۲۲'],
  sector:['سعادت‌آباد','الهیه','پونک','نیاوران','ولنجک','جردن','فرمانیه','گیشا'],
  cooling:['کولر آبی','کولر گازی','اسپلیت','چیلر','فن‌کویل','ندارد'],
  heating:['شوفاژ','پکیج','بخاری','از کف','چیلر','ندارد'],
};

/* ---- form schema (groups → fields) ---- */
const FORM_GROUPS = [
  { id:'g-main', title:'اطلاعات اصلی', icon:'info', fields:[
    {key:'title', label:'عنوان آگهی', type:'text', required:true, span:2},
    {key:'_dealinfo', label:'نوع معامله', type:'info'},
    {key:'description', label:'توضیحات آگهی', type:'textarea', span:2},
  ]},
  { id:'g-loc', title:'موقعیت مکانی', icon:'map-pin', fields:[
    {key:'province', label:'استان', type:'select', options:OPT.province, required:true},
    {key:'town', label:'شهرستان', type:'select', options:OPT.town},
    {key:'city', label:'شهر', type:'select', options:OPT.city, required:true},
    {key:'area', label:'منطقه', type:'select', options:OPT.area},
    {key:'sector', label:'محله', type:'select', options:OPT.sector},
    {key:'full_adress', label:'آدرس کامل', type:'text', span:2},
    {key:'location', label:'موقعیت روی نقشه', type:'location', span:2},
  ]},
  { id:'g-specs', title:'مشخصات ملک', icon:'ruler', fields:[
    {key:'area_land', label:'متراژ زمین', type:'int', suffix:'متر'},
    {key:'area_building', label:'متراژ زیربنا', type:'int', suffix:'متر'},
    {key:'number_rooms', label:'تعداد اتاق', type:'int'},
    {key:'parking_capacity', label:'تعداد پارکینگ', type:'int'},
    {key:'warehouse', label:'تعداد انباری', type:'int'},
    {key:'build_year', label:'سال ساخت', type:'int'},
    {key:'floor_id', label:'طبقه', type:'select', options:OPT.floor},
    {key:'total_floors', label:'تعداد کل طبقات', type:'int'},
    {key:'type_evidence_id', label:'نوع سند', type:'select', options:OPT.document},
    {key:'floor_type', label:'جنس کف‌پوش', type:'select', options:OPT.floorType},
  ]},
  { id:'g-price', title:'قیمت و مالی', icon:'banknote', fields:[
    {key:'aotal_price', label:'قیمت کل', type:'price', suffix:'تومان'},
    {key:'price_per_meter', label:'قیمت هر متر', type:'price', suffix:'تومان'},
    {key:'mortgage', label:'مبلغ رهن', type:'price', suffix:'تومان'},
    {key:'rent', label:'مبلغ اجاره', type:'price', suffix:'تومان'},
    {key:'rent_daily_normal', label:'اجاره روزانه', type:'price', suffix:'تومان'},
    {key:'fund', label:'مبلغ مشارکت', type:'price', suffix:'تومان'},
    {key:'is_convertible', label:'قابل تبدیل رهن و اجاره', type:'check'},
    {key:'is_negotiable', label:'قیمت توافقی', type:'check'},
  ]},
  { id:'g-features', title:'امکانات', icon:'sparkles', fields:[
    {key:'elevator', label:'آسانسور', type:'check'},
    {key:'has_balcony', label:'بالکن', type:'check'},
    {key:'has_storage', label:'انباری', type:'check'},
    {key:'has_parking', label:'پارکینگ', type:'check'},
    {key:'has_pool', label:'استخر', type:'check'},
    {key:'is_renovated', label:'بازسازی‌شده', type:'check'},
    {key:'cooling', label:'سرمایش', type:'select', options:OPT.cooling},
    {key:'heating', label:'گرمایش', type:'select', options:OPT.heating},
  ]},
  { id:'g-media', title:'تصاویر و رسانه', icon:'image', fields:[
    {key:'images_cover', label:'تصویر اصلی (کاور)', type:'cover', span:2},
    {key:'images', label:'تصاویر آگهی', type:'gallery', span:2},
    {key:'video_link', label:'لینک ویدیو', type:'text', placeholder:'https://…'},
    {key:'virtual_tour', label:'فایل تور مجازی', type:'file'},
  ]},
  { id:'g-display', title:'تنظیمات نمایش', icon:'eye', fields:[
    {key:'display_status_Ad', label:'وضعیت نمایش آگهی', type:'select', options:OPT.display, span:2},
    {key:'is_immediate', label:'فوری', type:'check'},
    {key:'is_vip', label:'آگهی ویژه (VIP)', type:'check'},
  ]},
];

const AD_STATUS_OPTIONS = ['در انتظار انتشار','نیاز به ویرایش','رد شده','بایگانی','حذف شده','منتشر شده عمومی','منتشر شده مردمی','منتشر شده املاک','منقضی شده'];

const FA = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
const fa = n=>String(n).replace(/\d/g,d=>FA[d]);
const faP = n=>(n==null||n==='')?'':fa(Number(n).toLocaleString('en-US'));

let formValues = {};  /* key -> value */

function renderForm(){
  const ctx = window.FORM_CONTEXT||{};
  formValues = Object.assign({}, window.FORM_DATA||{});

  /* header */
  const header = document.getElementById('formHeader');
  const isEdit = window.FORM_MODE==='edit';
  header.innerHTML = `
    <div class="fh-thumb"><i data-lucide="building-2"></i></div>
    <div class="fh-main">
      <div class="fh-title">${isEdit ? (ctx.title||'ویرایش آگهی') : 'ثبت آگهی جدید'}</div>
      <div class="fh-meta">
        ${ctx.code?`<span class="mono">${ctx.code}</span><span style="color:var(--border-strong)">·</span>`:''}
        <span class="badge primary">${ctx.type||'فروش'}</span>
        <span class="badge teal">${ctx.use||'مسکونی'}</span>
        <span class="badge orange">${ctx.pt||'آپارتمان'}</span>
      </div>
    </div>
    <div class="fh-status">
      <label>وضعیت آگهی</label>
      <select id="adStatus" class="ctrl">${AD_STATUS_OPTIONS.map(s=>`<option ${ctx.status===s?'selected':''}>${s}</option>`).join('')}</select>
    </div>
    <a class="btn btn-ghost" href="advertises.html"><i data-lucide="arrow-right"></i>بازگشت</a>`;

  /* tabs */
  const tabs = document.getElementById('formTabs');
  tabs.innerHTML = FORM_GROUPS.map((g,i)=>`
    <button class="form-tab ${i===0?'active':''}" data-tab="${g.id}" onclick="switchTab('${g.id}')">
      <i data-lucide="${g.icon}"></i><span>${g.title}</span><span class="tab-pct" data-pct="${g.id}">۰٪</span>
    </button>`).join('');

  /* panels */
  const panels = document.getElementById('formPanels');
  panels.innerHTML = FORM_GROUPS.map((g,i)=>`
    <div class="form-panel ${i===0?'active':''}" id="${g.id}">
      <div class="form-section-title"><i data-lucide="${g.icon}"></i>${g.title}</div>
      <div class="grid-2">${g.fields.map(f=>renderField(g,f)).join('')}</div>
    </div>`).join('');

  if(window.lucide) lucide.createIcons();
  recalc();
}

function renderField(g,f){
  const span = f.span===2 ? 'grid-column:1/-1;' : '';
  const v = formValues[f.key];
  const req = f.required?'<span class="req">*</span>':'';
  let ctrl='';
  switch(f.type){
    case 'info':{
      const ctx=window.FORM_CONTEXT||{};
      ctrl=`<div class="ctrl" style="display:flex;align-items:center;gap:8px;background:var(--surface-2);color:var(--text-2)">
        <span class="badge primary">${ctx.type||'—'}</span><span class="badge teal">${ctx.use||'—'}</span><span class="badge orange">${ctx.pt||'—'}</span></div>`;
      break;
    }
    case 'text':
      ctrl=`<input data-fkey="${f.key}" oninput="onFieldChange()" value="${v||''}" placeholder="${f.placeholder||''}"/>`; break;
    case 'textarea':
      ctrl=`<textarea data-fkey="${f.key}" rows="4" oninput="onFieldChange()" placeholder="توضیحات کامل ملک…">${v||''}</textarea>`; break;
    case 'int':
      ctrl=`<div class="input-suffix"><input type="number" data-fkey="${f.key}" oninput="onFieldChange()" value="${v||''}" placeholder="${f.label}"/>${f.suffix?`<span class="sfx">${f.suffix}</span>`:''}</div>`; break;
    case 'price':
      ctrl=`<div class="input-suffix"><input type="number" data-fkey="${f.key}" oninput="onFieldChange()" value="${v||''}" placeholder="0"/><span class="sfx">${f.suffix||'تومان'}</span></div>`; break;
    case 'select':
      ctrl=`<select data-fkey="${f.key}" onchange="onFieldChange()"><option value="">انتخاب کنید…</option>${f.options.map(o=>`<option ${v===o?'selected':''}>${o}</option>`).join('')}</select>`; break;
    case 'check':
      return `<label class="chk-row ${v?'on':''}" data-fkey="${f.key}" onclick="toggleCheck(this)" style="${span}">
        <input type="checkbox" class="ck" ${v?'checked':''} style="pointer-events:none">${f.label}</label>`;
    case 'location':
      ctrl=`<div class="map-mini"><div class="pin"><i data-lucide="map-pin"></i></div><div class="coords mono">${v?v:'35.7960, 51.4231'}</div></div>`;
      return `<div class="field" style="${span}"><label>${f.label}</label>${ctrl}<div class="hint">برای تعیین موقعیت روی نقشه کلیک کنید</div></div>`;
    case 'cover':
      ctrl = v ? `<div class="img-grid"><div class="img-tile"><div class="ph"><i data-lucide="image"></i></div><div class="rm" onclick="event.preventDefault()"><i data-lucide="x"></i></div></div></div>`
        : `<div class="dropzone"><div><i data-lucide="image-plus"></i><div>تصویر اصلی را اینجا رها کنید یا کلیک کنید</div></div></div>`;
      return `<div class="field" style="${span}"><label>${f.label}</label>${ctrl}</div>`;
    case 'gallery':
      ctrl=`<div class="img-grid">
        ${(v||0)?Array.from({length:v}).map(()=>`<div class="img-tile"><div class="ph"><i data-lucide="image"></i></div><div class="rm"><i data-lucide="x"></i></div></div>`).join(''):''}
        <div class="img-tile add"><i data-lucide="plus"></i></div></div>`;
      return `<div class="field" style="${span}"><label>${f.label}</label>${ctrl}</div>`;
    case 'file':
      ctrl=`<div class="dropzone" style="min-height:90px"><div><i data-lucide="upload"></i><div>${v||'فایل تور مجازی (zip) را بارگذاری کنید'}</div></div></div>`;
      return `<div class="field" style="${span}"><label>${f.label}</label>${ctrl}</div>`;
  }
  return `<div class="field" style="${span}"><label>${f.label}${req}</label>${ctrl}</div>`;
}

function switchTab(id){
  document.querySelectorAll('.form-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===id));
  document.querySelectorAll('.form-panel').forEach(p=>p.classList.toggle('active',p.id===id));
}
function toggleCheck(el){
  const on=!el.classList.contains('on'); el.classList.toggle('on',on);
  el.querySelector('input').checked=on; formValues[el.dataset.fkey]=on; recalc();
}
function onFieldChange(){
  document.querySelectorAll('[data-fkey]').forEach(el=>{
    if(el.tagName==='INPUT'&&el.type==='checkbox') return;
    if(el.dataset.fkey) formValues[el.dataset.fkey]=el.value;
  });
  recalc();
}

/* completion: per-group fill % then overall = average (matches Flutter) */
function recalc(){
  let sum=0, groups=0;
  FORM_GROUPS.forEach(g=>{
    const countable=g.fields.filter(f=>f.type!=='info');
    let filled=0;
    countable.forEach(f=>{
      const v=formValues[f.key];
      if(f.type==='check'){ if(v) filled++; }
      else if(f.type==='gallery'||f.type==='cover'||f.type==='file'||f.type==='location'){ if(v) filled++; }
      else if(v!=null && String(v).trim()!=='') filled++;
    });
    const pct = countable.length? Math.round(filled/countable.length*100):0;
    const badge=document.querySelector(`.tab-pct[data-pct="${g.id}"]`);
    if(badge){ badge.textContent=fa(pct)+'٪'; badge.classList.toggle('full',pct===100); }
    sum+=pct; groups++;
  });
  const overall=groups?Math.round(sum/groups):0;
  const fill=document.getElementById('cbFill'), pctEl=document.getElementById('cbPct');
  if(fill) fill.style.width=overall+'%';
  if(pctEl) pctEl.textContent=fa(overall)+'٪';
}

function saveForm(){
  toast(window.FORM_MODE==='edit'?'تغییرات آگهی ذخیره شد':'آگهی جدید ثبت شد','success');
  setTimeout(()=>window.location.href='advertises.html',900);
}

document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('formTabs')) renderForm(); });
