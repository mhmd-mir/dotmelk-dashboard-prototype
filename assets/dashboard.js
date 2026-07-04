/* ============================================================
   Dotmelk Dashboard (CMS) — shared shell + utilities
   Injects the sidebar + topbar (sidebar map mirrors the Flutter
   source `lib/ui/view/home.dart`) and exposes UI helpers.
   ============================================================ */

/* ---- Sidebar map (exact captions & structure from Flutter home.dart) ---- */
const SIDEBAR_MENU = [
  { index:'1', caption:'محتوای عمومی', icon:'clipboard-list', children:[
    { index:'1-1', caption:'اشتراک گذاری اپ داتملک', href:'application.html' },
    { index:'1-2', caption:'توضیحات عمومی آگهی‌ها', href:'ads-desc.html' },
    { index:'1-3', caption:'راهنمای استفاده از سامانه', href:'guides.html' },
    { index:'1-4', caption:'قوانین و مقررات', href:'rules.html' },
    { index:'1-5', caption:'سوالات متداول', href:'faqs.html' },
    { index:'1-6', caption:'درباره ما', href:'about.html' },
    { index:'1-7', caption:'ارتباط با ما', href:'contact.html' },
  ]},
  { index:'2', caption:'مدیریت کاربران', icon:'users', children:[
    { index:'2-1', caption:'گروه‌ها', href:'groups.html' },
    { index:'2-2', caption:'نقش‌ها', href:'roles.html' },
    { index:'2-3', caption:'اشخاص', href:'persons.html' },
    { index:'2-4', caption:'کاربران', href:'users.html' },
    { index:'2-5', caption:'کاربران سیستم', href:'system-users.html' },
  ]},
  { index:'3', caption:'تنظیمات پایه', icon:'sliders-horizontal', children:[
    { index:'3-1',  caption:'شاخص‌ها (فیلدها)',          href:'attributes.html' },
    { index:'3-2',  caption:'گروه‌بندی فیلدها',           href:'attribute-groups.html' },
    { index:'3-3',  caption:'محدوده‌ها',                  href:'regions.html' },
    { index:'3-4',  caption:'گروه‌های صنفی',              href:'guilds.html' },
    { index:'3-5',  caption:'سایر تنظیمات',               href:'base-settings.html' },
    { index:'3-6',  caption:'مبلغ اشتراک',                href:'subscription-price.html' },
    { index:'3-7',  caption:'دسته نقشه',                  href:'map-categories.html' },
    { index:'3-8',  caption:'نوع آگهی',                   href:'ad-types.html' },
    { index:'3-9',  caption:'نوع کاربری',                 href:'user-types.html' },
    { index:'3-10', caption:'نوع ملک',                    href:'property-types.html' },
    { index:'3-11', caption:'گروه‌بندی آگهی‌ها',          href:'ad-groups.html' },
    { index:'3-12', caption:'گروه‌بندی درخواست‌ها',       href:'request-groups.html' },
  ]},
  { index:'4', caption:'مدیریت مشاغل', icon:'store', children:[
    { index:'4-1', caption:'همه مشاغل' },
  ]},
  { index:'5', caption:'مدیریت آژانس‌های املاک', icon:'building-2', children:[
    { index:'5-1', caption:'همه آژانس‌ها' },
  ]},
  { index:'6', caption:'مدیریت آگهی‌ها', icon:'megaphone', children:[
    { index:'6-1', caption:'همه آگهی‌ها', href:'advertises.html', badge:'۱٬۲۴۸' },
  ]},
  { index:'7', caption:'مدیریت نقشه‌ها', icon:'map', children:[
    { index:'7-1', caption:'مدیریت نقشه‌ها' },
    { index:'7-2', caption:'مدیریت پوشه‌بندی‌ها' },
  ]},
  { index:'9', caption:'تخفیفات و اطلاع‌رسانی', icon:'badge-percent', children:[
    { index:'9-1', caption:'تخفیفات' },
    { index:'9-2', caption:'اسلایدرها' },
    { index:'9-3', caption:'نوتیفیکیشن' },
    { index:'9-4', caption:'پیامک' },
  ]},
  { index:'10', caption:'نظارت و بازرسی', icon:'shield-check', children:[
    { index:'10-1', caption:'نظرات و پیشنهادات' },
    { index:'10-2', caption:'تیکت‌ها و پشتیبانی' },
    { index:'10-3', caption:'کیف پول' },
    { index:'10-4', caption:'چت' },
    { index:'10-5', caption:'یادداشت‌ها' },
    { index:'10-6', caption:'یادآوری‌ها' },
    { index:'10-7', caption:'مدیریت فرم‌های درخواست' },
    { index:'10-8', caption:'مدیریت قراردادها' },
    { index:'10-9', caption:'مدیریت قرارها' },
    { index:'10-10', caption:'گزارشات تخلف' },
  ]},
  { index:'11', caption:'مدیریت درخواست‌ها', icon:'clipboard-check', children:[
    { index:'11-1', caption:'همه درخواست‌ها' },
  ]},
  { index:'12', caption:'مدیریت لایه‌های GIS', icon:'layers', children:[
    { index:'12-1', caption:'مدیریت دسته‌بندی لایه‌های GIS' },
    { index:'12-2', caption:'فیلدهای لایه‌های GIS' },
    { index:'12-3', caption:'تعیین ارتباط فیلدها با لایه‌های GIS' },
    { index:'12-4', caption:'آپلود فایل‌های GIS' },
  ]},
];

