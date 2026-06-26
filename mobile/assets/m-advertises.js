/* ============================================================
   Mobile advertises — list (cards), search, filter sheet,
   sort/action sheets, add-type tree, drawer menu.
   Reuses globals from ../assets/advertises.js (DATA, STATUS,
   getFiltered, getSorted, readFilters, FKEY_LABEL, HAVE,
   dealBadge, thumbCls, thumbIcon) and ../assets/dashboard.js
   (faNum, faPrice, SearchSelect, SIDEBAR_MENU, toast).
   ============================================================ */

const STATUS_COLOR={success:'#16A34A',warning:'#D97706',danger:'#DC2626',info:'#2563EB',neutral:'#94A3B8',primary:'#6D28D9'};

/* ---- options (mirror filter) ---- */
const O={
  province:['تهران','البرز','اصفهان','خراسان رضوی','فارس','مازندران','هرمزگان'],
  town:['تهران','شمیرانات','ری','کرج','رامسر','کیش','ورامین'],
  city:['تهران','لواسان','شهریار','کرج','رامسر','کیش','ورامین'],
  area:['منطقه ۱','منطقه ۲','منطقه ۳','منطقه ۵','منطقه ۶','منطقه ۹','منطقه ۱۲','منطقه ۲۲'],
  sector:['سعادت‌آباد','الهیه','پونک','نیاوران','ولنجک','جردن','فرمانیه','گیشا'],
  adType:['فروش','رهن و اجاره','پیش‌فروش','مشارکت در ساخت','اجاره کوتاه‌مدت'],
  status:['در انتظار انتشار','نیاز به ویرایش','رد شده','بایگانی','حذف شده','منتشر شده عمومی','منتشر شده مردمی','منتشر شده املاک','منقضی شده'],
  document:['تک برگ','سند شخصی','قولنامه','وکالتی','مشاع','اوقافی','تعاونی','دولتی','بدون سند'],
  floor:['زیر همکف','همکف','طبقه اول','طبقه دوم','طبقه سوم','طبقه چهارم','طبقه پنجم','بالاتر از طبقه دهم'],
};
const M_FILTER=[
  {t:'محدوده و دسته‌بندی',icon:'map-pin',fields:[
    {k:'province',l:'استان',type:'select',o:O.province},{k:'town',l:'شهرستان',type:'select',o:O.town},
    {k:'city',l:'شهر',type:'select',o:O.city},{k:'area',l:'منطقه',type:'select',o:O.area},
    {k:'sector',l:'محله',type:'select',o:O.sector},{k:'adType',l:'نوع آگهی',type:'select',o:O.adType},
    {k:'status',l:'وضعیت انتشار',type:'select',o:O.status},{k:'document',l:'نوع سند',type:'select',o:O.document},
    {k:'floor',l:'طبقه',type:'select',o:O.floor},
  ]},
  {t:'آگهی‌دهنده',icon:'user-round',fields:[
    {k:'agency',l:'نام آژانس',type:'ss',ss:'agency',multi:'1',ph:'برای انتخاب آژانس کلیک کنید…'},
    {k:'adOwner',l:'آگهی‌دهنده (شخص)',type:'ss',ss:'person',multi:'0',ph:'برای انتخاب شخص کلیک کنید…'},
  ]},
  {t:'امکانات و رسانه',icon:'image',fields:[
    {k:'hasImage',l:'تصویر',type:'seg'},{k:'hasVideo',l:'ویدیو',type:'seg'},
    {k:'hasElevator',l:'آسانسور',type:'seg'},{k:'hasVirtualTour',l:'تور مجازی',type:'seg'},
  ]},
  {t:'تعداد',icon:'hash',fields:[
    {k:'rooms',l:'تعداد اتاق',type:'range'},{k:'parking',l:'تعداد پارکینگ',type:'range'},{k:'warehouse',l:'تعداد انباری',type:'range'},
  ]},
  {t:'مبلغ',icon:'banknote',fields:[
    {k:'salePrice',l:'مبلغ فروش و مشارکت',type:'range',sfx:'تومان'},{k:'rent',l:'مبلغ اجاره',type:'range',sfx:'تومان'},{k:'mortgage',l:'مبلغ رهن',type:'range',sfx:'تومان'},
  ]},
  {t:'مساحت',icon:'ruler',fields:[
    {k:'area',l:'مساحت زمین',type:'range',sfx:'متر'},{k:'baseArea',l:'مساحت زیربنا',type:'range',sfx:'متر'},
  ]},
  {t:'تاریخ',icon:'calendar-days',fields:[
    {k:'createDate',l:'تاریخ ثبت',type:'drange'},{k:'updateDate',l:'تاریخ ویرایش',type:'drange'},
  ]},
];

