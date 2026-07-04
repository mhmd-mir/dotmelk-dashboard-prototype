/* ============================================================
   settings.js — تنظیمات پایه module
   Covers: Attributes, AttrGroups, Regions, Guilds, BaseSettings,
   SubPrice, MapCats, AdTypes, UserTypes, PropTypes, AdGroups, ReqGroups
   ============================================================ */

/* ================================================================ DATA */

const ATTR_TYPES = { 1:'متنی', 2:'عددی', 3:'انتخابی', 4:'GIS', 7:'صنفی' };
const SHOW_IN_OPTS = { 'dashboard':'داشبورد', 'app':'اپ', 'both':'هر دو', 'none':'هیچکدام' };
const USE_IN_OPTS  = { 'add_edit':'افزودن/ویرایش', 'detail':'جزئیات', 'both':'هر دو', 'none':'هیچکدام' };

const ATTR_GROUPS = [
  { id:1, title:'مشخصات اصلی',     priority:1, cellCount:2, createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'موقعیت مکانی',    priority:2, cellCount:1, createdAt:'۱۴۰۲/۰۱/۰۵' },
  { id:3, title:'اطلاعات صنفی',    priority:3, cellCount:2, createdAt:'۱۴۰۲/۰۱/۱۰' },
  { id:4, title:'جزئیات تکمیلی',  priority:4, cellCount:3, createdAt:'۱۴۰۲/۰۲/۰۱' },
];

const ATTRIBUTES = [
  { id:1,  title:'متراژ',         name:'area',        hint:'متر مربع',              type:2, groupId:1, priority:1, weight:1.0, isPublic:true,  required:true,  showIn:'both',      useIn:'both',     showAdvertise:true,  showDemand:true,  showIcon:false, isHorizontal:false, createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2,  title:'تعداد اتاق',   name:'rooms',       hint:'عدد اتاق خواب',         type:2, groupId:1, priority:2, weight:0.8, isPublic:true,  required:true,  showIn:'both',      useIn:'add_edit', showAdvertise:true,  showDemand:true,  showIcon:false, isHorizontal:false, createdAt:'۱۴۰۲/۰۱/۰۲' },
  { id:3,  title:'وضعیت ملک',   name:'condition',   hint:'انتخاب کنید',            type:3, groupId:1, priority:3, weight:0.6, isPublic:true,  required:false, showIn:'app',       useIn:'both',     showAdvertise:true,  showDemand:false, showIcon:true,  isHorizontal:false, createdAt:'۱۴۰۲/۰۱/۰۳' },
  { id:4,  title:'طبقه',         name:'floor',       hint:'شماره طبقه',             type:2, groupId:1, priority:4, weight:0.5, isPublic:true,  required:false, showIn:'both',      useIn:'add_edit', showAdvertise:true,  showDemand:true,  showIcon:false, isHorizontal:true,  createdAt:'۱۴۰۲/۰۱/۰۴' },
  { id:5,  title:'سال ساخت',    name:'build_year',  hint:'سال شمسی ساخت',         type:2, groupId:1, priority:5, weight:0.4, isPublic:true,  required:false, showIn:'both',      useIn:'both',     showAdvertise:true,  showDemand:false, showIcon:false, isHorizontal:false, createdAt:'۱۴۰۲/۰۱/۰۵' },
  { id:6,  title:'متراژ زمین',  name:'land_area',   hint:'متر مربع',              type:2, groupId:1, priority:6, weight:0.9, isPublic:true,  required:false, showIn:'app',       useIn:'add_edit', showAdvertise:true,  showDemand:true,  showIcon:false, isHorizontal:false, createdAt:'۱۴۰۲/۰۱/۰۶' },
  { id:7,  title:'منطقه GIS',   name:'gis_zone',    hint:'لایه جغرافیایی',        type:4, groupId:2, priority:7, weight:1.0, isPublic:false, required:false, showIn:'dashboard', useIn:'detail',   showAdvertise:true,  showDemand:false, showIcon:false, isHorizontal:false, gisLayerId:'zone_layer', createdAt:'۱۴۰۲/۰۱/۰۷' },
  { id:8,  title:'نوع پیشه',    name:'guild_type',  hint:'گروه صنفی مرتبط',       type:7, groupId:3, priority:8, weight:0.7, isPublic:true,  required:false, showIn:'both',      useIn:'add_edit', showAdvertise:true,  showDemand:true,  showIcon:false, isHorizontal:false, guildId:1, createdAt:'۱۴۰۲/۰۱/۰۸' },
];

const REGION_TYPES = {
  1: { label:'استان',    parentType:null, data:[
    { id:1, name:'تهران',          gisId:'017' },
    { id:2, name:'اصفهان',         gisId:'010' },
    { id:3, name:'خراسان رضوی',   gisId:'009' },
    { id:4, name:'فارس',           gisId:'029' },
    { id:5, name:'مازندران',       gisId:'002' },
  ]},
  2: { label:'شهرستان',  parentType:1, parentLabel:'استان', data:[
    { id:1, parentId:1, parentName:'تهران',        name:'تهران',      gisId:'001' },
    { id:2, parentId:1, parentName:'تهران',        name:'شمیرانات',   gisId:'002' },
    { id:3, parentId:1, parentName:'تهران',        name:'ری',         gisId:'003' },
    { id:4, parentId:2, parentName:'اصفهان',       name:'اصفهان',     gisId:'010' },
    { id:5, parentId:3, parentName:'خراسان رضوی', name:'مشهد',       gisId:'020' },
  ]},
  3: { label:'شهر',      parentType:2, parentLabel:'شهرستان', data:[
    { id:1, parentId:1, parentName:'تهران',    name:'تهران',   gisId:'0001' },
    { id:2, parentId:2, parentName:'شمیرانات', name:'تجریش',   gisId:'0002' },
    { id:3, parentId:3, parentName:'ری',        name:'ری',      gisId:'0003' },
    { id:4, parentId:4, parentName:'اصفهان',   name:'اصفهان',  gisId:'0004' },
  ]},
  4: { label:'ناحیه',   parentType:3, parentLabel:'شهر', data:[
    { id:1, parentId:1, parentName:'تهران',   name:'ناحیه ۱ تهران', gisId:'00001' },
    { id:2, parentId:1, parentName:'تهران',   name:'ناحیه ۲ تهران', gisId:'00002' },
    { id:3, parentId:1, parentName:'تهران',   name:'ناحیه ۳ تهران', gisId:'00003' },
  ]},
  5: { label:'منطقه',   parentType:4, parentLabel:'ناحیه', data:[
    { id:1, parentId:1, parentName:'ناحیه ۱ تهران', name:'سعادت‌آباد',   gisId:'000001' },
    { id:2, parentId:1, parentName:'ناحیه ۱ تهران', name:'الهیه',         gisId:'000002' },
    { id:3, parentId:2, parentName:'ناحیه ۲ تهران', name:'نارمک',         gisId:'000003' },
  ]},
  6: { label:'محله',    parentType:5, parentLabel:'منطقه', data:[
    { id:1, parentId:1, parentName:'سعادت‌آباد', name:'سعادت‌آباد مرکزی', gisId:'1000001' },
    { id:2, parentId:2, parentName:'الهیه',       name:'الهیه شمالی',       gisId:'1000002' },
  ]},
  7: { label:'روستا',   parentType:2, parentLabel:'شهرستان', data:[
    { id:1, parentId:2, parentName:'شمیرانات', name:'لواسان',  gisId:'v001' },
    { id:2, parentId:2, parentName:'شمیرانات', name:'رودبار',  gisId:'v002' },
    { id:3, parentId:2, parentName:'شمیرانات', name:'فشم',     gisId:'v003' },
  ]},
};