/* ---- Persian digits ---- */
const FA_DIGITS = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
function faNum(n){ return String(n).replace(/\d/g, d=>FA_DIGITS[d]); }
function faPrice(n){ if(n==null||n==='')return ''; return faNum(Number(n).toLocaleString('en-US')); }
function esc(s){ return (s==null?'':String(s)).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ---- Nav HTML builders (shared by desktop sidebar + mobile drawer) ---- */
function buildDesktopNavHTML(activeFull){
  const activeParent = activeFull ? activeFull.split('-')[0] : '';
  let nav = '';
  SIDEBAR_MENU.forEach(m=>{
    const isActiveGroup = m.index===activeParent;
    let kids = '';
    m.children.forEach(c=>{
      const act = c.index===activeFull;
      const href = c.href || '#';
      const badge = c.badge ? `<span class="cbadge">${c.badge}</span>` : '';
      kids += `<a class="nav-child ${act?'active':''}" href="${href}" ${c.href?'':'data-soon="1"'}>
        <span class="nav-child-label">${c.caption}</span>${badge}</a>`;
    });
    nav += `<div class="nav-group ${isActiveGroup?'open active-group':''}" data-index="${m.index}">
      <button class="nav-parent" onclick="toggleNavGroup(this)">
        <i class="ico" data-lucide="${m.icon}"></i>
        <span class="label">${m.caption}</span>
        <i class="chev" data-lucide="chevron-down"></i>
      </button>
      <div class="nav-children">${kids}</div>
    </div>`;
  });
  return nav;
}
function buildMobileNavHTML(activeFull){
  const activeParent = activeFull ? activeFull.split('-')[0] : '';
  return SIDEBAR_MENU.map(m=>{
    const isActiveGroup = m.index===activeParent;
    const kids = m.children.map(c=>{
      const act = c.index===activeFull;
      const href = c.href || '#';
      const badge = c.badge ? `<span class="cbadge">${c.badge}</span>` : '';
      return `<a class="m-nav-child ${act?'active':''}" href="${href}" ${c.href?'':'data-soon="1"'}>${c.caption}${badge}</a>`;
    }).join('');
    return `<div class="m-nav-group ${isActiveGroup?'open active-group':''}">
      <button class="m-nav-parent" onclick="this.closest('.m-nav-group').classList.toggle('open')">
        <i class="ico" data-lucide="${m.icon}"></i><span class="label">${m.caption}</span><i class="chev" data-lucide="chevron-down"></i></button>
      <div class="m-nav-children">${kids}</div></div>`;
  }).join('');
}
function buildMobileDrawer(){
  const el = document.getElementById('mDrawerNav');
  if(!el) return;
  const page = window.DASHBOARD_PAGE || {active:''};
  el.innerHTML = buildMobileNavHTML(page.active);
  if(window.lucide) lucide.createIcons();
}

/* ---- Build the shell ---- */
function buildShell(){
  const page = window.DASHBOARD_PAGE || {active:'', breadcrumb:[]};
  const sidebar = document.getElementById('sidebar');
  const topbar = document.getElementById('topbar');

  /* sidebar */
  const nav = buildDesktopNavHTML(page.active);
  sidebar.innerHTML = `
    <div class="sidebar-brand">
      <div class="logo-mark"><i data-lucide="layout-grid"></i></div>
      <div class="brand-text">
        <div class="brand-title">داتملک</div>
        <div class="brand-sub">پنل مدیریت</div>
      </div>
    </div>
    <nav class="sidebar-scroll">${nav}</nav>`;

  /* topbar */
  let crumbs = '<a href="advertises.html" style="color:inherit">پنل مدیریت</a>';
  (page.breadcrumb||[]).forEach((b,i,arr)=>{
    crumbs += `<i data-lucide="chevron-left" class="sep" style="width:15px;height:15px"></i>`;
    crumbs += i===arr.length-1 ? `<span class="cur">${b}</span>` : `<span>${b}</span>`;
  });
  topbar.innerHTML = `
    <button class="icon-btn" onclick="toggleSidebar()" title="جمع‌کردن منو"><i data-lucide="panel-right-close"></i></button>
    <div class="breadcrumb">${crumbs}</div>
    <div class="spacer"></div>
    <div class="topbar-search">
      <i data-lucide="search" class="si"></i>
      <input placeholder="جستجوی سراسری…"/>
    </div>
    <button class="icon-btn" title="اعلان‌ها" data-toast="اعلان جدیدی ندارید"><i data-lucide="bell"></i></button>
    <button class="icon-btn" title="راهنما" data-toast="راهنمای پنل به‌زودی"><i data-lucide="circle-help"></i></button>
    <div class="user-chip" data-toast="پروفایل مدیر">
      <div class="avatar">م.ر</div>
      <div class="um">
        <div class="un">مهراد رستمی</div>
        <div class="ur">مدیر سامانه</div>
      </div>
      <i data-lucide="chevron-down" style="width:16px;height:16px;color:var(--subtle)"></i>
    </div>
    <button class="icon-btn" title="خروج" data-toast="خروج از حساب"><i data-lucide="log-out"></i></button>`;

  if(window.lucide) lucide.createIcons();
}

function toggleNavGroup(btn){
  const g = btn.closest('.nav-group');
  g.classList.toggle('open');
}
function toggleSidebar(){
  document.getElementById('app').classList.toggle('collapsed');
}

/* ---- Toast ---- */
function toast(msg, type='info'){
  let wrap = document.querySelector('.toast-wrap');
  if(!wrap){ wrap=document.createElement('div'); wrap.className='toast-wrap'; document.body.appendChild(wrap); }
  const icons={info:'info',success:'check-circle',error:'alert-circle'};
  const el=document.createElement('div');
  el.className='toast '+type;
  el.innerHTML=`<i data-lucide="${icons[type]||'info'}"></i><span>${msg}</span>`;
  wrap.appendChild(el);
  if(window.lucide) lucide.createIcons();
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(-20px)'; setTimeout(()=>el.remove(),250); }, 2600);
}

/* ---- Modal ---- */
function openModal(id){ const m=document.getElementById(id); if(m){ m.classList.add('open'); document.body.style.overflow='hidden'; } }
function closeModal(el){
  const m = typeof el==='string' ? document.getElementById(el) : el.closest('.modal-overlay');
  if(m){ m.classList.remove('open'); document.body.style.overflow=''; }
}

/* ---- Confirm dialog (shared everywhere: delete, destructive actions) ---- */
function confirmDialog({title, message, danger=true, confirmLabel='حذف', onConfirm}){
  let m = document.getElementById('confirmModal');
  if(!m){
    m = document.createElement('div'); m.className='modal-overlay'; m.id='confirmModal';
    m.innerHTML = `<div class="modal" style="max-width:420px">
      <div class="modal-body" style="text-align:center;padding:30px 24px 6px">
        <div class="mh-ico" id="cfIcon" style="width:56px;height:56px;margin:0 auto 14px;border-radius:18px"></div>
        <h3 id="cfTitle" style="font-size:16px;font-weight:800;margin:0 0 8px"></h3>
        <p id="cfMsg" style="font-size:13px;color:var(--muted);margin:0;line-height:1.8"></p>
      </div>
      <div class="modal-foot" style="justify-content:center">
        <button class="btn btn-outline" style="flex:1" onclick="closeModal('confirmModal')">انصراف</button>
        <button class="btn" id="cfConfirmBtn" style="flex:1"></button>
      </div></div>`;
    document.body.appendChild(m);
  }
  document.getElementById('cfTitle').textContent = title;
  document.getElementById('cfMsg').textContent = message;
  const icon = document.getElementById('cfIcon');
  icon.style.background = danger ? 'var(--danger-soft)' : 'var(--primary-soft)';
  icon.style.color = danger ? 'var(--danger)' : 'var(--primary)';
  icon.innerHTML = `<i data-lucide="${danger?'trash-2':'check'}"></i>`;
  const btn = document.getElementById('cfConfirmBtn');
  btn.className = 'btn ' + (danger?'btn-danger':'btn-primary');
  btn.textContent = confirmLabel;
  btn.onclick = ()=>{ closeModal('confirmModal'); onConfirm && onConfirm(); };
  openModal('confirmModal');
  if(window.lucide) lucide.createIcons();
}

/* ---- Global delegated handlers ---- */
document.addEventListener('click', e=>{
  const t = e.target.closest('[data-toast]');
  if(t){ toast(t.getAttribute('data-toast')); }
  const soon = e.target.closest('[data-soon]');
  if(soon){ e.preventDefault(); toast('این بخش در گام بعدی تکمیل می‌شود'); }
  const ov = e.target.closest('.modal-overlay');
  if(ov && e.target===ov){ closeModal(ov); }
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ document.querySelectorAll('.modal-overlay.open').forEach(m=>closeModal(m)); }
});