/* ---- shell: drawer + active states ---- */
function mBuildDrawer(){
  const wrap=document.getElementById('mDrawerNav');
  wrap.innerHTML = SIDEBAR_MENU.map(m=>{
    const active=m.index==='6';
    const kids=m.children.map(c=>{
      const a=c.index==='6-1';
      const href=c.href||'#';
      return `<a class="m-nav-child ${a?'active':''}" href="${href}" ${c.href?'':'data-soon="1"'}>${c.caption}${c.badge?`<span class="cbadge">${c.badge}</span>`:''}</a>`;
    }).join('');
    return `<div class="m-nav-group ${active?'open active-group':''}">
      <button class="m-nav-parent" onclick="this.closest('.m-nav-group').classList.toggle('open')">
        <i class="ico" data-lucide="${m.icon}"></i><span class="label">${m.caption}</span><i class="chev" data-lucide="chevron-down"></i></button>
      <div class="m-nav-children">${kids}</div></div>`;
  }).join('');
  lucide.createIcons();
}
function mDrawer(open){ document.getElementById('mDrawer').classList.toggle('open',open); document.getElementById('mDrawerOv').classList.toggle('open',open); }

/* ---- list render ---- */
function mRenderList(){
  const rows = getSorted(getFiltered());
  const box=document.getElementById('mList');
  document.getElementById('mCount').innerHTML = `<b>${faNum(rows.length)}</b> آگهی`;
  if(!rows.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div>
      <h4>آگهی‌ای پیدا نشد</h4><p>فیلترها یا جستجو را تغییر دهید.</p>
      <button class="btn btn-soft" onclick="mClearAll()"><i data-lucide="eraser"></i>پاک کردن</button></div>`;
    lucide.createIcons(); return;
  }
  box.innerHTML = rows.map(mCard).join('');
  lucide.createIcons();
}
function mCard(r){
  const sm=STATUS[r.status]||{v:'neutral'};
  const thumb = r.img?`<div class="m-thumb ${thumbCls(r.thumb)}">${thumbIcon(r.thumb)}</div>`:`<div class="m-thumb no-img"><i data-lucide="image-off"></i></div>`;
  let price;
  if(r.price) price=`<div class="m-card-price"><span class="pm">${faPrice(r.price)}</span> <span class="pu">تومان</span></div>`;
  else if(r.mortgage||r.rent) price=`<div class="m-card-price">${r.mortgage?`<span class="pr"><span class="l">رهن</span> ${faPrice(r.mortgage)}</span>`:''}${r.mortgage&&r.rent?' · ':''}${r.rent?`<span class="pr"><span class="l">اجاره</span> ${faPrice(r.rent)}</span>`:''}</div>`;
  else price=`<div class="m-card-price"><span class="pr">توافقی</span></div>`;
  return `<div class="m-card ${sm.warn?'warn':''}" onclick="goDetail('${r.id}')">
    <div class="accent" style="background:${STATUS_COLOR[sm.v]||'#94A3B8'}"></div>
    <button class="more-btn" onclick="event.stopPropagation();mActions('${r.id}')"><i data-lucide="more-vertical"></i></button>
    <div class="m-card-top">${thumb}
      <div class="m-card-body">
        <div class="nm">${r.title}</div><div class="cd">${r.code}</div>
        <div class="m-card-badges"><span class="badge ${sm.v}"><span class="dot"></span>${r.status}</span>${dealBadge(r.adType)}</div>
      </div></div>
    <div class="m-card-foot">${price}
      <div class="m-card-meta"><span class="ag">${r.agency||'شخصی'}</span><span>${r.created}</span></div></div>
  </div>`;
}

/* ---- search ---- */
let mSearchTimer;
function mOnSearch(v){ clearTimeout(mSearchTimer); mSearchTimer=setTimeout(()=>{ state.search=v; mRenderList(); },200); }

/* ---- filter sheet ---- */
function mBuildFilter(){
  const body=document.getElementById('mFilterBody');
  body.innerHTML = M_FILTER.map(g=>`<div class="m-fg" data-grp>
    <div class="m-fg-title"><i data-lucide="${g.icon}"></i>${g.t}</div>
    ${g.fields.map(mField).join('')}</div>`).join('');
  lucide.createIcons();
}
function mField(f){
  const head=`<label>${f.l}</label>`;
  if(f.type==='select') return `<div class="field" data-key="${f.k}" data-label="${f.l}">${head}<select><option value="">همه</option>${f.o.map(o=>`<option>${o}</option>`).join('')}</select></div>`;
  if(f.type==='seg') return `<div class="field" data-key="${f.k}" data-label="${f.l}">${head}<div class="seg" data-seg><button type="button" class="on" data-v="">همه</button><button type="button" data-v="2">دارد</button><button type="button" data-v="1">ندارد</button></div></div>`;
  if(f.type==='ss') return `<div class="field" data-key="${f.k}" data-label="${f.l}">${head}<div class="ss-trigger" data-ss-type="${f.ss}" data-ss-multi="${f.multi}" data-ph="${f.ph}" onclick="SearchSelect.open(this)"><span class="ss-placeholder">${f.ph}</span><i data-lucide="chevron-down" class="ss-arrow"></i></div></div>`;
  if(f.type==='range'){
    const inp=(ph)=> f.sfx?`<div class="input-suffix"><input type="number" placeholder="${ph}" data-${ph==='از'?'from':'to'}/><span class="sfx">${f.sfx}</span></div>`:`<input type="number" placeholder="${ph}" data-${ph==='از'?'from':'to'}/>`;
    return `<div class="field" data-key="${f.k}" data-label="${f.l}">${head}<div class="range">${inp('از')}<span class="dash">تا</span>${inp('تا')}</div></div>`;
  }
  if(f.type==='drange') return `<div class="field" data-key="${f.k}" data-label="${f.l}">${head}<div class="range"><input placeholder="از تاریخ" data-from/><span class="dash">تا</span><input placeholder="تا تاریخ" data-to/></div></div>`;
  return '';
}
function mFilterOpen(){ document.getElementById('mFilter').classList.add('open'); }
function mFilterClose(){ document.getElementById('mFilter').classList.remove('open'); }
function mFilterSearch(q){ q=q.trim();
  document.querySelectorAll('#mFilterBody [data-grp]').forEach(g=>{ let any=false;
    g.querySelectorAll('.field').forEach(fl=>{ const hit=!q||(fl.dataset.label||'').includes(q); fl.classList.toggle('hidden',!hit); if(hit)any=true; });
    g.style.display=any?'':'none'; });
}
function mApplyFilter(){ state.filters=readFilters(); state.page=1; mFilterClose(); mRenderList(); mRenderChips(); mFilterCount(); }
function mFilterCount(){
  const n=Object.keys(state.filters).filter(k=>!k.endsWith('To')).length;
  const c=document.getElementById('mFCount'), b=document.getElementById('mFilterBtn');
  if(n>0){ c.textContent=faNum(n); c.classList.add('show'); b.classList.add('on'); } else { c.classList.remove('show'); b.classList.remove('on'); }
}

/* ---- chips ---- */
function mRenderChips(){
  const row=document.getElementById('mChips'); const f=state.filters; const chips=[];
  const push=(label,val,keys)=>chips.push(`<span class="fchip"><span class="k">${label}:</span><span>${val}</span><span class="x" onclick="mRemoveChip('${keys}')"><i data-lucide="x"></i></span></span>`);
  ['province','town','city','area','sector','adType','status','document','floor','adOwner'].forEach(k=>{ if(f[k]) push(FKEY_LABEL[k],f[k],k); });
  ['hasImage','hasVideo','hasElevator','hasVirtualTour'].forEach(k=>{ if(f[k]) push(FKEY_LABEL[k],HAVE[f[k]],k); });
  if(f.agency) push('آژانس',f.agency.join('، '),'agency');
  const R={rooms:'اتاق',parking:'پارکینگ',warehouse:'انباری',salePrice:'فروش',rent:'اجاره',mortgage:'رهن',area:'مساحت زمین',baseArea:'زیربنا'};
  Object.keys(R).forEach(k=>{ if(f[k+'From']!=null||f[k+'To']!=null){ const a=f[k+'From']!=null?faPrice(f[k+'From']):'…',b=f[k+'To']!=null?faPrice(f[k+'To']):'…'; push(R[k],`${a} تا ${b}`,k+'From|'+k+'To'); } });
  ['createDate','updateDate'].forEach(k=>{ if(f[k+'From']||f[k+'To']) push(k==='createDate'?'تاریخ ثبت':'تاریخ ویرایش',`${f[k+'From']||'…'} تا ${f[k+'To']||'…'}`,k+'From|'+k+'To'); });
  row.innerHTML = chips.length ? chips.join('')+`<button class="chips-clear" onclick="mClearAll()">حذف همه</button>` : '';
  lucide.createIcons();
}
function mRemoveChip(keys){ keys.split('|').forEach(k=>delete state.filters[k]); mSyncFields(); mRenderList(); mRenderChips(); mFilterCount(); }
function mSyncFields(){ const f=state.filters;
  document.querySelectorAll('#mFilterBody .field[data-key]').forEach(fl=>{ const k=fl.dataset.key;
    const s=fl.querySelector('select'); if(s&&!f[k]) s.value='';
    const seg=fl.querySelector('.seg[data-seg]'); if(seg&&!f[k]) seg.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===0));
    const fr=fl.querySelector('[data-from]'),to=fl.querySelector('[data-to]'); if(fr&&f[k+'From']==null)fr.value=''; if(to&&f[k+'To']==null)to.value='';
    const ss=fl.querySelector('.ss-trigger'); if(ss&&!f[k]) SearchSelect.clear(ss);
  });
}
function mClearAll(){ state.filters={};
  document.querySelectorAll('#mFilterBody select').forEach(s=>s.value='');
  document.querySelectorAll('#mFilterBody input').forEach(i=>i.value='');
  document.querySelectorAll('#mFilterBody .ss-trigger').forEach(t=>SearchSelect.clear(t));
  document.querySelectorAll('#mFilterBody .seg[data-seg]').forEach(seg=>seg.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===0)));
  mRenderList(); mRenderChips(); mFilterCount();
}

/* ---- sort sheet ---- */
const M_SORT=[
  {l:'جدیدترین',key:'created',dir:-1,icon:'clock'},
  {l:'قدیمی‌ترین',key:'created',dir:1,icon:'history'},
  {l:'گران‌ترین',key:'price',dir:-1,icon:'arrow-up-wide-narrow'},
  {l:'ارزان‌ترین',key:'price',dir:1,icon:'arrow-down-wide-narrow'},
  {l:'عنوان (الفبا)',key:'title',dir:1,icon:'a-arrow-down'},
];
function mSortOpen(){ const b=document.getElementById('mSortBody');
  b.innerHTML=M_SORT.map((s,i)=>`<div class="m-opt ${state.sort.key===s.key&&state.sort.dir===s.dir?'sel':''}" onclick="mSortPick(${i})"><i data-lucide="${s.icon}"></i>${s.l}<i class="chk" data-lucide="check"></i></div>`).join('');
  mSheet('mSort',true); lucide.createIcons();
}
function mSortPick(i){ const s=M_SORT[i]; state.sort={key:s.key,dir:s.dir}; mSheet('mSort',false); mRenderList(); }

/* ---- action sheet (per card) ---- */
let mActionId=null;
function mActions(id){ mActionId=id; const r=DATA.find(x=>x.id===id);
  document.getElementById('mActionTitle').textContent=r.title;
  mSheet('mAction',true);
}
function mActDo(act){ const id=mActionId; mSheet('mAction',false);
  if(act==='view'||act==='edit'){ goDetail(id); return; }
  if(act==='status'){ mStatusOpen(id); return; }
  if(act==='ladder'){ toast('آگهی نردبان شد','success'); return; }
  if(act==='delete'){ const r=DATA.find(x=>x.id===id); const i=DATA.indexOf(r); if(i>-1){DATA.splice(i,1); mRenderList(); toast('آگهی حذف شد','success');} }
}
function mStatusOpen(id){ const b=document.getElementById('mStatusBody');
  b.innerHTML=O.status.map(s=>`<div class="m-opt" onclick="mStatusSet('${id}','${s}')"><i data-lucide="circle-dot"></i>${s}</div>`).join('');
  mSheet('mStatus',true); lucide.createIcons();
}
function mStatusSet(id,s){ const r=DATA.find(x=>x.id===id); if(r) r.status=s; mSheet('mStatus',false); mRenderList(); toast('وضعیت آگهی تغییر کرد','success'); }

/* ---- add-type tree sheet ---- */
const A_TYPES=['فروش','رهن و اجاره','پیش‌فروش','مشارکت در ساخت','اجاره کوتاه‌مدت'];
const A_USES=['مسکونی','تجاری','اداری','صنعتی','کشاورزی'];
const A_PT={'مسکونی':['آپارتمان','ویلایی','کلنگی','پنت‌هاوس'],'تجاری':['مغازه','مجتمع تجاری','سوله'],'اداری':['دفتر کار','ساختمان اداری'],'صنعتی':['کارخانه','انبار','سوله صنعتی'],'کشاورزی':['زمین کشاورزی','باغ','باغ‌ویلا']};
function mAddOpen(){ const b=document.getElementById('mTreeBody');
  b.innerHTML=`<div class="tree">${A_TYPES.map(t=>`
    <div class="tree-node"><div class="tree-row" onclick="this.parentElement.classList.toggle('open')">
      <span class="tw"><i data-lucide="chevron-left"></i></span><span class="tico"><i data-lucide="megaphone"></i></span>
      <span class="tlabel">${t}</span><span class="tlevel">نوع آگهی</span></div>
      <div class="tree-children">${A_USES.map(u=>`
        <div class="tree-node"><div class="tree-row" onclick="event.stopPropagation();this.parentElement.classList.toggle('open')">
          <span class="tw"><i data-lucide="chevron-left"></i></span><span class="tico" style="background:var(--teal-soft);color:var(--teal)"><i data-lucide="layout-grid"></i></span>
          <span class="tlabel">${u}</span><span class="tlevel">کاربری</span></div>
          <div class="tree-children">${A_PT[u].map(p=>`
            <a class="tree-leaf" href="advertise-add.html?type=${encodeURIComponent(t)}&use=${encodeURIComponent(u)}&pt=${encodeURIComponent(p)}">
              <span class="tico" style="background:var(--orange-soft);color:#9A3412"><i data-lucide="home"></i></span>
              <span class="tlabel">${p}</span><span class="go">انتخاب<i data-lucide="arrow-left"></i></span></a>`).join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`;
  mSheet('mTree',true); lucide.createIcons();
}

/* ---- generic sheet ---- */
function mSheet(id,open){ document.getElementById(id).classList.toggle('open',open); }

document.addEventListener('DOMContentLoaded',()=>{
  if(!document.getElementById('mList')) return;
  mBuildDrawer(); mBuildFilter(); mRenderList();
  document.getElementById('mSearchInput').addEventListener('input',e=>mOnSearch(e.target.value));
  lucide.createIcons();
});