const GUILDS = [
  { id:1, title:'دفتر مسکونی',      price:15000000, coefficient:1.2, showInRating:true,  image:false, createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'دفتر تجاری',       price:25000000, coefficient:1.5, showInRating:true,  image:false, createdAt:'۱۴۰۲/۰۲/۰۱' },
  { id:3, title:'انبار و کارگاه',   price:10000000, coefficient:1.0, showInRating:false, image:false, createdAt:'۱۴۰۲/۰۳/۰۱' },
  { id:4, title:'ویلا',              price:30000000, coefficient:1.8, showInRating:true,  image:false, createdAt:'۱۴۰۲/۰۴/۰۱' },
  { id:5, title:'زمین کشاورزی',     price:5000000,  coefficient:0.8, showInRating:false, image:false, createdAt:'۱۴۰۲/۰۵/۰۱' },
];

const BASE_SETTINGS = [
  { id:1,  key:'site_name',         label:'نام سایت',                        value:'داتملک',                type:1 },
  { id:2,  key:'support_phone',     label:'شماره پشتیبانی',                  value:'021-91234567',          type:1 },
  { id:3,  key:'support_email',     label:'ایمیل پشتیبانی',                  value:'support@dotmelk.ir',   type:1 },
  { id:4,  key:'max_ads_per_user',  label:'حداکثر آگهی هر کاربر',           value:'10',                    type:2 },
  { id:5,  key:'ads_expire_days',   label:'مدت اعتبار آگهی (روز)',           value:'30',                    type:2 },
  { id:6,  key:'demand_expire_days',label:'مدت اعتبار درخواست (روز)',        value:'14',                    type:2 },
  { id:7,  key:'commission_percent',label:'درصد کمیسیون سامانه',             value:'3',                     type:2 },
  { id:8,  key:'telegram_bot',      label:'توکن ربات تلگرام',                value:'',                      type:1 },
  { id:9,  key:'sms_api_key',       label:'کلید API پیامک',                  value:'',                      type:1 },
  { id:10, key:'map_lat',           label:'عرض جغرافیایی پیش‌فرض نقشه',    value:'35.6892',               type:1 },
  { id:11, key:'map_lng',           label:'طول جغرافیایی پیش‌فرض نقشه',    value:'51.3890',               type:1 },
  { id:12, key:'map_zoom',          label:'زوم پیش‌فرض نقشه',               value:'11',                    type:2 },
];

const SUB_PRICES_BASE = [
  { key:'extra_consultant',      label:'مبلغ هر مشاور اضافه',               value:500000 },
  { key:'unlimited_ads',         label:'پنل ثبت آگهی نامحدود',              value:2000000 },
  { key:'unlimited_demands',     label:'پنل ثبت درخواست نامحدود',           value:2000000 },
  { key:'dotmelk_ads',           label:'آگهی‌های داتملک',                   value:150000 },
  { key:'public_ads',            label:'آگهی‌های مردمی',                    value:50000 },
  { key:'divar_ads',             label:'آگهی‌های دیوار و شیپور',            value:200000 },
  { key:'construction_ads',      label:'آگهی‌های در حال ساخت',              value:300000 },
  { key:'compare_module',        label:'ماژول مقایسه املاک',                 value:500000 },
  { key:'expert_module',         label:'ماژول کارشناسی اختصاصی',            value:1000000 },
  { key:'monthly_fee',           label:'مبلغ هر ماه اشتراک',                value:300000 },
  { key:'crm_access',            label:'دسترسی به CRM مشتریان',             value:1500000 },
];

const SUB_PRICES_MONTHS = [
  { months:1,  key:'m1',  label:'ضریب یک ماهه',        value:100 },
  { months:2,  key:'m2',  label:'ضریب دو ماهه',        value:95  },
  { months:3,  key:'m3',  label:'ضریب سه ماهه',        value:90  },
  { months:4,  key:'m4',  label:'ضریب چهار ماهه',      value:85  },
  { months:5,  key:'m5',  label:'ضریب پنج ماهه',       value:83  },
  { months:6,  key:'m6',  label:'ضریب شش ماهه',        value:80  },
  { months:7,  key:'m7',  label:'ضریب هفت ماهه',       value:78  },
  { months:8,  key:'m8',  label:'ضریب هشت ماهه',       value:76  },
  { months:9,  key:'m9',  label:'ضریب نه ماهه',        value:74  },
  { months:10, key:'m10', label:'ضریب ده ماهه',        value:72  },
  { months:11, key:'m11', label:'ضریب یازده ماهه',     value:71  },
  { months:12, key:'m12', label:'ضریب دوازده ماهه',    value:70  },
];

const MAP_CATS = [
  { id:1, title:'مسکونی',    createdAt:'۱۴۰۲/۰۱/۰۱', updatedAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'تجاری',     createdAt:'۱۴۰۲/۰۱/۰۲', updatedAt:'۱۴۰۲/۰۱/۰۲' },
  { id:3, title:'اداری',     createdAt:'۱۴۰۲/۰۱/۰۳', updatedAt:'۱۴۰۲/۰۳/۰۱' },
  { id:4, title:'صنعتی',     createdAt:'۱۴۰۲/۰۱/۰۴', updatedAt:'۱۴۰۲/۰۱/۰۴' },
];

const AD_TYPES = [
  { id:1, title:'فروش',               createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'اجاره',              createdAt:'۱۴۰۲/۰۱/۰۲' },
  { id:3, title:'پیش‌فروش',           createdAt:'۱۴۰۲/۰۱/۰۳' },
  { id:4, title:'مشارکت در ساخت',    createdAt:'۱۴۰۲/۰۱/۰۴' },
  { id:5, title:'رهن و اجاره',       createdAt:'۱۴۰۲/۰۱/۰۵' },
];