/* ============================================================
   SearchSelect — shared server-driven picker (mirrors VzSearchPage)
   Click trigger → modal with search input → results list →
   select (single = click, multi = checkbox + chips + submit) →
   value sits back on the trigger field.
   ============================================================ */
const SS_DATASETS = {
  agency: { title:'انتخاب آژانس املاک', icon:'building-2', avClass:'', key:'name', initials:n=>n.replace('آژانس ','').slice(0,2),
    sub:i=>`${i.street} · مدیر: ${i.manager} · ${i.mobile}`,
    data:[
      {id:'a1',name:'آژانس آسمان',street:'سعادت‌آباد، بلوار دریا',manager:'آرمان رضایی',mobile:'۰۹۱۲۳۴۵۶۷۸۹'},
      {id:'a2',name:'آژانس مهر',street:'پونک، بلوار همیلا',manager:'سحر کریمی',mobile:'۰۹۱۲۱۱۱۲۲۳۳'},
      {id:'a3',name:'آژانس الیت',street:'الهیه، خیابان فرشته',manager:'نگار موسوی',mobile:'۰۹۱۲۹۸۷۶۵۴۳'},
      {id:'a4',name:'آژانس پارسیان',street:'نیاوران، میدان نیاوران',manager:'کامران شریفی',mobile:'۰۹۱۲۴۴۵۵۶۶۷'},
      {id:'a5',name:'آژانس کاخ',street:'فرمانیه، اندرزگو',manager:'لیلا عباسی',mobile:'۰۹۱۲۷۷۸۸۹۹۰'},
      {id:'a6',name:'آژانس مرکزی شهر',street:'ولیعصر، بالاتر از پارک‌وی',manager:'بهرام نادری',mobile:'۰۹۱۲۳۳۳۴۴۵۵'},
      {id:'a7',name:'آژانس خانه سبز',street:'سعادت‌آباد، میدان کاج',manager:'مینا اکبری',mobile:'۰۹۱۲۶۶۶۷۷۸۸'},
      {id:'a8',name:'آژانس لوکس',street:'زعفرانیه، مقدس اردبیلی',manager:'سعید مرادی',mobile:'۰۹۱۲۲۲۲۳۳۴۴'},
      {id:'a9',name:'آژانس البرز',street:'کرج، گوهردشت',manager:'حسن یوسفی',mobile:'۰۹۱۲۸۸۸۹۹۰۰'},
      {id:'a10',name:'آژانس دریا',street:'کیش، میدان امیرکبیر',manager:'رضا کاظمی',mobile:'۰۹۱۲۵۵۵۶۶۷۷'},
      {id:'a11',name:'آژانس شمال',street:'رامسر، بلوار معلم',manager:'فرید رستمی',mobile:'۰۹۱۲۱۲۳۴۵۶۷'},
      {id:'a12',name:'آژانس آرامش',street:'لواسان، بلوار امام',manager:'الهام نوری',mobile:'۰۹۱۲۹۹۸۸۷۷۶'},
    ]},
  person: { title:'انتخاب آگهی‌دهنده (شخص)', icon:'user-round', avClass:'person', key:'full_name', initials:n=>n.slice(0,2),
    sub:i=>`${i.mobile} · ${i.role}`,
    data:[
      {id:'p1',full_name:'آرمان رضایی',mobile:'۰۹۱۲۳۴۵۶۷۸۹',role:'مشاور املاک'},
      {id:'p2',full_name:'سحر کریمی',mobile:'۰۹۱۲۱۱۱۲۲۳۳',role:'کاربر مردمی'},
      {id:'p3',full_name:'نگار موسوی',mobile:'۰۹۱۲۹۸۷۶۵۴۳',role:'مدیر آژانس'},
      {id:'p4',full_name:'حسین نوری',mobile:'۰۹۱۲۴۴۴۵۵۶۶',role:'مشاور املاک'},
      {id:'p5',full_name:'مریم احمدی',mobile:'۰۹۱۲۷۷۷۸۸۹۹',role:'کاربر مردمی'},
      {id:'p6',full_name:'کامران شریفی',mobile:'۰۹۱۲۴۴۵۵۶۶۷',role:'مشاور املاک'},
      {id:'p7',full_name:'لیلا عباسی',mobile:'۰۹۱۲۷۷۸۸۹۹۰',role:'مدیر آژانس'},
      {id:'p8',full_name:'بهرام نادری',mobile:'۰۹۱۲۳۳۳۴۴۵۵',role:'مشاور املاک'},
      {id:'p9',full_name:'مینا اکبری',mobile:'۰۹۱۲۶۶۶۷۷۸۸',role:'کاربر مردمی'},
      {id:'p10',full_name:'سعید مرادی',mobile:'۰۹۱۲۲۲۲۳۳۴۴',role:'مشاور املاک'},
      {id:'p11',full_name:'حسن یوسفی',mobile:'۰۹۱۲۸۸۸۹۹۰۰',role:'کاربر مردمی'},
      {id:'p12',full_name:'رضا کاظمی',mobile:'۰۹۱۲۵۵۵۶۶۷۷',role:'مشاور املاک'},
      {id:'p13',full_name:'فرید رستمی',mobile:'۰۹۱۲۱۲۳۴۵۶۷',role:'کاربر مردمی'},
      {id:'p14',full_name:'الهام نوری',mobile:'۰۹۱۲۹۹۸۸۷۷۶',role:'مدیر آژانس'},
      {id:'p15',full_name:'مالک شخصی',mobile:'۰۹۱۲۰۰۰۱۱۲۲',role:'کاربر مردمی'},
    ]},
};

