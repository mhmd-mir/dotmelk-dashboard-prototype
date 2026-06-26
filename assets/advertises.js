/* ============================================================
   Advertises page logic — table, sort, select, pagination,
   column toggle, density, filters (field-search + grouped),
   bulk status, add-type tree.
   Columns & filter fields mirror the Flutter dashboard
   (advertise_page.dart + ads_filter_dialog.dart).
   ============================================================ */

/* ---- status meta (AdsStatus colors from advertise_entity.dart) ---- */
const STATUS = {
  'در انتظار انتشار':{v:'warning', warn:true},
  'نیاز به ویرایش':{v:'info'},
  'رد شده':{v:'neutral'},
  'بایگانی':{v:'danger'},
  'حذف شده':{v:'danger'},
  'منتشر شده عمومی':{v:'success'},
  'منتشر شده مردمی':{v:'success'},
  'منتشر شده املاک':{v:'success'},
  'منقضی شده':{v:'warning'},
};

/* ---- sample dataset (covers every status / deal type / media state) ---- */
const DATA = [
  mk('DM-24891','فروش آپارتمان ۱۳۵ متری نوساز · سعادت‌آباد','apartment',1,'منتشر شده عمومی','برای همه','آژانس آسمان','تهران','تهران','منطقه ۲','تهران','فروش','مسکونی','آپارتمان',12800000000,null,null,'آرمان رضایی','مشاور املاک','۱۴۰۴/۰۳/۰۳',{rooms:3,parking:1,warehouse:1,area:0,baseArea:135,document:'تک برگ',floor:'طبقه چهارم',video:1,vtour:1,elevator:1}),
  mk('DM-31245','اجاره ویلا ۳۵۰ متری استخردار · لواسان','apartment',1,'منتشر شده املاک','همه آژانس‌های املاک','آژانس آسمان','تهران','شمیرانات','لواسان','لواسان','رهن و اجاره','مسکونی','ویلایی',null,500000000,25000000,'آرمان رضایی','مشاور املاک','۱۴۰۴/۰۳/۰۱',{rooms:4,parking:2,warehouse:1,area:600,baseArea:350,document:'سند شخصی',floor:'همکف',video:0,vtour:1,elevator:0}),
  mk('DM-28830','اجاره آپارتمان ۹۰ متری · پونک','apartment',1,'منتشر شده عمومی','برای همه','آژانس مهر','تهران','تهران','منطقه ۵','تهران','رهن و اجاره','مسکونی','آپارتمان',null,300000000,18000000,'سحر کریمی','کاربر مردمی','۱۴۰۴/۰۲/۲۸',{rooms:2,parking:1,warehouse:0,area:0,baseArea:90,document:'تک برگ',floor:'طبقه سوم',video:0,vtour:0,elevator:1}),
  mk('DM-33107','فروش زمین ۴۵۰ متری · شهریار','land',0,'در انتظار انتشار','فقط برای خودم',null,'تهران','ری','شهریار','شهریار','فروش','کشاورزی','زمین کشاورزی',5000000000,null,null,'مالک شخصی','کاربر مردمی','۱۴۰۴/۰۳/۰۴',{rooms:0,parking:0,warehouse:0,area:450,baseArea:0,document:'قولنامه',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-30912','فروش پنت‌هاوس ۲۲۰ متری لوکس · الهیه','apartment',1,'منتشر شده املاک','همه آژانس‌های املاک','آژانس الیت','تهران','تهران','منطقه ۱','تهران','فروش','مسکونی','پنت‌هاوس',32000000000,null,null,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۲/۲۵',{rooms:4,parking:2,warehouse:1,area:0,baseArea:220,document:'تک برگ',floor:'بالاتر از طبقه دهم',video:1,vtour:1,elevator:1}),
  mk('DM-29004','مغازه ۸۵ متری بر اصلی · ولیعصر','shop',1,'منتشر شده عمومی','برای همه','آژانس مهر','تهران','تهران','منطقه ۳','تهران','پیش‌فروش','تجاری','مغازه',12500000000,null,null,'حسین نوری','مشاور املاک','۱۴۰۴/۰۲/۲۲',{rooms:0,parking:0,warehouse:1,area:0,baseArea:85,document:'سند شخصی',floor:'همکف',video:0,vtour:0,elevator:0}),
  mk('DM-27781','دفتر کار ۱۲۰ متری اداری · میرداماد','apartment',1,'منتشر شده مردمی','فقط کاربران مردمی','آژانس الیت','تهران','تهران','منطقه ۳','تهران','رهن و اجاره','اداری','دفتر کار',null,800000000,40000000,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۲/۲۰',{rooms:3,parking:1,warehouse:0,area:0,baseArea:120,document:'اداری',floor:'طبقه پنجم',video:1,vtour:0,elevator:1}),
  mk('DM-26654','مشارکت در ساخت زمین ۳۰۰ متری · لواسان','land',1,'نیاز به ویرایش','فقط همکاران خودم','آژانس آسمان','تهران','شمیرانات','لواسان','لواسان','مشارکت در ساخت','مسکونی','کلنگی',null,null,null,'آرمان رضایی','مشاور املاک','۱۴۰۴/۰۲/۱۸',{rooms:0,parking:0,warehouse:0,area:300,baseArea:0,document:'تک برگ',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-25590','اجاره کوتاه‌مدت سوئیت · کیش','apartment',1,'منتشر شده عمومی','برای همه',null,'هرمزگان','کیش','کیش','کیش','اجاره کوتاه‌مدت','مسکونی','آپارتمان',null,null,5000000,'مریم احمدی','کاربر مردمی','۱۴۰۴/۰۲/۱۵',{rooms:2,parking:1,warehouse:0,area:0,baseArea:75,document:'سند شخصی',floor:'طبقه دوم',video:1,vtour:0,elevator:1}),
  mk('DM-24310','فروش آپارتمان ۱۶۰ متری · نیاوران','apartment',1,'منتشر شده املاک','همه آژانس‌های املاک','آژانس الیت','تهران','تهران','منطقه ۱','تهران','فروش','مسکونی','آپارتمان',24000000000,null,null,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۲/۱۲',{rooms:3,parking:2,warehouse:1,area:0,baseArea:160,document:'تک برگ',floor:'طبقه ششم',video:0,vtour:1,elevator:1}),
  mk('DM-23998','فروش کلنگی ۲۰۰ متری · یوسف‌آباد','land',0,'رد شده','فقط برای خودم','آژانس مهر','تهران','تهران','منطقه ۶','تهران','فروش','مسکونی','کلنگی',18000000000,null,null,'حسین نوری','مشاور املاک','۱۴۰۴/۰۲/۱۰',{rooms:0,parking:0,warehouse:0,area:200,baseArea:0,document:'قولنامه',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-23120','اجاره مغازه ۴۰ متری · جردن','shop',1,'منتشر شده عمومی','برای همه','آژانس آسمان','تهران','تهران','منطقه ۳','تهران','رهن و اجاره','تجاری','مغازه',null,1000000000,55000000,'آرمان رضایی','مشاور املاک','۱۴۰۴/۰۲/۰۸',{rooms:0,parking:0,warehouse:1,area:0,baseArea:40,document:'سند شخصی',floor:'همکف',video:0,vtour:0,elevator:0}),
  mk('DM-22887','فروش باغ‌ویلا ۸۰۰ متری · کردان','land',1,'بایگانی','فقط همکاران خودم',null,'البرز','کرج','کردان','کرج','فروش','کشاورزی','باغ‌ویلا',9500000000,null,null,'مالک شخصی','کاربر مردمی','۱۴۰۴/۰۲/۰۵',{rooms:2,parking:2,warehouse:0,area:800,baseArea:120,document:'مشاع',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-22001','فروش آپارتمان ۱۰۵ متری · سعادت‌آباد','apartment',1,'منتشر شده عمومی','برای همه','آژانس آسمان','تهران','تهران','منطقه ۲','تهران','فروش','مسکونی','آپارتمان',8500000000,null,null,'سحر کریمی','کاربر مردمی','۱۴۰۴/۰۲/۰۲',{rooms:2,parking:1,warehouse:1,area:0,baseArea:105,document:'تک برگ',floor:'طبقه اول',video:1,vtour:0,elevator:1}),
  mk('DM-21500','اجاره ساختمان اداری ۳۰۰ متری · آرژانتین','apartment',1,'منتشر شده املاک','همه آژانس‌های املاک','آژانس الیت','تهران','تهران','منطقه ۶','تهران','رهن و اجاره','اداری','ساختمان اداری',null,2000000000,120000000,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۱/۲۸',{rooms:6,parking:4,warehouse:1,area:0,baseArea:300,document:'تک برگ',floor:'طبقه دوم',video:1,vtour:1,elevator:1}),
  mk('DM-20912','فروش سوله صنعتی ۱۰۰۰ متری · شهرک صنعتی','land',1,'منقضی شده','فقط کاربران مردمی','آژانس مهر','تهران','ری','شهریار','شهریار','فروش','صنعتی','سوله صنعتی',15000000000,null,null,'حسین نوری','مشاور املاک','۱۴۰۳/۱۲/۲۰',{rooms:0,parking:5,warehouse:0,area:1000,baseArea:600,document:'تعاونی',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-20330','اجاره آپارتمان ۷۰ متری · گیشا','apartment',0,'در انتظار انتشار','فقط برای خودم','آژانس آسمان','تهران','تهران','منطقه ۲','تهران','رهن و اجاره','مسکونی','آپارتمان',null,200000000,12000000,'سحر کریمی','کاربر مردمی','۱۴۰۴/۰۳/۰۲',{rooms:1,parking:0,warehouse:0,area:0,baseArea:70,document:'تک برگ',floor:'طبقه پنجم',video:0,vtour:0,elevator:0}),
  mk('DM-19887','فروش زمین کشاورزی ۲۰۰۰ متری · ورامین','land',1,'منتشر شده مردمی','فقط کاربران مردمی',null,'تهران','ری','ورامین','ورامین','فروش','کشاورزی','زمین کشاورزی',4000000000,null,null,'مالک شخصی','کاربر مردمی','۱۴۰۴/۰۱/۲۰',{rooms:0,parking:0,warehouse:0,area:2000,baseArea:0,document:'اوقافی',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-19002','پیش‌فروش آپارتمان ۱۴۵ متری · چیتگر','apartment',1,'منتشر شده عمومی','برای همه','آژانس الیت','تهران','تهران','منطقه ۲۲','تهران','پیش‌فروش','مسکونی','آپارتمان',9800000000,null,null,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۱/۱۵',{rooms:3,parking:1,warehouse:1,area:0,baseArea:145,document:'تک برگ',floor:'طبقه هشتم',video:1,vtour:1,elevator:1}),
  mk('DM-18540','فروش مجتمع تجاری ۵۰۰ متری · بازار','shop',1,'حذف شده','فقط برای خودم','آژانس مهر','تهران','تهران','منطقه ۱۲','تهران','فروش','تجاری','مجتمع تجاری',45000000000,null,null,'حسین نوری','مشاور املاک','۱۴۰۳/۱۲/۱۰',{rooms:0,parking:3,warehouse:2,area:0,baseArea:500,document:'سند شخصی',floor:'همکف',video:0,vtour:0,elevator:1}),
  mk('DM-17880','اجاره دفتر کار ۸۰ متری · ونک','apartment',1,'منتشر شده املاک','همه آژانس‌های املاک','آژانس آسمان','تهران','تهران','منطقه ۳','تهران','رهن و اجاره','اداری','دفتر کار',null,400000000,28000000,'آرمان رضایی','مشاور املاک','۱۴۰۴/۰۱/۱۰',{rooms:2,parking:1,warehouse:0,area:0,baseArea:80,document:'اداری',floor:'طبقه هفتم',video:0,vtour:0,elevator:1}),
  mk('DM-17221','فروش ویلایی ۲۸۰ متری · فرمانیه','apartment',1,'منتشر شده عمومی','برای همه','آژانس الیت','تهران','تهران','منطقه ۱','تهران','فروش','مسکونی','ویلایی',38000000000,null,null,'نگار موسوی','مدیر آژانس','۱۴۰۴/۰۱/۰۵',{rooms:5,parking:3,warehouse:1,area:320,baseArea:280,document:'تک برگ',floor:'-',video:1,vtour:1,elevator:1}),
  mk('DM-16654','اجاره کوتاه‌مدت ویلا · رامسر','apartment',1,'نیاز به ویرایش','فقط همکاران خودم',null,'مازندران','رامسر','رامسر','رامسر','اجاره کوتاه‌مدت','مسکونی','ویلایی',null,null,8000000,'مریم احمدی','کاربر مردمی','۱۴۰۴/۰۱/۰۲',{rooms:3,parking:2,warehouse:0,area:400,baseArea:180,document:'سند شخصی',floor:'-',video:1,vtour:0,elevator:0}),
  mk('DM-15990','فروش انبار ۳۰۰ متری · جاده مخصوص','land',0,'رد شده','فقط برای خودم','آژانس مهر','تهران','تهران','منطقه ۹','تهران','فروش','صنعتی','انبار',7000000000,null,null,'حسین نوری','مشاور املاک','۱۴۰۳/۱۲/۰۱',{rooms:0,parking:2,warehouse:0,area:300,baseArea:300,document:'دولتی',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-15120','فروش آپارتمان ۹۵ متری · تهرانپارس','apartment',1,'منتشر شده مردمی','فقط کاربران مردمی',null,'تهران','تهران','منطقه ۴','تهران','فروش','مسکونی','آپارتمان',6200000000,null,null,'مریم احمدی','کاربر مردمی','۱۴۰۳/۱۱/۲۵',{rooms:2,parking:1,warehouse:1,area:0,baseArea:95,document:'تک برگ',floor:'طبقه دوم',video:0,vtour:0,elevator:1}),
  mk('DM-14770','مشارکت در ساخت کلنگی ۴۲۰ متری · شهرک غرب','land',1,'بایگانی','فقط همکاران خودم','آژانس الیت','تهران','تهران','منطقه ۲','تهران','مشارکت در ساخت','مسکونی','کلنگی',null,null,null,'نگار موسوی','مدیر آژانس','۱۴۰۳/۱۱/۲۰',{rooms:0,parking:0,warehouse:0,area:420,baseArea:200,document:'تک برگ',floor:'-',video:0,vtour:0,elevator:0}),
  mk('DM-13900','اجاره باغ ۵۰۰ متری · کرج','land',1,'منقضی شده','فقط کاربران مردمی','آژانس آسمان','البرز','کرج','کرج','کرج','رهن و اجاره','کشاورزی','باغ',null,150000000,9000000,'سحر کریمی','کاربر مردمی','۱۴۰۳/۱۱/۱۰',{rooms:1,parking:1,warehouse:0,area:500,baseArea:60,document:'مشاع',floor:'-',video:0,vtour:0,elevator:0}),
];

let dataView = [...DATA];

function mk(code,title,thumb,img,status,display,agency,province,town,district,city,adType,use,ptype,price,mortgage,rent,creator,role,created,attr){
  return {id:code,code,title,thumb,img,status,display,agency,province,town,district,city,adType,use,ptype,price,mortgage,rent,creator,role,created,...attr};
}

/* ---- columns (mirror advertise_page.dart) ---- */
const COLUMNS = [
  {key:'check',  label:'',            sticky:true},
  {key:'title',  label:'عنوان',        sticky:true, sortable:true},
  {key:'status', label:'وضعیت آگهی',   sortable:true},
  {key:'adType', label:'نوع آگهی',      sortable:true},
  {key:'price',  label:'قیمت / اجاره',  sortable:true},
  {key:'agency', label:'آگهی‌دهنده',   optional:true, sortable:true},
  {key:'created',label:'زمان ثبت',      sortable:true, optional:true},
  // hidden by default — re-addable via «ستون‌ها», and all present in the detail page
  {key:'display',label:'وضعیت نمایش',  optional:true},
  {key:'region', label:'استان / شهرستان / بخش / شهر', optional:true},
  {key:'use',    label:'کاربری',        optional:true},
  {key:'ptype',  label:'نوع ملک',       optional:true},
  {key:'mortgage',label:'رهن',          optional:true},
  {key:'rent',   label:'اجاره',         optional:true},
  {key:'creator',label:'کاربر ثبت',     optional:true},
  {key:'actions',label:'عملیات'},
];

const state = {
  search:'', sort:{key:null,dir:1}, page:1, perPage:10,
  filters:{}, selected:new Set(),
  // show only vital data at first glance; the rest live in the detail page
  hidden:new Set(['display','region','use','ptype','mortgage','rent','creator']),
};

/* ============================================================ RENDER */
function renderHead(){
  const tr = document.getElementById('headRow');
  tr.innerHTML = COLUMNS.filter(c=>!state.hidden.has(c.key)).map(c=>{
    if(c.key==='check'){
      return `<th class="c-check"><input type="checkbox" class="ck" id="selAll" onclick="toggleSelectAll(this)"></th>`;
    }
    const cls = (c.key==='title'?'c-title ':'') + (c.sortable?'sortable ':'') + (state.sort.key===c.key?'sorted':'');
    const arrow = c.sortable ? `<i data-lucide="${state.sort.key===c.key?(state.sort.dir>0?'arrow-up':'arrow-down'):'chevrons-up-down'}" class="sort-i"></i>` : '';
    const onclick = c.sortable ? `onclick="sortBy('${c.key}')"` : '';
    return `<th class="${cls}" ${onclick}><span class="th-in">${c.label}${arrow}</span></th>`;
  }).join('');
}

function getFiltered(){
  let rows = [...DATA];
  const f = state.filters, s = state.search.trim();
  if(s){ rows = rows.filter(r=> r.title.includes(s) || r.code.toLowerCase().includes(s.toLowerCase())); }
  const eq=(k,p)=>{ if(f[k]) rows=rows.filter(r=>r[p]===f[k]); };
  eq('status','status'); eq('adType','adType'); eq('city','city'); eq('sector','district'); eq('document','document'); eq('floor','floor');
  const have=(k,p)=>{ if(f[k]==='2') rows=rows.filter(r=>r[p]); else if(f[k]==='1') rows=rows.filter(r=>!r[p]); };
  if(f.hasImage==='2') rows=rows.filter(r=>r.img); else if(f.hasImage==='1') rows=rows.filter(r=>!r.img);
  have('hasVideo','video'); have('hasVirtualTour','vtour'); have('hasElevator','elevator');
  const rng=(k,p)=>{ if(f[k+'From']!=null) rows=rows.filter(r=>(r[p]||0)>=f[k+'From']); if(f[k+'To']!=null) rows=rows.filter(r=>(r[p]||0)<=f[k+'To']); };
  rng('rooms','rooms'); rng('parking','parking'); rng('warehouse','warehouse');
  rng('salePrice','price'); rng('rent','rent'); rng('mortgage','mortgage'); rng('area','area'); rng('baseArea','baseArea');
  if(f.agency && f.agency.length) rows=rows.filter(r=> r.agency && f.agency.some(a=> r.agency.includes(a)));
  if(f.adOwner) rows=rows.filter(r=> r.creator.includes(f.adOwner));
  return rows;
}

function getSorted(rows){
  if(!state.sort.key) return rows;
  const k=state.sort.key, d=state.sort.dir;
  return [...rows].sort((a,b)=>{
    let va=a[k], vb=b[k];
    if(k==='price'){ va=a.price||a.mortgage||0; vb=b.price||b.mortgage||0; }
    if(typeof va==='number'||typeof vb==='number'){ return ((va||0)-(vb||0))*d; }
    return String(va||'').localeCompare(String(vb||''),'fa')*d;
  });
}

function renderBody(){
  dataView = getSorted(getFiltered());
  const total = dataView.length;
  const start = (state.page-1)*state.perPage;
  const pageRows = dataView.slice(start, start+state.perPage);
  const cols = COLUMNS.filter(c=>!state.hidden.has(c.key));
  const body = document.getElementById('adBody');

  if(total===0){
    body.innerHTML = `<tr><td colspan="${cols.length}"><div class="empty">
      <div class="e-ic"><i data-lucide="search-x"></i></div>
      <h4>آگهی‌ای پیدا نشد</h4>
      <p>با این جستجو و فیلترها نتیجه‌ای وجود ندارد. چند فیلتر را تغییر دهید یا پاک کنید.</p>
      <button class="btn btn-soft" onclick="clearFilters();clearSearch()"><i data-lucide="eraser"></i>پاک کردن فیلترها</button>
    </div></td></tr>`;
    if(window.lucide) lucide.createIcons();
    renderPagination(total); syncSelectAll(); return;
  }

  body.innerHTML = pageRows.map((r,i)=>{
    const sm = STATUS[r.status]||{v:'neutral'};
    const sel = state.selected.has(r.id);
    const rowCls = (sm.warn?'row-warn ':'') + (i%2?'row-alt ':'') + (sel?'sel':'');
    const cell = {};
    cell.check = `<td class="c-check"><input type="checkbox" class="ck" ${sel?'checked':''} onclick="toggleSelect('${r.id}',this)"></td>`;
    cell.title = `<td class="c-title"><div class="cell-title" onclick="goDetail('${r.id}')">
        <div class="thumb ${r.img?thumbCls(r.thumb):'no-img'}">${r.img?thumbIcon(r.thumb):'<i data-lucide=\"image-off\"></i>'}</div>
        <div class="tt"><div class="nm">${r.title}</div><div class="cd">${r.code}</div></div></div></td>`;
    cell.status = `<td><span class="badge ${sm.v}"><span class="dot"></span>${r.status}</span></td>`;
    cell.display = `<td class="muted-cell">${r.display}</td>`;
    cell.agency = `<td>${r.agency||'<span class="muted-cell">شخصی</span>'}</td>`;
    cell.region = `<td class="muted-cell t-small">${r.province} / ${r.town} / ${r.district} / ${r.city}</td>`;
    cell.adType = `<td>${dealBadge(r.adType)}</td>`;
    cell.use = `<td class="muted-cell">${r.use}</td>`;
    cell.ptype = `<td>${r.ptype}</td>`;
    cell.price = `<td>${priceCell(r)}</td>`;
    cell.mortgage = `<td>${r.mortgage?`<span class="price-sub">${faPrice(r.mortgage)}</span>`:'<span class="muted-cell">—</span>'}</td>`;
    cell.rent = `<td>${r.rent?`<span class="price-sub">${faPrice(r.rent)}</span>`:'<span class="muted-cell">—</span>'}</td>`;
    cell.creator = `<td class="t-small"><div style="font-weight:700">${r.creator}</div><div class="t-caption">${r.role}</div></td>`;
    cell.created = `<td class="muted-cell mono">${r.created}</td>`;
    cell.actions = `<td><div class="row-actions">
        <button class="act-i view" title="مشاهده" onclick="goDetail('${r.id}')"><i data-lucide="eye"></i></button>
        <button class="act-i edit" title="ویرایش" onclick="goDetail('${r.id}')"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteOne('${r.id}')"><i data-lucide="trash-2"></i></button>
      </div></td>`;
    return `<tr class="${rowCls}">${cols.map(c=>cell[c.key]).join('')}</tr>`;
  }).join('');

  if(window.lucide) lucide.createIcons();
  renderPagination(total);
  syncSelectAll();
}

function priceCell(r){
  if(r.price) return `<span class="price-main">${faPrice(r.price)} <span class="t-caption">تومان</span></span>`;
  if(r.mortgage||r.rent){
    let h='';
    if(r.mortgage) h+=`<div class="t-small"><span class="t-caption">رهن</span> <b>${faPrice(r.mortgage)}</b></div>`;
    if(r.rent) h+=`<div class="t-small"><span class="t-caption">اجاره</span> <b>${faPrice(r.rent)}</b></div>`;
    return h;
  }
  return '<span class="muted-cell">توافقی</span>';
}
function thumbCls(t){ return t==='land'?'t-land':t==='shop'?'t-shop':t==='demand'?'t-demand':''; }
function thumbIcon(t){ const ic=t==='land'?'trees':t==='shop'?'store':'building-2'; return `<i data-lucide="${ic}"></i>`; }
function dealBadge(t){
  const m={'فروش':'primary','رهن و اجاره':'teal','پیش‌فروش':'info','مشارکت در ساخت':'orange','اجاره کوتاه‌مدت':'warning'};
  return `<span class="badge ${m[t]||'neutral'}">${t}</span>`;
}

/* ============================================================ PAGINATION */
function renderPagination(total){
  const pages = Math.max(1, Math.ceil(total/state.perPage));
  if(state.page>pages) state.page=pages;
  const start = total? (state.page-1)*state.perPage+1 : 0;
  const end = Math.min(state.page*state.perPage, total);
  const el = document.getElementById('pagination');
  let nums='';
  const add=(p)=>{ nums+=`<button class="pg-btn ${p===state.page?'active':''}" onclick="gotoPage(${p})">${faNum(p)}</button>`; };
  const ell=()=> nums+=`<span class="pg-ellipsis">…</span>`;
  if(pages<=7){ for(let p=1;p<=pages;p++) add(p); }
  else{
    add(1);
    if(state.page>3) ell();
    for(let p=Math.max(2,state.page-1);p<=Math.min(pages-1,state.page+1);p++) add(p);
    if(state.page<pages-2) ell();
    add(pages);
  }
  el.innerHTML = `
    <div class="pg-left">
      <span>نمایش</span>
      <select onchange="changePerPage(this.value)">
        ${[10,50,100].map(n=>`<option value="${n}" ${state.perPage===n?'selected':''}>${faNum(n)}</option>`).join('')}
      </select>
      <span>از ${faNum(total)} آگهی · ${faNum(start)}–${faNum(end)}</span>
    </div>
    <div class="pg-right">
      <button class="pg-btn" ${state.page===1?'disabled':''} onclick="gotoPage(${state.page-1})"><i data-lucide="chevron-right"></i></button>
      ${nums}
      <button class="pg-btn" ${state.page===pages?'disabled':''} onclick="gotoPage(${state.page+1})"><i data-lucide="chevron-left"></i></button>
    </div>`;
  if(window.lucide) lucide.createIcons();
}
function gotoPage(p){ state.page=p; renderBody(); document.querySelector('.table-scroll').scrollTop=0; }
function changePerPage(v){ state.perPage=+v; state.page=1; renderBody(); }

/* ============================================================ SORT */
function sortBy(key){
  if(state.sort.key===key){ state.sort.dir*=-1; } else { state.sort.key=key; state.sort.dir=1; }
  renderHead(); renderBody();
}

/* ============================================================ SELECT */
function toggleSelect(id,el){ if(el.checked) state.selected.add(id); else state.selected.delete(id); el.closest('tr').classList.toggle('sel',el.checked); syncBulk(); syncSelectAll(); }
function toggleSelectAll(el){
  const ids = dataView.map(r=>r.id);
  if(el.checked) ids.forEach(id=>state.selected.add(id)); else ids.forEach(id=>state.selected.delete(id));
  renderBody(); syncBulk();
}
function syncSelectAll(){
  const el=document.getElementById('selAll'); if(!el) return;
  const ids=dataView.map(r=>r.id); const selN=ids.filter(id=>state.selected.has(id)).length;
  el.checked = selN>0 && selN===ids.length;
  el.classList.toggle('indeterminate', selN>0 && selN<ids.length);
}
function syncBulk(){
  const bar=document.getElementById('bulkBar');
  bar.classList.toggle('show', state.selected.size>0);
  document.getElementById('selCount').textContent=faNum(state.selected.size);
}

/* ============================================================ SEARCH */
let searchTimer;
document.addEventListener('DOMContentLoaded',()=>{
  if(!document.getElementById('adBody')) return; // desktop list only; mobile reuses data/helpers
  const inp=document.getElementById('searchInput');
  inp.addEventListener('input',()=>{
    document.getElementById('searchBox').classList.toggle('has-val', inp.value.length>0);
    clearTimeout(searchTimer);
    searchTimer=setTimeout(()=>{ state.search=inp.value; state.page=1; renderBody(); },200);
  });
  renderColPop(); renderHead(); renderBody(); buildFilterNav(); buildTree();
});
function clearSearch(){ const i=document.getElementById('searchInput'); i.value=''; state.search=''; document.getElementById('searchBox').classList.remove('has-val'); state.page=1; renderBody(); }

/* ============================================================ COLUMN TOGGLE */
function renderColPop(){
  const list=document.getElementById('colPopList');
  list.innerHTML = COLUMNS.filter(c=>c.optional).map(c=>`
    <label class="pop-item"><input type="checkbox" class="ck" ${state.hidden.has(c.key)?'':'checked'} onchange="toggleCol('${c.key}',this)">${c.label}</label>`).join('');
}
function toggleCol(key,el){ if(el.checked) state.hidden.delete(key); else state.hidden.add(key); renderHead(); renderBody(); }
function toggleColPop(e){ e.stopPropagation(); const p=document.getElementById('colPop'); p.classList.toggle('open');
  const close=(ev)=>{ if(!ev.target.closest('#colPop')&&!ev.target.closest('[onclick*=toggleColPop]')){ p.classList.remove('open'); document.removeEventListener('click',close);} };
  if(p.classList.contains('open')) setTimeout(()=>document.addEventListener('click',close),0);
}

/* ============================================================ DENSITY */
function toggleDensity(){ const w=document.getElementById('tableWrap'); const on=w.classList.toggle('compact'); document.getElementById('densityBtn').classList.toggle('on',on); }

/* ============================================================ FILTERS */
function buildFilterNav(){
  const nav=document.getElementById('filterNav');
  const groups=[...document.querySelectorAll('.fgroup')];
  nav.innerHTML = groups.map((g,i)=>`<a href="#" data-target="${g.id}" class="${i===0?'active':''}" onclick="jumpGroup(event,'${g.id}')">
    <i data-lucide="${g.dataset.icon}"></i><span>${g.dataset.nav}</span><span class="gc">0</span></a>`).join('');
  if(window.lucide) lucide.createIcons();
}
function jumpGroup(e,id){ e.preventDefault(); document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'});
  document.querySelectorAll('.filter-nav a').forEach(a=>a.classList.toggle('active',a.dataset.target===id)); }

function filterFields(q){
  q=q.trim();
  document.querySelectorAll('.fgroup').forEach(g=>{
    let any=false;
    g.querySelectorAll('.field').forEach(f=>{
      const hit = !q || (f.dataset.label||'').includes(q);
      f.classList.toggle('hidden-bysearch', !hit);
      if(hit) any=true;
    });
    g.style.display = any?'':'none';
  });
}

/* segmented controls */
document.addEventListener('click',e=>{
  const b=e.target.closest('.seg[data-seg] button'); if(!b) return;
  b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on');
});
function addToken(boxId,val){ val=val.trim(); if(!val) return;
  const box=document.getElementById(boxId);
  const tok=document.createElement('span'); tok.className='token';
  tok.innerHTML=`<span>${val}</span><span class="x" onclick="this.closest('.token').remove()"><i data-lucide="x"></i></span>`;
  box.insertBefore(tok,box.querySelector('input')); if(window.lucide) lucide.createIcons();
}

function readFilters(){
  const f={};
  const val=(key)=>{ const fl=document.querySelector(`.field[data-key="${key}"]`); return fl?fl.querySelector('select,input'):null; };
  const sel=(key)=>{ const e=val(key); return e&&e.value?e.value:null; };
  ['province','town','city','area','sector','adType','status','document','floor'].forEach(k=>{ const v=sel(k); if(v)f[k]=v; });
  // segmented
  document.querySelectorAll('.field[data-key]').forEach(fl=>{
    const seg=fl.querySelector('.seg[data-seg] button.on'); if(seg && seg.dataset.v) f[fl.dataset.key]=seg.dataset.v;
  });
  // ranges
  const rng=(key)=>{ const fl=document.querySelector(`.field[data-key="${key}"]`); if(!fl)return; const fr=fl.querySelector('[data-from]'),to=fl.querySelector('[data-to]');
    if(fr&&fr.value!=='') f[key+'From']=+fr.value; if(to&&to.value!=='') f[key+'To']=+to.value; };
  ['rooms','parking','warehouse','salePrice','rent','mortgage','area','baseArea'].forEach(rng);
  ['createDate','updateDate'].forEach(key=>{ const fl=document.querySelector(`.field[data-key="${key}"]`); const fr=fl.querySelector('[data-from]'),to=fl.querySelector('[data-to]');
    if(fr&&fr.value) f[key+'From']=fr.value; if(to&&to.value) f[key+'To']=to.value; });
  // search-select: agency (multi) + adOwner/person (single)
  const agT=document.querySelector('.ss-trigger[data-ss-type="agency"]');
  const ag=(agT&&agT.__selected||[]).map(i=>i.name); if(ag.length) f.agency=ag;
  const owT=document.querySelector('.ss-trigger[data-ss-type="person"]');
  const ow=(owT&&owT.__selected||[])[0]; if(ow) f.adOwner=ow.full_name;
  Object.keys(f).forEach(k=>{ if(f[k]==null||f[k]==='') delete f[k]; });
  return f;
}

function applyFilters(){
  state.filters=readFilters(); state.page=1; closeModal('filterModal'); renderBody(); renderChips(); updateFilterCount();
}

const FKEY_LABEL = {province:'استان',town:'شهرستان',city:'شهر',area:'منطقه',sector:'محله',adType:'نوع آگهی',status:'وضعیت',document:'سند',floor:'طبقه',adOwner:'آگهی‌دهنده',
  hasImage:'تصویر',hasVideo:'ویدیو',hasElevator:'آسانسور',hasVirtualTour:'تور مجازی',agency:'آژانس'};
const HAVE = {'2':'دارد','1':'ندارد'};
function renderChips(){
  const row=document.getElementById('chipsRow'); const f=state.filters; const chips=[];
  const push=(label,val,clearKeys)=> chips.push(`<span class="fchip"><span class="k">${label}:</span><span>${val}</span><span class="x" onclick="removeChip('${clearKeys}')"><i data-lucide="x"></i></span></span>`);
  ['province','town','city','area','sector','adType','status','document','floor','adOwner'].forEach(k=>{ if(f[k]) push(FKEY_LABEL[k],f[k],k); });
  ['hasImage','hasVideo','hasElevator','hasVirtualTour'].forEach(k=>{ if(f[k]) push(FKEY_LABEL[k],HAVE[f[k]],k); });
  if(f.agency) push('آژانس',f.agency.join('، '),'agency');
  const rngLabel={rooms:'اتاق',parking:'پارکینگ',warehouse:'انباری',salePrice:'فروش',rent:'اجاره',mortgage:'رهن',area:'مساحت زمین',baseArea:'زیربنا'};
  Object.keys(rngLabel).forEach(k=>{ if(f[k+'From']!=null||f[k+'To']!=null){
    const a=f[k+'From']!=null?faPrice(f[k+'From']):'…', b=f[k+'To']!=null?faPrice(f[k+'To']):'…'; push(rngLabel[k],`${a} تا ${b}`,k+'From|'+k+'To'); } });
  ['createDate','updateDate'].forEach(k=>{ if(f[k+'From']||f[k+'To']){ const lbl=k==='createDate'?'تاریخ ثبت':'تاریخ ویرایش';
    push(lbl,`${f[k+'From']||'…'} تا ${f[k+'To']||'…'}`,k+'From|'+k+'To'); } });
  row.innerHTML = chips.length ? chips.join('')+`<button class="chips-clear" onclick="clearFilters()">حذف همه فیلترها</button>` : '';
  if(window.lucide) lucide.createIcons();
}
function removeChip(keys){ keys.split('|').forEach(k=>delete state.filters[k]); state.page=1; syncModalFromState(); renderBody(); renderChips(); updateFilterCount(); }
function updateFilterCount(){
  const n=Object.keys(state.filters).filter(k=>!k.endsWith('To')).length; // rough count of active filters
  const c=document.getElementById('filterCount'); const b=document.getElementById('filterBtn');
  if(n>0){ c.textContent=faNum(n); c.classList.remove('hidden'); b.classList.add('on'); } else { c.classList.add('hidden'); b.classList.remove('on'); }
}
function clearFilters(){
  state.filters={};
  document.querySelectorAll('.field[data-key] select').forEach(s=>s.value='');
  document.querySelectorAll('.field[data-key] input').forEach(i=>i.value='');
  document.querySelectorAll('.ss-trigger').forEach(t=>SearchSelect.clear(t));
  document.querySelectorAll('.seg[data-seg]').forEach(seg=>{ seg.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===0)); });
  state.page=1; renderBody(); renderChips(); updateFilterCount();
}
function syncModalFromState(){ /* keep modal selects in sync after chip removal (best-effort) */
  const f=state.filters;
  document.querySelectorAll('.field[data-key]').forEach(fl=>{ const k=fl.dataset.key;
    const s=fl.querySelector('select'); if(s && !f[k]) s.value='';
    const seg=fl.querySelector('.seg[data-seg]'); if(seg && !f[k]) seg.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===0));
    const fr=fl.querySelector('[data-from]'),to=fl.querySelector('[data-to]');
    if(fr && f[k+'From']==null) fr.value=''; if(to && f[k+'To']==null) to.value='';
    const ss=fl.querySelector('.ss-trigger'); if(ss && !f[k]) SearchSelect.clear(ss);
  });
}

/* ============================================================ BULK ACTIONS */
function openStatusModal(){
  if(!state.selected.size){ toast('ابتدا آگهی‌ها را انتخاب کنید'); return; }
  const chips=document.getElementById('statusChips');
  chips.innerHTML=[...state.selected].map(id=>{ const r=DATA.find(x=>x.id===id); return `<span class="badge neutral">${r.title.slice(0,28)}…</span>`; }).join('');
  document.getElementById('bulkStatusSelect').value='';
  openModal('statusModal');
}
function confirmBulkStatus(){
  const v=document.getElementById('bulkStatusSelect').value;
  if(!v){ toast('لطفاً وضعیت را انتخاب کنید','error'); return; }
  state.selected.forEach(id=>{ const r=DATA.find(x=>x.id===id); if(r) r.status=v; });
  closeModal('statusModal'); state.selected.clear(); syncBulk(); renderBody();
  toast('وضعیت آگهی‌های انتخاب‌شده تغییر کرد','success');
}
function ladderSelected(){
  if(!state.selected.size){ toast('ابتدا آگهی‌ها را انتخاب کنید'); return; }
  toast(`${faNum(state.selected.size)} آگهی نردبان شد`,'success'); state.selected.clear(); syncBulk(); renderBody();
}
function deleteSelected(){
  if(!state.selected.size) return;
  const n=state.selected.size;
  for(let i=DATA.length-1;i>=0;i--) if(state.selected.has(DATA[i].id)) DATA.splice(i,1);
  state.selected.clear(); syncBulk(); renderBody(); toast(`${faNum(n)} آگهی حذف شد`,'success');
}
function deleteOne(id){ const r=DATA.find(x=>x.id===id); const i=DATA.indexOf(r); if(i>-1){DATA.splice(i,1); state.selected.delete(id); renderBody(); syncBulk(); toast('آگهی حذف شد','success');} }
function goDetail(id){ window.location.href='advertise-detail.html?id='+id; }

/* ============================================================ ADD TREE */
const AD_TYPES=['فروش','رهن و اجاره','پیش‌فروش','مشارکت در ساخت','اجاره کوتاه‌مدت'];
const USES=['مسکونی','تجاری','اداری','صنعتی','کشاورزی'];
const PTYPES={'مسکونی':['آپارتمان','ویلایی','کلنگی','پنت‌هاوس'],'تجاری':['مغازه','مجتمع تجاری','سوله'],'اداری':['دفتر کار','ساختمان اداری'],'صنعتی':['کارخانه','انبار','سوله صنعتی'],'کشاورزی':['زمین کشاورزی','باغ','باغ‌ویلا']};
function buildTree(){
  const root=document.getElementById('addTree');
  root.innerHTML = AD_TYPES.map(t=>`
    <div class="tree-node"><div class="tree-row" onclick="this.parentElement.classList.toggle('open')">
      <span class="tw"><i data-lucide="chevron-left"></i></span>
      <span class="tico"><i data-lucide="megaphone"></i></span>
      <span class="tlabel">${t}</span><span class="tlevel">نوع آگهی</span></div>
      <div class="tree-children">${USES.map(u=>`
        <div class="tree-node"><div class="tree-row" onclick="event.stopPropagation();this.parentElement.classList.toggle('open')">
          <span class="tw"><i data-lucide="chevron-left"></i></span>
          <span class="tico" style="background:var(--teal-soft);color:var(--teal)"><i data-lucide="layout-grid"></i></span>
          <span class="tlabel">${u}</span><span class="tlevel">کاربری</span></div>
          <div class="tree-children">${PTYPES[u].map(p=>`
            <a class="tree-leaf" href="advertise-add.html?type=${encodeURIComponent(t)}&use=${encodeURIComponent(u)}&pt=${encodeURIComponent(p)}">
              <span class="tico" style="background:var(--orange-soft);color:#9A3412"><i data-lucide="home"></i></span>
              <span class="tlabel">${p}</span><span class="go">انتخاب<i data-lucide="arrow-left"></i></span></a>`).join('')}</div>
        </div>`).join('')}</div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}