const USER_TYPES = [
  { id:1, title:'حقیقی',   priority:1, createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'حقوقی',   priority:2, createdAt:'۱۴۰۲/۰۱/۰۲' },
  { id:3, title:'آژانس',   priority:3, createdAt:'۱۴۰۲/۰۱/۰۳' },
  { id:4, title:'سازنده',  priority:4, createdAt:'۱۴۰۲/۰۱/۰۴' },
];

const PROPERTY_TYPES = [
  { id:1, title:'آپارتمان',       priority:1, createdAt:'۱۴۰۲/۰۱/۰۱' },
  { id:2, title:'ویلا',           priority:2, createdAt:'۱۴۰۲/۰۱/۰۲' },
  { id:3, title:'زمین',           priority:3, createdAt:'۱۴۰۲/۰۱/۰۳' },
  { id:4, title:'تجاری',         priority:4, createdAt:'۱۴۰۲/۰۱/۰۴' },
  { id:5, title:'دفتر اداری',    priority:5, createdAt:'۱۴۰۲/۰۱/۰۵' },
  { id:6, title:'کارگاه و انبار',priority:6, createdAt:'۱۴۰۲/۰۱/۰۶' },
];

// Tree: Ad Type → User Type → Property Types
const AD_GROUPS = [
  { id:1, title:'فروش', createdAt:'۱۴۰۲/۰۱/۰۱', children:[
    { id:11, title:'حقیقی', children:[
      { id:111, title:'آپارتمان' }, { id:112, title:'ویلا' }, { id:113, title:'زمین' },
    ]},
    { id:12, title:'حقوقی', children:[
      { id:121, title:'تجاری' }, { id:122, title:'دفتر اداری' },
    ]},
    { id:13, title:'آژانس', children:[
      { id:131, title:'آپارتمان' }, { id:132, title:'تجاری' },
    ]},
  ]},
  { id:2, title:'اجاره', createdAt:'۱۴۰۲/۰۱/۰۲', children:[
    { id:21, title:'حقیقی', children:[
      { id:211, title:'آپارتمان' }, { id:212, title:'ویلا' },
    ]},
    { id:22, title:'آژانس', children:[
      { id:221, title:'آپارتمان' }, { id:222, title:'دفتر اداری' },
    ]},
  ]},
  { id:3, title:'مشارکت در ساخت', createdAt:'۱۴۰۲/۰۱/۰۳', children:[
    { id:31, title:'سازنده', children:[
      { id:311, title:'آپارتمان' }, { id:312, title:'ویلا' }, { id:313, title:'زمین' },
    ]},
  ]},
];

const REQUEST_GROUPS = [
  { id:1, title:'فروش', createdAt:'۱۴۰۲/۰۱/۰۱', children:[
    { id:11, title:'حقیقی', children:[
      { id:111, title:'آپارتمان' }, { id:112, title:'ویلا' },
    ]},
    { id:12, title:'سازنده', children:[
      { id:121, title:'زمین' },
    ]},
  ]},
  { id:2, title:'اجاره', createdAt:'۱۴۰۲/۰۱/۰۲', children:[
    { id:21, title:'حقیقی', children:[
      { id:211, title:'آپارتمان' },
    ]},
  ]},
];

/* ================================================================ HELPERS */

function priceLabel(n){ return faNum(n.toLocaleString())+' تومان'; }

function yesNoBadge(v){
  return v ? `<span class="badge success t-small">بله</span>` : `<span class="badge neutral t-small">خیر</span>`;
}

function attrTypeBadge(t){
  const colors = {1:'info',2:'primary',3:'warning',4:'danger',7:'neutral'};
  return `<span class="badge ${colors[t]||'neutral'} t-small">${ATTR_TYPES[t]||t}</span>`;
}

function showInLabel(v){ return SHOW_IN_OPTS[v]||v||'—'; }
function useInLabel(v) { return USE_IN_OPTS[v]||v||'—'; }

function getAttrGroupById(id){ return ATTR_GROUPS.find(g=>g.id===id)||null; }

/* ================================================================ ATTRIBUTE GROUPS */

let agSearch = '';