const SearchSelect = {
  trigger:null, cfg:null, multi:false, working:[], searchTimer:null,
  init(){
    if(document.getElementById('ssModal')) return;
    const m=document.createElement('div');
    m.className='modal-overlay'; m.id='ssModal';
    m.innerHTML=`<div class="modal m-md"><div class="modal-head">
        <div class="mh-ico"><i data-lucide="search"></i></div>
        <h3 id="ssTitle">انتخاب</h3>
        <button class="modal-close" onclick="closeModal('ssModal')"><i data-lucide="x"></i></button></div>
      <div class="modal-body">
        <div class="ss-search"><i data-lucide="search" class="si"></i><input id="ssSearch" placeholder="برای جستجو تایپ کنید…"/></div>
        <div class="ss-bar" id="ssBar"></div>
        <div class="ss-results" id="ssResults"></div>
        <div class="ss-selected" id="ssSelected"></div>
      </div>
      <div class="modal-foot" id="ssFoot"></div></div>`;
    document.body.appendChild(m);
    document.getElementById('ssSearch').addEventListener('input',e=>{
      clearTimeout(this.searchTimer);
      document.getElementById('ssResults').innerHTML='<div class="ss-skel"></div><div class="ss-skel"></div><div class="ss-skel"></div>';
      this.searchTimer=setTimeout(()=>this.renderResults(e.target.value),260); /* simulate server search */
    });
  },
  open(trigger){
    this.trigger=trigger;
    const type=trigger.dataset.ssType; this.cfg=SS_DATASETS[type];
    this.multi=trigger.dataset.ssMulti==='1';
    this.working=(trigger.__selected||[]).slice();
    document.getElementById('ssTitle').textContent=this.cfg.title;
    document.getElementById('ssSearch').value='';
    openModal('ssModal');
    this.renderBar(); this.renderResults(''); this.renderSelected(); this.renderFoot();
    setTimeout(()=>document.getElementById('ssSearch').focus(),60);
  },
  renderResults(q){
    q=(q||'').trim();
    let rows=this.cfg.data;
    if(q) rows=rows.filter(i=>String(i[this.cfg.key]).includes(q)|| (this.cfg.sub(i)||'').includes(q));
    const box=document.getElementById('ssResults');
    if(!rows.length){ box.innerHTML=`<div class="ss-state"><i data-lucide="search-x"></i><span>موردی یافت نشد</span></div>`; lucide.createIcons(); return; }
    box.innerHTML=rows.map(i=>{
      const sel=this.working.some(x=>x.id===i.id);
      const right=this.multi?`<input type="checkbox" class="ck" ${sel?'checked':''} onclick="event.stopPropagation();SearchSelect.toggle('${i.id}')">`:`<span class="pick"><i data-lucide="check-circle"></i></span>`;
      return `<div class="ss-row ${sel?'sel':''}" onclick="SearchSelect.rowClick('${i.id}')">
        <div class="ss-av ${this.cfg.avClass}">${this.cfg.icon&&!this.cfg.initials?`<i data-lucide="${this.cfg.icon}"></i>`:this.cfg.initials(i[this.cfg.key])}</div>
        <div class="ss-info"><div class="t">${i[this.cfg.key]}</div><div class="s">${this.cfg.sub(i)}</div></div>
        ${right}</div>`;
    }).join('');
    lucide.createIcons();
  },
  renderBar(){
    const bar=document.getElementById('ssBar');
    if(this.multi){
      const all=this.cfg.data.length;
      bar.innerHTML=`<label class="ss-selall"><input type="checkbox" class="ck" ${this.working.length===all?'checked':''} onclick="SearchSelect.selectAll(this.checked)">انتخاب همه موارد</label>
        <span class="ss-count">${faNum(this.working.length)} مورد از ${faNum(all)}</span>`;
    } else bar.innerHTML='';
  },
  renderSelected(){
    const box=document.getElementById('ssSelected');
    if(!this.multi||!this.working.length){ box.innerHTML=''; return; }
    box.innerHTML=this.working.map(i=>`<span class="token"><span>${i[this.cfg.key]}</span><span class="x" onclick="SearchSelect.toggle('${i.id}')"><i data-lucide="x"></i></span></span>`).join('');
    lucide.createIcons();
  },
  renderFoot(){
    const f=document.getElementById('ssFoot');
    if(this.multi){ f.innerHTML=`<div class="grow"></div><button class="btn btn-ghost" onclick="closeModal('ssModal')">انصراف</button><button class="btn btn-primary" onclick="SearchSelect.confirm()"><i data-lucide="check"></i>ثبت (<span>${faNum(this.working.length)}</span>)</button>`; lucide.createIcons(); }
    else f.innerHTML='';
  },
  rowClick(id){
    const item=this.cfg.data.find(x=>x.id===id);
    if(this.multi){ this.toggle(id); }
    else { this.write([item]); closeModal('ssModal'); }
  },
  toggle(id){
    const item=this.cfg.data.find(x=>x.id===id);
    const idx=this.working.findIndex(x=>x.id===id);
    if(idx>-1) this.working.splice(idx,1); else this.working.push(item);
    this.renderResults(document.getElementById('ssSearch').value); this.renderBar(); this.renderSelected(); this.renderFoot();
  },
  selectAll(on){ this.working = on ? this.cfg.data.slice() : []; this.renderResults(document.getElementById('ssSearch').value); this.renderBar(); this.renderSelected(); this.renderFoot(); },
  confirm(){ this.write(this.working.slice()); closeModal('ssModal'); },
  write(items){
    const t=this.trigger; t.__selected=items;
    const key=this.cfg.key;
    if(!items.length){ this.clear(t); return; }
    t.classList.add('filled');
    let inner;
    if(this.multi) inner=items.map(i=>`<span class="token"><span>${i[key]}</span><span class="x" onclick="event.stopPropagation();SearchSelect.removeFrom(this,'${i.id}')"><i data-lucide="x"></i></span></span>`).join('');
    else inner=`<span class="ss-single-val">${items[0][key]}</span>`;
    t.innerHTML=inner+`<span class="ss-clear" onclick="event.stopPropagation();SearchSelect.clearTrigger(this)"><i data-lucide="x"></i></span>`;
    lucide.createIcons();
    if(t.dataset.onchange && window[t.dataset.onchange]) window[t.dataset.onchange]();
  },
  removeFrom(el,id){ const t=el.closest('.ss-trigger'); t.__selected=(t.__selected||[]).filter(x=>x.id!==id); this.rewrite(t); },
  rewrite(t){ const type=t.dataset.ssType; this.trigger=t; this.cfg=SS_DATASETS[type]; this.multi=t.dataset.ssMulti==='1'; this.write(t.__selected||[]); },
  clearTrigger(el){ this.clear(el.closest('.ss-trigger')); },
  clear(t){
    t.__selected=[]; t.classList.remove('filled');
    const ph = t.dataset.ssMulti==='1' ? (t.dataset.ph||'برای انتخاب کلیک کنید…') : (t.dataset.ph||'برای انتخاب کلیک کنید…');
    t.innerHTML=`<span class="ss-placeholder">${ph}</span><i data-lucide="chevron-down" class="ss-arrow"></i>`;
    lucide.createIcons();
    if(t.dataset.onchange && window[t.dataset.onchange]) window[t.dataset.onchange]();
  },
};

document.addEventListener('DOMContentLoaded', ()=>{
  if(document.getElementById('sidebar')) buildShell();
  if(document.getElementById('mDrawerNav')) buildMobileDrawer();
  SearchSelect.init();
  if(window.lucide) lucide.createIcons();
});