function renderAttrGroupsTable(){
  const tbody = document.getElementById('attrGroupsBody');
  if(!tbody) return;
  let rows = [...ATTR_GROUPS];
  if(agSearch) rows = rows.filter(g=>g.title.includes(agSearch));
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="5"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>گروهی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((g,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${g.title}</b></td>
    <td class="mono t-small">${faNum(g.priority)}</td>
    <td class="mono t-small">${faNum(g.cellCount)}</td>
    <td class="muted-cell mono t-small">${g.createdAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openAttrGroupModal(${g.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteAttrGroup(${g.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`).join('');
  if(window.lucide) lucide.createIcons();
}

function openAttrGroupModal(id){
  const g = id ? ATTR_GROUPS.find(x=>x.id===id) : null;
  document.getElementById('agModalTitle').textContent = g ? 'ویرایش گروه فیلد' : 'افزودن گروه فیلد';
  document.getElementById('agId').value = g ? g.id : '';
  document.getElementById('agTitle').value = g ? g.title : '';
  document.getElementById('agPriority').value = g ? g.priority : '';
  document.getElementById('agCellCount').value = g ? g.cellCount : '2';
  openModal('attrGroupModal');
}

function saveAttrGroup(){
  const id = parseInt(document.getElementById('agId').value)||0;
  const title = document.getElementById('agTitle').value.trim();
  const priority = parseInt(document.getElementById('agPriority').value)||0;
  const cellCount = parseInt(document.getElementById('agCellCount').value)||2;
  if(!title){ toast('نام گروه الزامی است','error'); return; }
  if(id){
    const g = ATTR_GROUPS.find(x=>x.id===id);
    Object.assign(g,{title,priority,cellCount});
    toast('گروه فیلد ویرایش شد','success');
  } else {
    const newId = Math.max(0,...ATTR_GROUPS.map(g=>g.id))+1;
    ATTR_GROUPS.push({id:newId,title,priority,cellCount,createdAt:'۱۴۰۴/۰۴/۱۳'});
    toast('گروه فیلد اضافه شد','success');
  }
  closeModal('attrGroupModal');
  renderAttrGroupsTable();
}

function deleteAttrGroup(id){
  confirmDialog('آیا از حذف این گروه مطمئن هستید؟',()=>{
    const i = ATTR_GROUPS.findIndex(g=>g.id===id);
    if(i>-1){ ATTR_GROUPS.splice(i,1); renderAttrGroupsTable(); toast('گروه حذف شد','success'); }
  });
}

/* ================================================================ ATTRIBUTES */

let attrSearch = '', attrGroupFilter = '', attrTypeFilter = '';

function renderAttributesTable(){
  const tbody = document.getElementById('attributesBody');
  if(!tbody) return;
  let rows = [...ATTRIBUTES];
  if(attrSearch) rows = rows.filter(a=>a.title.includes(attrSearch)||a.name.includes(attrSearch));
  if(attrGroupFilter) rows = rows.filter(a=>a.groupId===parseInt(attrGroupFilter));
  if(attrTypeFilter) rows = rows.filter(a=>a.type===parseInt(attrTypeFilter));
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="9"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>شاخصی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((a,i)=>{
    const g = getAttrGroupById(a.groupId);
    const cats = [a.showAdvertise?'آگهی':'', a.showDemand?'درخواست':''].filter(Boolean).join(' + ') || '—';
    return `<tr>
      <td class="mono t-small">${faNum(a.priority)}</td>
      <td><b>${a.title}</b><div class="t-caption muted-cell mono">${a.name}</div></td>
      <td>${attrTypeBadge(a.type)}</td>
      <td class="t-small">${g?g.title:'—'}</td>
      <td class="t-small">${cats}</td>
      <td class="t-small">${showInLabel(a.showIn)}</td>
      <td>${yesNoBadge(a.required)}</td>
      <td>${yesNoBadge(a.isPublic)}</td>
      <td><div class="row-actions">
        <button class="act-i edit" title="ویرایش" onclick="location.href='attribute-form.html?id=${a.id}'"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteAttribute(${a.id})"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join('');
  if(window.lucide) lucide.createIcons();
}

function deleteAttribute(id){
  confirmDialog('آیا از حذف این شاخص مطمئن هستید؟',()=>{
    const i = ATTRIBUTES.findIndex(a=>a.id===id);
    if(i>-1){ ATTRIBUTES.splice(i,1); renderAttributesTable(); toast('شاخص حذف شد','success'); }
  });
}

/* ================================================================ ATTRIBUTE FORM PAGE */

function initAttrFormPage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'))||0;
  const a = id ? ATTRIBUTES.find(x=>x.id===id) : null;
  const titleEl = document.getElementById('attrFormTitle');
  if(titleEl) titleEl.textContent = a ? 'ویرایش شاخص' : 'افزودن شاخص';
  document.getElementById('afId').value = a ? a.id : '';
  document.getElementById('afTitle').value = a ? a.title : '';
  document.getElementById('afName').value = a ? a.name : '';
  document.getElementById('afHint').value = a ? (a.hint||'') : '';
  document.getElementById('afType').value = a ? a.type : 1;
  document.getElementById('afPriority').value = a ? a.priority : '';
  document.getElementById('afWeight').value = a ? a.weight : '1';
  document.getElementById('afRequired').value = a ? (a.required?'1':'0') : '0';
  document.getElementById('afIsPublic').value = a ? (a.isPublic?'1':'0') : '1';
  document.getElementById('afShowIcon').value = a ? (a.showIcon?'1':'0') : '0';
  document.getElementById('afIsHorizontal').value = a ? (a.isHorizontal?'1':'0') : '0';
  document.getElementById('afShowIn').value = a ? a.showIn : 'both';
  document.getElementById('afUseIn').value = a ? a.useIn : 'both';
  document.getElementById('afShowAdvertise').checked = a ? a.showAdvertise : true;
  document.getElementById('afShowDemand').checked = a ? a.showDemand : true;
  // Group dropdown
  const gsel = document.getElementById('afGroupId');
  gsel.innerHTML = ATTR_GROUPS.map(g=>`<option value="${g.id}" ${a&&a.groupId===g.id?'selected':''}>${g.title}</option>`).join('');
  afOnTypeChange(a ? a.type : 1, a);
  afOnShowIconChange(a ? (a.showIcon?'1':'0') : '0');
  if(window.lucide) lucide.createIcons();
}

function afOnTypeChange(type, data){
  const t = parseInt(type);
  const gisRow = document.getElementById('afGisRow');
  const guildRow = document.getElementById('afGuildRow');
  if(gisRow) gisRow.style.display = t===4 ? '' : 'none';
  if(guildRow) guildRow.style.display = t===7 ? '' : 'none';
  if(t===7 && data){
    const gsel = document.getElementById('afGuildId');
    if(gsel) gsel.innerHTML = GUILDS.map(g=>`<option value="${g.id}" ${data.guildId===g.id?'selected':''}>${g.title}</option>`).join('');
  } else if(t===7) {
    const gsel = document.getElementById('afGuildId');
    if(gsel) gsel.innerHTML = GUILDS.map(g=>`<option value="${g.id}">${g.title}</option>`).join('');
  }
}

function afOnShowIconChange(v){
  const row = document.getElementById('afIconRow');
  if(row) row.style.display = v==='1' ? '' : 'none';
}

function saveAttrPage(){
  const id = parseInt(document.getElementById('afId').value)||0;
  const title = document.getElementById('afTitle').value.trim();
  const name = document.getElementById('afName').value.trim();
  const hint = document.getElementById('afHint').value.trim();
  const type = parseInt(document.getElementById('afType').value);
  const groupId = parseInt(document.getElementById('afGroupId').value);
  const priority = parseInt(document.getElementById('afPriority').value)||0;
  const weight = parseFloat(document.getElementById('afWeight').value)||1;
  const required = document.getElementById('afRequired').value==='1';
  const isPublic = document.getElementById('afIsPublic').value==='1';
  const showIcon = document.getElementById('afShowIcon').value==='1';
  const isHorizontal = document.getElementById('afIsHorizontal').value==='1';
  const showIn = document.getElementById('afShowIn').value;
  const useIn = document.getElementById('afUseIn').value;
  const showAdvertise = document.getElementById('afShowAdvertise').checked;
  const showDemand = document.getElementById('afShowDemand').checked;
  if(!title||!name){ toast('نام فارسی و کلید انگلیسی الزامی هستند','error'); return; }
  const guildId = type===7 ? parseInt(document.getElementById('afGuildId')?.value)||null : null;
  const gisLayerId = type===4 ? (document.getElementById('afGisLayerId')?.value||null) : null;
  if(id){
    const a = ATTRIBUTES.find(x=>x.id===id);
    Object.assign(a,{title,hint,type,groupId,priority,weight,required,isPublic,showIcon,isHorizontal,showIn,useIn,showAdvertise,showDemand,guildId,gisLayerId});
    toast('شاخص ویرایش شد','success');
  } else {
    const newId = Math.max(0,...ATTRIBUTES.map(x=>x.id))+1;
    ATTRIBUTES.push({id:newId,title,name,hint,type,groupId,priority,weight,required,isPublic,showIcon,isHorizontal,showIn,useIn,showAdvertise,showDemand,guildId,gisLayerId,createdAt:'۱۴۰۴/۰۴/۱۳'});
    toast('شاخص جدید اضافه شد','success');
  }
  setTimeout(()=>{ location.href='attributes.html'; }, 900);
}

/* ================================================================ REGIONS */

let regionTab = 1, regionSearch = '';

function renderRegionsTable(){
  const tbody = document.getElementById('regionsBody');
  if(!tbody) return;
  const rt = REGION_TYPES[regionTab];
  if(!rt) return;
  let rows = [...rt.data];
  if(regionSearch) rows = rows.filter(r=>r.name.includes(regionSearch));
  // Update tab buttons
  document.querySelectorAll('.region-tab').forEach(btn=>{
    btn.classList.toggle('active', parseInt(btn.dataset.tab)===regionTab);
  });
  const hasParent = !!rt.parentType;
  const thead = document.getElementById('regionsHead');
  if(thead) thead.innerHTML = `<tr>
    <th style="width:48px">ردیف</th>
    ${hasParent ? `<th>${rt.parentLabel}</th>` : ''}
    <th>نام ${rt.label}</th>
    <th>شناسه GIS</th>
    <th style="width:100px">عملیات</th>
  </tr>`;
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="${hasParent?5:4}"><div class="empty"><div class="e-ic"><i data-lucide="map-pin"></i></div><h4>${rt.label}ی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((r,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    ${hasParent ? `<td class="t-small">${r.parentName||'—'}</td>` : ''}
    <td><b>${r.name}</b></td>
    <td class="mono t-small muted-cell">${r.gisId||'—'}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openRegionModal(${regionTab},${r.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteRegion(${regionTab},${r.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`).join('');
  if(window.lucide) lucide.createIcons();
}

function switchRegionTab(t){
  regionTab = t;
  regionSearch = '';
  const si = document.getElementById('regionSearchInput');
  if(si) si.value = '';
  renderRegionsTable();
}

function openRegionModal(tab, id){
  const rt = REGION_TYPES[tab||regionTab];
  const r = id ? rt.data.find(x=>x.id===id) : null;
  document.getElementById('regionModalTitle').textContent = r ? `ویرایش ${rt.label}` : `افزودن ${rt.label}`;
  document.getElementById('regionId').value = r ? r.id : '';
  document.getElementById('regionTabVal').value = tab||regionTab;
  document.getElementById('regionName').value = r ? r.name : '';
  document.getElementById('regionGisId').value = r ? (r.gisId||'') : '';
  const parentRow = document.getElementById('regionParentRow');
  if(parentRow){
    const parentTab = rt.parentType;
    if(parentTab){
      parentRow.style.display = '';
      const label = document.getElementById('regionParentLabel');
      if(label) label.textContent = rt.parentLabel;
      const sel = document.getElementById('regionParentId');
      const parentData = REGION_TYPES[parentTab]?.data||[];
      sel.innerHTML = `<option value="">انتخاب کنید</option>`+parentData.map(p=>`<option value="${p.id}" ${r&&r.parentId===p.id?'selected':''}>${p.name}</option>`).join('');
    } else {
      parentRow.style.display = 'none';
    }
  }
  openModal('regionModal');
}

function saveRegion(){
  const tab = parseInt(document.getElementById('regionTabVal').value)||regionTab;
  const rt = REGION_TYPES[tab];
  const id = parseInt(document.getElementById('regionId').value)||0;
  const name = document.getElementById('regionName').value.trim();
  const gisId = document.getElementById('regionGisId').value.trim();
  if(!name){ toast('نام الزامی است','error'); return; }
  const parentId = parseInt(document.getElementById('regionParentId')?.value)||null;
  const parentName = parentId ? REGION_TYPES[rt.parentType]?.data.find(x=>x.id===parentId)?.name||'' : null;
  if(id){
    const r = rt.data.find(x=>x.id===id);
    Object.assign(r,{name,gisId,parentId,parentName});
    toast(`${rt.label} ویرایش شد`,'success');
  } else {
    const newId = Math.max(0,...rt.data.map(x=>x.id))+1;
    rt.data.push({id:newId,name,gisId,parentId,parentName});
    toast(`${rt.label} اضافه شد`,'success');
  }
  closeModal('regionModal');
  renderRegionsTable();
}

function deleteRegion(tab, id){
  const rt = REGION_TYPES[tab||regionTab];
  confirmDialog(`آیا از حذف این ${rt.label} مطمئن هستید؟`,()=>{
    const i = rt.data.findIndex(r=>r.id===id);
    if(i>-1){ rt.data.splice(i,1); renderRegionsTable(); toast(`${rt.label} حذف شد`,'success'); }
  });
}

/* ================================================================ GUILDS */

let guildSearch = '';

function renderGuildsTable(){
  const tbody = document.getElementById('guildsBody');
  if(!tbody) return;
  let rows = [...GUILDS];
  if(guildSearch) rows = rows.filter(g=>g.title.includes(guildSearch));
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>گروه صنفی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((g,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${g.title}</b></td>
    <td class="mono t-small">${priceLabel(g.price)}</td>
    <td class="mono t-small">${g.coefficient}</td>
    <td>${yesNoBadge(g.showInRating)}</td>
    <td class="muted-cell mono t-small">${g.createdAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openGuildModal(${g.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteGuild(${g.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`).join('');
  if(window.lucide) lucide.createIcons();
}

function openGuildModal(id){
  const g = id ? GUILDS.find(x=>x.id===id) : null;
  document.getElementById('guildModalTitle').textContent = g ? 'ویرایش گروه صنفی' : 'افزودن گروه صنفی';
  document.getElementById('guildId').value = g ? g.id : '';
  document.getElementById('guildTitle').value = g ? g.title : '';
  document.getElementById('guildPrice').value = g ? g.price : '';
  document.getElementById('guildCoefficient').value = g ? g.coefficient : '1';
  document.getElementById('guildShowInRating').value = g ? (g.showInRating?'1':'0') : '0';
  openModal('guildModal');
}

function saveGuild(){
  const id = parseInt(document.getElementById('guildId').value)||0;
  const title = document.getElementById('guildTitle').value.trim();
  const price = parseInt(document.getElementById('guildPrice').value)||0;
  const coefficient = parseFloat(document.getElementById('guildCoefficient').value)||1;
  const showInRating = document.getElementById('guildShowInRating').value==='1';
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){
    const g = GUILDS.find(x=>x.id===id);
    Object.assign(g,{title,price,coefficient,showInRating});
    toast('گروه صنفی ویرایش شد','success');
  } else {
    const newId = Math.max(0,...GUILDS.map(g=>g.id))+1;
    GUILDS.push({id:newId,title,price,coefficient,showInRating,image:false,createdAt:'۱۴۰۴/۰۴/۱۳'});
    toast('گروه صنفی اضافه شد','success');
  }
  closeModal('guildModal');
  renderGuildsTable();
}

function deleteGuild(id){
  confirmDialog('آیا از حذف این گروه صنفی مطمئن هستید؟',()=>{
    const i = GUILDS.findIndex(g=>g.id===id);
    if(i>-1){ GUILDS.splice(i,1); renderGuildsTable(); toast('گروه صنفی حذف شد','success'); }
  });
}

/* ================================================================ BASE SETTINGS */

function renderBaseSettings(){
  const body = document.getElementById('baseSettingsBody');
  if(!body) return;
  body.innerHTML = BASE_SETTINGS.map(s=>`
    <div class="bs-row">
      <label class="bs-label">${s.label}</label>
      <div class="bs-key muted-cell mono t-small">${s.key}</div>
      <input class="bs-input" type="${s.type===2?'number':'text'}" id="bs_${s.key}" value="${s.value}" placeholder="${s.type===2?'عدد':'متن'}" ${s.type===2?'':'dir="ltr"'}/>
    </div>`).join('');
}

function saveBaseSettings(){
  BASE_SETTINGS.forEach(s=>{
    const el = document.getElementById('bs_'+s.key);
    if(el) s.value = el.value;
  });
  toast('تنظیمات ذخیره شد','success');
}

/* ================================================================ SUBSCRIPTION PRICE */

let subTab = 'base';

function switchSubTab(t){
  subTab = t;
  document.querySelectorAll('.sub-tab-btn').forEach(b=>b.classList.toggle('active', b.dataset.tab===t));
  document.getElementById('subBasePanel').style.display = t==='base' ? '' : 'none';
  document.getElementById('subMonthsPanel').style.display = t==='months' ? '' : 'none';
}

function renderSubPrices(){
  const baseBody = document.getElementById('subBaseBody');
  const monthBody = document.getElementById('subMonthsBody');
  if(baseBody) baseBody.innerHTML = SUB_PRICES_BASE.map(s=>`
    <div class="sub-row">
      <label class="sub-label">${s.label}</label>
      <div class="sub-input-wrap">
        <input type="number" id="sub_${s.key}" value="${s.value}" class="sub-input" dir="ltr"/>
        <span class="sub-unit muted-cell t-small">تومان</span>
      </div>
    </div>`).join('');
  if(monthBody) monthBody.innerHTML = SUB_PRICES_MONTHS.map(s=>`
    <div class="sub-row">
      <label class="sub-label">${s.label}</label>
      <div class="sub-input-wrap">
        <input type="number" id="sub_${s.key}" value="${s.value}" class="sub-input" min="0" max="100" dir="ltr"/>
        <span class="sub-unit muted-cell t-small">درصد</span>
      </div>
    </div>`).join('');
}

function saveSubPrices(){
  const arr = subTab==='base' ? SUB_PRICES_BASE : SUB_PRICES_MONTHS;
  arr.forEach(s=>{
    const el = document.getElementById('sub_'+s.key);
    if(el) s.value = parseFloat(el.value)||0;
  });
  toast('مبالغ ذخیره شد','success');
}

/* ================================================================ SIMPLE CRUD (MAP_CATS, AD_TYPES, USER_TYPES, PROP_TYPES) */

function _simpleRender(tbodyId, data, colsFn, emptyColspan){
  const tbody = document.getElementById(tbodyId);
  if(!tbody) return;
  if(!data.length){
    tbody.innerHTML = `<tr><td colspan="${emptyColspan}"><div class="empty"><div class="e-ic"><i data-lucide="inbox"></i></div><h4>موردی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = data.map((item,i)=>colsFn(item,i)).join('');
  if(window.lucide) lucide.createIcons();
}

// MAP_CATS
let mcSearch = '';
function renderMapCatsTable(){
  let rows = [...MAP_CATS];
  if(mcSearch) rows = rows.filter(r=>r.title.includes(mcSearch));
  _simpleRender('mapCatsBody', rows, (r,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${r.title}</b></td>
    <td class="muted-cell mono t-small">${r.createdAt}</td>
    <td class="muted-cell mono t-small">${r.updatedAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openMapCatModal(${r.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteMapCat(${r.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`, 5);
}
function openMapCatModal(id){
  const r = id ? MAP_CATS.find(x=>x.id===id) : null;
  document.getElementById('mcModalTitle').textContent = r ? 'ویرایش دسته نقشه' : 'افزودن دسته نقشه';
  document.getElementById('mcId').value = r ? r.id : '';
  document.getElementById('mcTitle').value = r ? r.title : '';
  openModal('mapCatModal');
}
function saveMapCat(){
  const id = parseInt(document.getElementById('mcId').value)||0;
  const title = document.getElementById('mcTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=MAP_CATS.find(x=>x.id===id); r.title=title; r.updatedAt='۱۴۰۴/۰۴/۱۳'; toast('ویرایش شد','success'); }
  else { MAP_CATS.push({id:Math.max(0,...MAP_CATS.map(x=>x.id))+1,title,createdAt:'۱۴۰۴/۰۴/۱۳',updatedAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  closeModal('mapCatModal'); renderMapCatsTable();
}
function deleteMapCat(id){ confirmDialog('حذف شود؟',()=>{ MAP_CATS.splice(MAP_CATS.findIndex(x=>x.id===id),1); renderMapCatsTable(); toast('حذف شد','success'); }); }

// AD_TYPES
let atSearch2 = '';
function renderAdTypesTable(){
  let rows = [...AD_TYPES]; if(atSearch2) rows=rows.filter(r=>r.title.includes(atSearch2));
  _simpleRender('adTypesBody', rows, (r,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${r.title}</b></td>
    <td class="muted-cell mono t-small">${r.createdAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openAdTypeModal(${r.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteAdType(${r.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`, 4);
}
function openAdTypeModal(id){
  const r = id ? AD_TYPES.find(x=>x.id===id) : null;
  document.getElementById('atModalTitle').textContent = r ? 'ویرایش نوع آگهی' : 'افزودن نوع آگهی';
  document.getElementById('atId').value = r ? r.id : '';
  document.getElementById('atTitle').value = r ? r.title : '';
  openModal('adTypeModal');
}
function saveAdType(){
  const id = parseInt(document.getElementById('atId').value)||0;
  const title = document.getElementById('atTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ AD_TYPES.find(x=>x.id===id).title=title; toast('ویرایش شد','success'); }
  else { AD_TYPES.push({id:Math.max(0,...AD_TYPES.map(x=>x.id))+1,title,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  closeModal('adTypeModal'); renderAdTypesTable();
}
function deleteAdType(id){ confirmDialog('حذف شود؟',()=>{ AD_TYPES.splice(AD_TYPES.findIndex(x=>x.id===id),1); renderAdTypesTable(); toast('حذف شد','success'); }); }

// USER_TYPES
let utSearch = '';
function renderUserTypesTable(){
  let rows = [...USER_TYPES]; if(utSearch) rows=rows.filter(r=>r.title.includes(utSearch));
  _simpleRender('userTypesBody', rows, (r,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${r.title}</b></td>
    <td class="mono t-small">${faNum(r.priority)}</td>
    <td class="muted-cell mono t-small">${r.createdAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openUserTypeModal(${r.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteUserType(${r.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`, 5);
}
function openUserTypeModal(id){
  const r = id ? USER_TYPES.find(x=>x.id===id) : null;
  document.getElementById('utModalTitle').textContent = r ? 'ویرایش نوع کاربری' : 'افزودن نوع کاربری';
  document.getElementById('utId').value = r ? r.id : '';
  document.getElementById('utTitle').value = r ? r.title : '';
  document.getElementById('utPriority').value = r ? r.priority : '';
  openModal('userTypeModal');
}
function saveUserType(){
  const id = parseInt(document.getElementById('utId').value)||0;
  const title = document.getElementById('utTitle').value.trim();
  const priority = parseInt(document.getElementById('utPriority').value)||0;
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=USER_TYPES.find(x=>x.id===id); r.title=title; r.priority=priority; toast('ویرایش شد','success'); }
  else { USER_TYPES.push({id:Math.max(0,...USER_TYPES.map(x=>x.id))+1,title,priority,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  closeModal('userTypeModal'); renderUserTypesTable();
}
function deleteUserType(id){ confirmDialog('حذف شود؟',()=>{ USER_TYPES.splice(USER_TYPES.findIndex(x=>x.id===id),1); renderUserTypesTable(); toast('حذف شد','success'); }); }

// PROPERTY_TYPES
let ptSearch = '';
function renderPropTypesTable(){
  let rows = [...PROPERTY_TYPES]; if(ptSearch) rows=rows.filter(r=>r.title.includes(ptSearch));
  _simpleRender('propTypesBody', rows, (r,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${r.title}</b></td>
    <td class="mono t-small">${faNum(r.priority)}</td>
    <td class="muted-cell mono t-small">${r.createdAt}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openPropTypeModal(${r.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deletePropType(${r.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`, 5);
}
function openPropTypeModal(id){
  const r = id ? PROPERTY_TYPES.find(x=>x.id===id) : null;
  document.getElementById('ptModalTitle').textContent = r ? 'ویرایش نوع ملک' : 'افزودن نوع ملک';
  document.getElementById('ptId').value = r ? r.id : '';
  document.getElementById('ptTitle').value = r ? r.title : '';
  document.getElementById('ptPriority').value = r ? r.priority : '';
  openModal('propTypeModal');
}
function savePropType(){
  const id = parseInt(document.getElementById('ptId').value)||0;
  const title = document.getElementById('ptTitle').value.trim();
  const priority = parseInt(document.getElementById('ptPriority').value)||0;
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=PROPERTY_TYPES.find(x=>x.id===id); r.title=title; r.priority=priority; toast('ویرایش شد','success'); }
  else { PROPERTY_TYPES.push({id:Math.max(0,...PROPERTY_TYPES.map(x=>x.id))+1,title,priority,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  closeModal('propTypeModal'); renderPropTypesTable();
}
function deletePropType(id){ confirmDialog('حذف شود؟',()=>{ PROPERTY_TYPES.splice(PROPERTY_TYPES.findIndex(x=>x.id===id),1); renderPropTypesTable(); toast('حذف شد','success'); }); }

/* ================================================================ AD/REQUEST GROUPS (Tree) */

const _treeExpanded = {};

function renderGroupTree(data, containerId, entity){
  const cont = document.getElementById(containerId);
  if(!cont) return;
  cont.innerHTML = data.map(root=> renderTreeNode(root, entity, 0)).join('');
  if(window.lucide) lucide.createIcons();
}

function renderTreeNode(node, entity, depth){
  const key = entity+'-'+node.id;
  const open = _treeExpanded[key]!==false;
  const hasChildren = node.children && node.children.length;
  const indent = depth * 24;
  const levelLabel = depth===0 ? 'نوع آگهی' : depth===1 ? 'نوع کاربری' : 'نوع ملک';
  const levelIcon = depth===0 ? 'tag' : depth===1 ? 'user' : 'home';
  const childrenHtml = (hasChildren && open) ? `<div class="tree-children">${node.children.map(c=>renderTreeNode(c,entity,depth+1)).join('')}</div>` : '';
  return `<div class="tree-node">
    <div class="tree-row" style="padding-right:${indent}px">
      ${hasChildren ? `<button class="tree-toggle" onclick="toggleTreeNode('${key}','${entity}')" title="${open?'بستن':'بازکردن'}">${open?'▼':'▶'}</button>` : '<span class="tree-leaf-dot"></span>'}
      <i data-lucide="${levelIcon}" class="tree-ico"></i>
      <span class="tree-name">${node.title}</span>
      ${node.createdAt ? `<span class="tree-date muted-cell t-small">${node.createdAt}</span>` : ''}
      <div class="tree-actions">
        ${depth < 2 ? `<button class="act-i" title="افزودن زیرگروه" onclick="openTreeAddModal('${entity}',${node.id},${depth+1})" style="color:var(--primary)"><i data-lucide="plus"></i></button>` : ''}
        <button class="act-i edit" title="ویرایش" onclick="openTreeEditModal('${entity}',${node.id},${depth})"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteTreeNode('${entity}',${JSON.stringify(node.id)},${depth})"><i data-lucide="trash-2"></i></button>
      </div>
    </div>
    ${childrenHtml}
  </div>`;
}

function toggleTreeNode(key, entity){
  _treeExpanded[key] = _treeExpanded[key]===false ? true : false;
  const data = entity==='ad' ? AD_GROUPS : REQUEST_GROUPS;
  const containerId = entity==='ad' ? 'adGroupsTree' : 'reqGroupsTree';
  renderGroupTree(data, containerId, entity);
}

function openTreeAddModal(entity, parentId, depth){
  const levelLabel = depth===1 ? 'نوع کاربری' : depth===2 ? 'نوع ملک' : 'آیتم';
  document.getElementById('treeModalTitle').textContent = `افزودن ${levelLabel}`;
  document.getElementById('treeEntity').value = entity;
  document.getElementById('treeParentId').value = parentId;
  document.getElementById('treeDepth').value = depth;
  document.getElementById('treeId').value = '';
  document.getElementById('treeTitle').value = '';
  openModal('treeModal');
}

function openTreeEditModal(entity, id, depth){
  const data = entity==='ad' ? AD_GROUPS : REQUEST_GROUPS;
  const node = findTreeNode(data, id);
  const levelLabel = depth===0 ? 'نوع آگهی' : depth===1 ? 'نوع کاربری' : 'نوع ملک';
  document.getElementById('treeModalTitle').textContent = `ویرایش ${levelLabel}`;
  document.getElementById('treeEntity').value = entity;
  document.getElementById('treeParentId').value = '';
  document.getElementById('treeDepth').value = depth;
  document.getElementById('treeId').value = id;
  document.getElementById('treeTitle').value = node ? node.title : '';
  openModal('treeModal');
}

function findTreeNode(data, id){
  for(const n of data){
    if(n.id===id) return n;
    if(n.children){ const found=findTreeNode(n.children,id); if(found) return found; }
  }
  return null;
}

function saveTreeNode(){
  const entity = document.getElementById('treeEntity').value;
  const id = parseInt(document.getElementById('treeId').value)||0;
  const parentId = parseInt(document.getElementById('treeParentId').value)||0;
  const depth = parseInt(document.getElementById('treeDepth').value)||0;
  const title = document.getElementById('treeTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  const data = entity==='ad' ? AD_GROUPS : REQUEST_GROUPS;
  if(id){
    const node = findTreeNode(data, id);
    if(node) node.title = title;
    toast('ویرایش شد','success');
  } else {
    const newId = Date.now();
    const newNode = {id:newId, title, children: depth<2?[]:undefined};
    if(depth===0){ data.push({...newNode, createdAt:'۱۴۰۴/۰۴/۱۳', children:[]}); }
    else { const parent = findTreeNode(data, parentId); if(parent){ if(!parent.children) parent.children=[]; parent.children.push(newNode); } }
    toast('اضافه شد','success');
  }
  closeModal('treeModal');
  const containerId = entity==='ad' ? 'adGroupsTree' : 'reqGroupsTree';
  renderGroupTree(data, containerId, entity);
}

function deleteTreeNode(entity, id, depth){
  confirmDialog('آیا از حذف این مورد مطمئن هستید؟',()=>{
    const data = entity==='ad' ? AD_GROUPS : REQUEST_GROUPS;
    const removed = removeTreeNode(data, id);
    if(removed) toast('حذف شد','success');
    const containerId = entity==='ad' ? 'adGroupsTree' : 'reqGroupsTree';
    renderGroupTree(data, containerId, entity);
  });
}

function removeTreeNode(data, id){
  for(let i=0;i<data.length;i++){
    if(data[i].id===id){ data.splice(i,1); return true; }
    if(data[i].children && removeTreeNode(data[i].children,id)) return true;
  }
  return false;
}

/* ================================================================ INIT */
document.addEventListener('DOMContentLoaded',()=>{

  /* Attribute Groups page */
  if(document.getElementById('attrGroupsBody')){
    renderAttrGroupsTable();
    const si = document.getElementById('agSearchInput');
    if(si) si.addEventListener('input',e=>{ agSearch=e.target.value; renderAttrGroupsTable(); document.getElementById('agSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Attributes page */
  if(document.getElementById('attributesBody')){
    renderAttributesTable();
    const si = document.getElementById('attrSearchInput');
    if(si) si.addEventListener('input',e=>{ attrSearch=e.target.value; renderAttributesTable(); document.getElementById('attrSearchBox').classList.toggle('has-val',!!e.target.value); });
    const gf = document.getElementById('attrGroupFilter');
    if(gf){ gf.innerHTML=`<option value="">همه گروه‌ها</option>`+ATTR_GROUPS.map(g=>`<option value="${g.id}">${g.title}</option>`).join(''); gf.addEventListener('change',e=>{attrGroupFilter=e.target.value;renderAttributesTable();}); }
    const tf = document.getElementById('attrTypeFilter');
    if(tf){ tf.addEventListener('change',e=>{attrTypeFilter=e.target.value;renderAttributesTable();}); }
  }

  /* Attribute form page */
  if(document.getElementById('attrFormTitle')) initAttrFormPage();

  /* Regions page */
  if(document.getElementById('regionsBody')){
    renderRegionsTable();
    const si = document.getElementById('regionSearchInput');
    if(si) si.addEventListener('input',e=>{ regionSearch=e.target.value; renderRegionsTable(); document.getElementById('regionSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Guilds page */
  if(document.getElementById('guildsBody')){
    renderGuildsTable();
    const si = document.getElementById('guildSearchInput');
    if(si) si.addEventListener('input',e=>{ guildSearch=e.target.value; renderGuildsTable(); document.getElementById('guildSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Base settings page */
  if(document.getElementById('baseSettingsBody')) renderBaseSettings();

  /* Subscription price page */
  if(document.getElementById('subBaseBody')){ renderSubPrices(); switchSubTab('base'); }

  /* Map categories page */
  if(document.getElementById('mapCatsBody')){
    renderMapCatsTable();
    const si = document.getElementById('mcSearchInput');
    if(si) si.addEventListener('input',e=>{ mcSearch=e.target.value; renderMapCatsTable(); document.getElementById('mcSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Ad types page */
  if(document.getElementById('adTypesBody')){
    renderAdTypesTable();
    const si = document.getElementById('atSearchInput2');
    if(si) si.addEventListener('input',e=>{ atSearch2=e.target.value; renderAdTypesTable(); document.getElementById('atSearchBox2').classList.toggle('has-val',!!e.target.value); });
  }

  /* User types page */
  if(document.getElementById('userTypesBody')){
    renderUserTypesTable();
    const si = document.getElementById('utSearchInput');
    if(si) si.addEventListener('input',e=>{ utSearch=e.target.value; renderUserTypesTable(); document.getElementById('utSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Property types page */
  if(document.getElementById('propTypesBody')){
    renderPropTypesTable();
    const si = document.getElementById('ptSearchInput');
    if(si) si.addEventListener('input',e=>{ ptSearch=e.target.value; renderPropTypesTable(); document.getElementById('ptSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* Ad groups tree */
  if(document.getElementById('adGroupsTree')) renderGroupTree(AD_GROUPS,'adGroupsTree','ad');

  /* Request groups tree */
  if(document.getElementById('reqGroupsTree')) renderGroupTree(REQUEST_GROUPS,'reqGroupsTree','req');
});
