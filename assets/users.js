/* ============================================================
   users.js — User Management module
   Covers: GROUPS, ROLES, PERMISSIONS, PERSONS, USERS, SYS_USERS
   All data + rendering + interactions for all 5 pages.
   ============================================================ */

/* ================================================================ DATA */

const GROUPS = [
  { id:1, name:'admin',   persianName:'مدیران سامانه' },
  { id:2, name:'agency',  persianName:'آژانس‌های املاک' },
  { id:3, name:'builder', persianName:'سازندگان' },
  { id:4, name:'public',  persianName:'کاربران عمومی' },
  { id:5, name:'support', persianName:'پشتیبانی' },
];

const ROLES = [
  { id:1, name:'super_admin',    persianName:'ادمین ارشد',       groupId:1 },
  { id:2, name:'content_editor', persianName:'ویراستار محتوا',   groupId:1 },
  { id:3, name:'agency_owner',   persianName:'مالک آژانس',       groupId:2 },
  { id:4, name:'agent',          persianName:'مشاور املاک',      groupId:2 },
  { id:5, name:'builder_owner',  persianName:'مدیر ساخت',       groupId:3 },
  { id:6, name:'citizen',        persianName:'کاربر مردمی',      groupId:4 },
  { id:7, name:'support_agent',  persianName:'کارشناس پشتیبانی',groupId:5 },
  { id:8, name:'supervisor',     persianName:'ناظر',             groupId:1 },
];

const ALL_PERMISSIONS = [
  { id:'general_content',              label:'محتوای عمومی',             cat:'محتوا' },
  { id:'user_dashboard',               label:'داشبورد کاربران',          cat:'کاربران' },
  { id:'setting_base',                 label:'تنظیمات پایه',             cat:'تنظیمات' },
  { id:'customer_show',                label:'نمایش مشتریان',            cat:'کاربران' },
  { id:'aghance_dashboard',            label:'داشبورد آژانس‌ها',         cat:'آژانس' },
  { id:'list_dashboard_advertise',     label:'لیست آگهی‌ها',             cat:'آگهی‌ها' },
  { id:'add_dashboard_advertise',      label:'افزودن آگهی',              cat:'آگهی‌ها' },
  { id:'update_dashboard_advertise',   label:'ویرایش آگهی',             cat:'آگهی‌ها' },
  { id:'delete_dashboard_advertise',   label:'حذف آگهی',                cat:'آگهی‌ها' },
  { id:'ladder_dashboard_advertise',   label:'نردبان آگهی',             cat:'آگهی‌ها' },
  { id:'map_show',                     label:'نمایش نقشه',              cat:'نقشه' },
  { id:'discount_dashboard',           label:'داشبورد تخفیفات',         cat:'تنظیمات' },
  { id:'dashboard_supervision',        label:'نظارت و بازرسی',          cat:'نظارت' },
  { id:'list_dashboard_demand',        label:'لیست درخواست‌ها',         cat:'درخواست‌ها' },
  { id:'gis_dashboard',               label:'داشبورد GIS',              cat:'نقشه' },
];

const ROLE_PERMS = {
  1: ALL_PERMISSIONS.map(p=>p.id), // super_admin: all
  2: ['general_content','list_dashboard_advertise','add_dashboard_advertise','update_dashboard_advertise'],
  3: ['aghance_dashboard','list_dashboard_advertise','add_dashboard_advertise','update_dashboard_advertise','delete_dashboard_advertise','ladder_dashboard_advertise','map_show'],
  4: ['list_dashboard_advertise','add_dashboard_advertise','update_dashboard_advertise','map_show'],
  5: ['list_dashboard_advertise','add_dashboard_advertise','update_dashboard_advertise','map_show','gis_dashboard'],
  6: ['list_dashboard_advertise','map_show'],
  7: ['user_dashboard','customer_show','dashboard_supervision'],
  8: ['user_dashboard','customer_show','list_dashboard_advertise','update_dashboard_advertise','dashboard_supervision','list_dashboard_demand'],
};

const PERSONS = [
  { id:1,  name:'علی',     family:'رضایی',     father:'حسن',    gender:1, nationalCode:'0012345678', birthday:'۱۳۶۰/۰۵/۱۲', mobile1:'09121234567', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۲/۰۳/۱۰' },
  { id:2,  name:'مریم',    family:'احمدی',     father:'محمد',   gender:2, nationalCode:'0087654321', birthday:'۱۳۷۲/۱۱/۲۰', mobile1:'09351112233', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۲/۰۴/۰۵' },
  { id:3,  name:'حسین',    family:'نوری',      father:'علی',    gender:1, nationalCode:'0023456789', birthday:'۱۳۵۸/۰۸/۰۳', mobile1:'09131001100', mobile2:'09131001101', mobile3:'', status:1, avatar:false, createdAt:'۱۴۰۲/۰۵/۱۵' },
  { id:4,  name:'سحر',     family:'کریمی',     father:'رضا',    gender:2, nationalCode:'0034567890', birthday:'۱۳۷۵/۰۳/۲۵', mobile1:'09161234567', mobile2:'', mobile3:'', status:2, avatar:false, createdAt:'۱۴۰۲/۰۶/۲۰' },
  { id:5,  name:'نگار',    family:'موسوی',     father:'سید علی',gender:2, nationalCode:'0045678901', birthday:'۱۳۶۸/۰۷/۱۸', mobile1:'09211001001', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۲/۰۷/۰۸' },
  { id:6,  name:'آرمان',   family:'رستمی',     father:'کریم',   gender:1, nationalCode:'0056789012', birthday:'۱۳۶۲/۱۲/۰۴', mobile1:'09301234500', mobile2:'09301234501', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۲/۰۸/۱۴' },
  { id:7,  name:'فاطمه',   family:'زارعی',     father:'محمود',  gender:2, nationalCode:'0067890123', birthday:'۱۳۷۸/۰۲/۱۱', mobile1:'09361110022', mobile2:'', mobile3:'', status:3, avatar:false, createdAt:'۱۴۰۲/۰۹/۰۲' },
  { id:8,  name:'محمد',    family:'حسینی',     father:'حسین',   gender:1, nationalCode:'0078901234', birthday:'۱۳۶۵/۰۶/۲۸', mobile1:'09121110033', mobile2:'', mobile3:'', status:0, avatar:false, createdAt:'۱۴۰۲/۱۰/۱۸' },
  { id:9,  name:'زهرا',    family:'نجفی',      father:'اکبر',   gender:2, nationalCode:'0089012345', birthday:'۱۳۷۱/۰۴/۱۵', mobile1:'09183334455', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۲/۱۱/۰۵' },
  { id:10, name:'رضا',     family:'مرادی',     father:'عباس',   gender:1, nationalCode:'0090123456', birthday:'۱۳۶۰/۱۰/۳۰', mobile1:'09141115566', mobile2:'09141115567', mobile3:'09141115568', status:1, avatar:false, createdAt:'۱۴۰۳/۰۱/۱۰' },
  { id:11, name:'پریسا',   family:'ابراهیمی',  father:'داوود',  gender:2, nationalCode:'0001234567', birthday:'۱۳۷۶/۰۸/۰۸', mobile1:'09101234560', mobile2:'', mobile3:'', status:2, avatar:true,  createdAt:'۱۴۰۳/۰۲/۲۲' },
  { id:12, name:'امیر',    family:'شریفی',     father:'جواد',   gender:1, nationalCode:'0012340001', birthday:'۱۳۶۴/۰۱/۰۱', mobile1:'09221112233', mobile2:'', mobile3:'', status:1, avatar:false, createdAt:'۱۴۰۳/۰۳/۱۷' },
  { id:13, name:'لیلا',    family:'کاظمی',     father:'سعید',   gender:2, nationalCode:'0012340002', birthday:'۱۳۷۳/۰۹/۰۵', mobile1:'09331113344', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۳/۰۴/۰۱' },
  { id:14, name:'کامران',  family:'صادقی',     father:'منوچهر', gender:1, nationalCode:'0012340003', birthday:'۱۳۶۷/۰۵/۱۹', mobile1:'09181114455', mobile2:'', mobile3:'', status:3, avatar:false, createdAt:'۱۴۰۳/۰۵/۱۴' },
  { id:15, name:'نازنین',  family:'طاهری',     father:'بهرام',  gender:2, nationalCode:'0012340004', birthday:'۱۳۸۰/۱۱/۲۳', mobile1:'09361115566', mobile2:'', mobile3:'', status:1, avatar:true,  createdAt:'۱۴۰۳/۰۶/۰۸' },
];

const USERS = [
  { id:1,  personId:1,  roleId:1, maxMobile:5, loginCount:248, createdAt:'۱۴۰۲/۰۳/۱۵', lastVisit:'۱۴۰۴/۰۳/۰۴', status:1, creator:'سیستم' },
  { id:2,  personId:2,  roleId:6, maxMobile:3, loginCount:42,  createdAt:'۱۴۰۲/۰۴/۱۰', lastVisit:'۱۴۰۴/۰۲/۲۸', status:1, creator:'علی رضایی' },
  { id:3,  personId:3,  roleId:4, maxMobile:2, loginCount:118, createdAt:'۱۴۰۲/۰۵/۲۰', lastVisit:'۱۴۰۴/۰۳/۰۲', status:1, creator:'علی رضایی' },
  { id:4,  personId:4,  roleId:6, maxMobile:1, loginCount:7,   createdAt:'۱۴۰۲/۰۶/۲۵', lastVisit:'۱۴۰۳/۱۲/۱۵', status:2, creator:'علی رضایی' },
  { id:5,  personId:5,  roleId:3, maxMobile:3, loginCount:95,  createdAt:'۱۴۰۲/۰۷/۱۲', lastVisit:'۱۴۰۴/۰۳/۰۱', status:1, creator:'علی رضایی' },
  { id:6,  personId:6,  roleId:4, maxMobile:2, loginCount:201, createdAt:'۱۴۰۲/۰۸/۱۸', lastVisit:'۱۴۰۴/۰۳/۰۳', status:1, creator:'نگار موسوی' },
  { id:7,  personId:7,  roleId:6, maxMobile:1, loginCount:3,   createdAt:'۱۴۰۲/۰۹/۰۵', lastVisit:'۱۴۰۳/۰۱/۱۰', status:3, creator:'علی رضایی' },
  { id:8,  personId:9,  roleId:2, maxMobile:4, loginCount:55,  createdAt:'۱۴۰۲/۱۱/۱۰', lastVisit:'۱۴۰۴/۰۲/۲۵', status:1, creator:'سیستم' },
  { id:9,  personId:10, roleId:4, maxMobile:2, loginCount:144, createdAt:'۱۴۰۳/۰۱/۱۵', lastVisit:'۱۴۰۴/۰۳/۰۴', status:1, creator:'نگار موسوی' },
  { id:10, personId:12, roleId:5, maxMobile:3, loginCount:28,  createdAt:'۱۴۰۳/۰۳/۲۰', lastVisit:'۱۴۰۴/۰۲/۲۰', status:1, creator:'علی رضایی' },
  { id:11, personId:13, roleId:6, maxMobile:1, loginCount:19,  createdAt:'۱۴۰۳/۰۴/۰۵', lastVisit:'۱۴۰۴/۰۱/۳۰', status:1, creator:'علی رضایی' },
  { id:12, personId:15, roleId:8, maxMobile:2, loginCount:67,  createdAt:'۱۴۰۳/۰۶/۱۲', lastVisit:'۱۴۰۴/۰۳/۰۳', status:2, creator:'سیستم' },
];

const SYS_USERS = [
  { id:1, fullName:'مهراد رستمی',    username:'mehrad.rostami',  mobile:'09121000001', roleIds:[1],   locationType:1, locationIds:['تهران','البرز'],        status:1, createdAt:'۱۴۰۱/۰۶/۰۱' },
  { id:2, fullName:'سمانه نادری',    username:'samaneh.naderi',  mobile:'09351000002', roleIds:[2,7], locationType:1, locationIds:['اصفهان'],               status:1, createdAt:'۱۴۰۲/۰۱/۱۵' },
  { id:3, fullName:'بهزاد ایمانی',   username:'behzad.imani',    mobile:'09131000003', roleIds:[8],   locationType:2, locationIds:['تهران','شمیرانات','ری'], status:1, createdAt:'۱۴۰۲/۰۵/۲۰' },
  { id:4, fullName:'الهام قاسمی',    username:'elham.ghasemi',   mobile:'09161000004', roleIds:[7],   locationType:1, locationIds:['خراسان رضوی'],          status:0, createdAt:'۱۴۰۳/۰۲/۱۰' },
  { id:5, fullName:'داریوش صفری',    username:'daryush.safari',  mobile:'09211000005', roleIds:[2,8], locationType:3, locationIds:['لواسان','رودبار'],       status:1, createdAt:'۱۴۰۳/۰۴/۰۵' },
];

const USER_DEVICES = {
  1: [
    { id:'d1a', os:'android', device:'Samsung Galaxy S23',       lastSeen:'۱۴۰۴/۰۳/۰۴ ۱۰:۳۰' },
    { id:'d1b', os:'ios',     device:'iPhone 14 Pro',            lastSeen:'۱۴۰۴/۰۳/۰۲ ۱۸:۰۰' },
  ],
  3: [
    { id:'d3a', os:'android', device:'Xiaomi Redmi Note 12',     lastSeen:'۱۴۰۴/۰۳/۰۲ ۰۹:۱۵' },
  ],
  6: [
    { id:'d6a', os:'android', device:'Samsung Galaxy A54',       lastSeen:'۱۴۰۴/۰۳/۰۳ ۲۲:۱۰' },
    { id:'d6b', os:'web',     device:'Chrome / Windows',         lastSeen:'۱۴۰۴/۰۳/۰۱ ۱۱:۰۰' },
  ],
  9: [
    { id:'d9a', os:'ios',     device:'iPhone 13',                lastSeen:'۱۴۰۴/۰۳/۰۴ ۰۷:۵۵' },
  ],
};

/* ================================================================ PAGINATION STATE */
const PG = { persons:{page:1,per:10}, users:{page:1,per:10}, sys:{page:1,per:10} };
const PERSONS_FILTER = { search:'', gender:'', hasAvatar:'' };
const USERS_FILTER   = { search:'', userGroup:'', roleId:'', createdFrom:'', createdTo:'', visitFrom:'', visitTo:'' };
const USERS_SORT     = { key:null, dir:1 };

/* ================================================================ HELPERS */

function getGroupById(id){ return GROUPS.find(g=>g.id===id)||{persianName:'—',name:'—'}; }
function getRoleById(id){ return ROLES.find(r=>r.id===id)||{persianName:'—',name:'—',groupId:null}; }
function getPersonById(id){ return PERSONS.find(p=>p.id===id)||null; }

function personFullName(p){ return p ? p.name+' '+p.family : '—'; }

const AVATAR_COLORS = ['#7C3AED','#2563EB','#0891B2','#16A34A','#CA8A04','#DC2626'];
function avatarColor(str){
  let h=0; for(let i=0;i<str.length;i++) h=(h*31+str.charCodeAt(i))&0xFFFF;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}
function avatarHTML(p, size){
  if(!p) return `<div class="av-circle" style="width:${size||32}px;height:${size||32}px;background:#94A3B8;color:#fff;font-size:${Math.round((size||32)*0.38)}px">?</div>`;
  const initials = (p.name||'').charAt(0) + (p.family||'').charAt(0);
  const bg = avatarColor(p.name + p.family);
  return `<div class="av-circle" style="width:${size||32}px;height:${size||32}px;background:${bg};color:#fff;font-size:${Math.round((size||32)*0.38)}px">${initials}</div>`;
}

function personStatusBadge(s){
  const m = {0:'neutral نامشخص', 1:'success فعال', 2:'warning غیرفعال', 3:'danger مسدود'};
  const parts = (m[s]||'neutral نامشخص').split(' ');
  return `<span class="badge ${parts[0]}"><span class="dot"></span>${parts[1]}</span>`;
}
function sysUserStatusBadge(s){
  return s===1 ? `<span class="badge success"><span class="dot"></span>فعال</span>` : `<span class="badge warning"><span class="dot"></span>غیرفعال</span>`;
}
function genderBadge(g){
  if(g===1) return `<span class="badge info">مرد</span>`;
  if(g===2) return `<span class="badge" style="background:#FDF2F8;color:#BE185D">زن</span>`;
  return '<span class="badge neutral">—</span>';
}

function paginationHTML(entity, total, pgState){
  const pages = Math.max(1, Math.ceil(total/pgState.per));
  if(pgState.page>pages) pgState.page=pages;
  const start = total ? (pgState.page-1)*pgState.per+1 : 0;
  const end   = Math.min(pgState.page*pgState.per, total);
  let nums='';
  const add=(p)=>{ nums+=`<button class="pg-btn ${p===pgState.page?'active':''}" onclick="${entity}GotoPage(${p})">${faNum(p)}</button>`; };
  const ell=()=> nums+=`<span class="pg-ellipsis">…</span>`;
  if(pages<=7){ for(let p=1;p<=pages;p++) add(p); }
  else{
    add(1);
    if(pgState.page>3) ell();
    for(let p=Math.max(2,pgState.page-1);p<=Math.min(pages-1,pgState.page+1);p++) add(p);
    if(pgState.page<pages-2) ell();
    add(pages);
  }
  return `<div class="pg-left">
    <span>نمایش</span>
    <select onchange="${entity}ChangePerPage(this.value)">
      ${[10,50,100].map(n=>`<option value="${n}" ${pgState.per===n?'selected':''}>${faNum(n)}</option>`).join('')}
    </select>
    <span>از ${faNum(total)} ردیف · ${faNum(start)}–${faNum(end)}</span>
  </div>
  <div class="pg-right">
    <button class="pg-btn" ${pgState.page===1?'disabled':''} onclick="${entity}GotoPage(${pgState.page-1})"><i data-lucide="chevron-right"></i></button>
    ${nums}
    <button class="pg-btn" ${pgState.page===pages?'disabled':''} onclick="${entity}GotoPage(${pgState.page+1})"><i data-lucide="chevron-left"></i></button>
  </div>`;
}

/* ================================================================ GROUPS */
let groupsSearch = '';

function getFilteredGroups(){
  let rows = [...GROUPS];
  if(groupsSearch) rows = rows.filter(g=> g.persianName.includes(groupsSearch)||g.name.toLowerCase().includes(groupsSearch.toLowerCase()));
  return rows;
}

function renderGroupsTable(){
  const tbody = document.getElementById('groupsBody');
  if(!tbody) return;
  const rows = getFilteredGroups();
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>گروهی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((g,i)=>`<tr>
    <td class="mono t-small">${faNum(i+1)}</td>
    <td><b>${g.persianName}</b></td>
    <td class="muted-cell mono t-small">${g.name}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="openGroupModal(${g.id})"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deleteGroup(${g.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`).join('');
  if(window.lucide) lucide.createIcons();
}

function openGroupModal(id){
  const g = id ? GROUPS.find(x=>x.id===id) : null;
  document.getElementById('groupModalTitle').textContent = g ? 'ویرایش گروه' : 'افزودن گروه';
  document.getElementById('groupId').value = g ? g.id : '';
  document.getElementById('groupPersianName').value = g ? g.persianName : '';
  document.getElementById('groupName').value = g ? g.name : '';
  openModal('groupModal');
}

function saveGroup(){
  const id = parseInt(document.getElementById('groupId').value)||0;
  const persianName = document.getElementById('groupPersianName').value.trim();
  const name = document.getElementById('groupName').value.trim();
  if(!persianName||!name){ toast('لطفاً همه فیلدها را پر کنید','error'); return; }
  if(id){
    const g = GROUPS.find(x=>x.id===id);
    g.persianName=persianName; g.name=name;
    toast('گروه ویرایش شد','success');
  } else {
    const newId = Math.max(0,...GROUPS.map(g=>g.id))+1;
    GROUPS.push({ id:newId, name, persianName });
    toast('گروه جدید اضافه شد','success');
  }
  closeModal('groupModal');
  renderGroupsTable();
  populateGroupsDropdowns();
}

function deleteGroup(id){
  confirmDialog('آیا از حذف این گروه مطمئن هستید؟', ()=>{
    const i = GROUPS.findIndex(g=>g.id===id);
    if(i>-1){ GROUPS.splice(i,1); renderGroupsTable(); toast('گروه حذف شد','success'); }
  });
}

/* ================================================================ ROLES */
let rolesSearch = '', rolesGroupFilter = '';

function getFilteredRoles(){
  let rows = [...ROLES];
  if(rolesSearch) rows = rows.filter(r=> r.persianName.includes(rolesSearch)||r.name.toLowerCase().includes(rolesSearch.toLowerCase()));
  if(rolesGroupFilter) rows = rows.filter(r=> r.groupId===parseInt(rolesGroupFilter));
  return rows;
}

function renderRolesTable(){
  const tbody = document.getElementById('rolesBody');
  if(!tbody) return;
  const rows = getFilteredRoles();
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="5"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>نقشی پیدا نشد</h4></div></td></tr>`;
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = rows.map((r,i)=>{
    const g = getGroupById(r.groupId);
    return `<tr>
      <td class="mono t-small">${faNum(i+1)}</td>
      <td><b>${r.persianName}</b></td>
      <td class="muted-cell mono t-small">${r.name}</td>
      <td><span class="badge primary">${g.persianName}</span></td>
      <td><div class="row-actions">
        <button class="act-i" title="دسترسی‌ها" onclick="location.href='role-permissions.html?roleId=${r.id}'" style="color:var(--primary)"><i data-lucide="shield-check"></i></button>
        <button class="act-i edit" title="ویرایش" onclick="openRoleModal(${r.id})"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteRole(${r.id})"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join('');
  if(window.lucide) lucide.createIcons();
}

function openRoleModal(id){
  const r = id ? ROLES.find(x=>x.id===id) : null;
  document.getElementById('roleModalTitle').textContent = r ? 'ویرایش نقش' : 'افزودن نقش';
  document.getElementById('roleId').value = r ? r.id : '';
  document.getElementById('rolePersianName').value = r ? r.persianName : '';
  document.getElementById('roleName').value = r ? r.name : '';
  const sel = document.getElementById('roleGroupId');
  sel.innerHTML = GROUPS.map(g=>`<option value="${g.id}" ${r&&r.groupId===g.id?'selected':''}>${g.persianName}</option>`).join('');
  if(!r && GROUPS.length) sel.value = GROUPS[0].id;
  openModal('roleModal');
}

function saveRole(){
  const id = parseInt(document.getElementById('roleId').value)||0;
  const persianName = document.getElementById('rolePersianName').value.trim();
  const name = document.getElementById('roleName').value.trim();
  const groupId = parseInt(document.getElementById('roleGroupId').value);
  if(!persianName||!name||!groupId){ toast('لطفاً همه فیلدها را پر کنید','error'); return; }
  if(id){
    const r = ROLES.find(x=>x.id===id);
    r.persianName=persianName; r.name=name; r.groupId=groupId;
    toast('نقش ویرایش شد','success');
  } else {
    const newId = Math.max(0,...ROLES.map(r=>r.id))+1;
    ROLES.push({ id:newId, name, persianName, groupId });
    ROLE_PERMS[newId] = [];
    toast('نقش جدید اضافه شد','success');
  }
  closeModal('roleModal');
  renderRolesTable();
}

function deleteRole(id){
  confirmDialog('آیا از حذف این نقش مطمئن هستید؟', ()=>{
    const i = ROLES.findIndex(r=>r.id===id);
    if(i>-1){ ROLES.splice(i,1); delete ROLE_PERMS[id]; renderRolesTable(); toast('نقش حذف شد','success'); }
  });
}

let permsRoleId = null;
function openPermsModal(roleId){
  permsRoleId = roleId;
  const r = getRoleById(roleId);
  document.getElementById('permsRoleName').textContent = r.persianName;
  const current = ROLE_PERMS[roleId]||[];
  const cats = {};
  ALL_PERMISSIONS.forEach(p=>{ if(!cats[p.cat]) cats[p.cat]=[]; cats[p.cat].push(p); });
  const body = document.getElementById('permsBody');
  body.innerHTML = Object.entries(cats).map(([cat,perms])=>`
    <div class="perms-cat">
      <div class="perms-cat-title"><i data-lucide="shield"></i>${cat}</div>
      <div class="perms-grid">
        ${perms.map(p=>`<label class="perm-item">
          <input type="checkbox" class="ck" name="perm" value="${p.id}" ${current.includes(p.id)?'checked':''}/>
          <span>${p.label}</span>
        </label>`).join('')}
      </div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
  openModal('permsModal');
}

function savePerms(){
  if(!permsRoleId) return;
  const checked = [...document.querySelectorAll('#permsBody input[name="perm"]:checked')].map(i=>i.value);
  ROLE_PERMS[permsRoleId] = checked;
  closeModal('permsModal');
  toast('دسترسی‌های نقش ذخیره شد','success');
}

function selectAllPerms(){ document.querySelectorAll('#permsBody input[name="perm"]').forEach(i=>i.checked=true); }
function clearAllPerms(){ document.querySelectorAll('#permsBody input[name="perm"]').forEach(i=>i.checked=false); }

/* ================================================================ PERSONS */

function getFilteredPersons(){
  let rows = [...PERSONS];
  if(PERSONS_FILTER.search) rows = rows.filter(p=> p.name.includes(PERSONS_FILTER.search)||p.family.includes(PERSONS_FILTER.search)||p.nationalCode.includes(PERSONS_FILTER.search)||p.mobile1.includes(PERSONS_FILTER.search));
  if(PERSONS_FILTER.gender) rows = rows.filter(p=> p.gender===parseInt(PERSONS_FILTER.gender));
  if(PERSONS_FILTER.hasAvatar==='1') rows = rows.filter(p=> p.avatar);
  else if(PERSONS_FILTER.hasAvatar==='0') rows = rows.filter(p=> !p.avatar);
  return rows;
}

function renderPersonsTable(){
  const tbody = document.getElementById('personsBody');
  if(!tbody) return;
  const rows = getFilteredPersons();
  const pg = PG.persons;
  const total = rows.length;
  const slice = rows.slice((pg.page-1)*pg.per, pg.page*pg.per);
  renderPersonFilterChips();
  if(!slice.length){
    tbody.innerHTML = `<tr><td colspan="8"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>شخصی پیدا نشد</h4><button class="btn btn-soft" onclick="clearPersonFilter()"><i data-lucide="eraser"></i>پاک کردن فیلترها</button></div></td></tr>`;
    document.getElementById('personsPagination').innerHTML = '';
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = slice.map((p,i)=>`<tr>
    <td class="mono t-small">${faNum((pg.page-1)*pg.per+i+1)}</td>
    <td>
      <div style="display:flex;align-items:center;gap:8px">
        ${avatarHTML(p,32)}
        <div><div style="font-weight:600">${p.name} ${p.family}</div><div class="t-caption muted-cell">${p.father||'—'}</div></div>
      </div>
    </td>
    <td>${genderBadge(p.gender)}</td>
    <td class="mono t-small">${p.nationalCode||'—'}</td>
    <td class="mono t-small">${p.mobile1}</td>
    <td class="muted-cell mono t-small">${p.createdAt}</td>
    <td>${personStatusBadge(p.status)}</td>
    <td><div class="row-actions">
      <button class="act-i edit" title="ویرایش" onclick="location.href='person-form.html?id=${p.id}'"><i data-lucide="pencil"></i></button>
      <button class="act-i del" title="حذف" onclick="deletePerson(${p.id})"><i data-lucide="trash-2"></i></button>
    </div></td>
  </tr>`).join('');
  document.getElementById('personsPagination').innerHTML = paginationHTML('persons', total, pg);
  if(window.lucide) lucide.createIcons();
}

function renderPersonFilterChips(){
  const row = document.getElementById('personsChips');
  if(!row) return;
  const chips = [];
  if(PERSONS_FILTER.gender==='1') chips.push(`<span class="fchip"><span class="k">جنسیت:</span><span>مرد</span><span class="x" onclick="removePersonChip('gender')"><i data-lucide="x"></i></span></span>`);
  if(PERSONS_FILTER.gender==='2') chips.push(`<span class="fchip"><span class="k">جنسیت:</span><span>زن</span><span class="x" onclick="removePersonChip('gender')"><i data-lucide="x"></i></span></span>`);
  if(PERSONS_FILTER.hasAvatar==='1') chips.push(`<span class="fchip"><span class="k">آواتار:</span><span>دارد</span><span class="x" onclick="removePersonChip('hasAvatar')"><i data-lucide="x"></i></span></span>`);
  if(PERSONS_FILTER.hasAvatar==='0') chips.push(`<span class="fchip"><span class="k">آواتار:</span><span>ندارد</span><span class="x" onclick="removePersonChip('hasAvatar')"><i data-lucide="x"></i></span></span>`);
  row.innerHTML = chips.join('');
  const btn = document.getElementById('personFilterBtn');
  const cnt = document.getElementById('personFilterCount');
  const n = chips.length;
  if(btn){ btn.classList.toggle('on', n>0); }
  if(cnt){ cnt.textContent=faNum(n); cnt.classList.toggle('hidden', n===0); }
  if(window.lucide) lucide.createIcons();
}

function removePersonChip(key){ PERSONS_FILTER[key]=''; PG.persons.page=1; renderPersonsTable(); }

function openPersonModal(id){
  const p = id ? getPersonById(id) : null;
  document.getElementById('personModalTitle').textContent = p ? 'ویرایش شخص' : 'افزودن شخص';
  document.getElementById('personId').value = p ? p.id : '';
  document.getElementById('personName').value = p ? p.name : '';
  document.getElementById('personFamily').value = p ? p.family : '';
  document.getElementById('personFather').value = p ? p.father : '';
  document.getElementById('personNationalCode').value = p ? p.nationalCode : '';
  document.getElementById('personBirthday').value = p ? p.birthday : '';
  document.getElementById('personMobile1').value = p ? p.mobile1 : '';
  document.getElementById('personMobile2').value = p ? p.mobile2 : '';
  document.getElementById('personMobile3').value = p ? p.mobile3 : '';
  document.getElementById('personStatus').value = p ? p.status : 1;
  document.querySelectorAll('input[name="personGender"]').forEach(r=>{ r.checked = p ? +r.value===p.gender : false; });
  if(!p) document.querySelector('input[name="personGender"][value="1"]').checked = true;
  const prev = document.getElementById('avatarPreview');
  if(prev){ prev.innerHTML = p ? avatarHTML(p,56) : '<div style="width:56px;height:56px;border-radius:50%;background:#E2E8F0;display:flex;align-items:center;justify-content:center"><i data-lucide="user" style="width:24px;height:24px;color:#94A3B8"></i></div>'; }
  if(window.lucide) lucide.createIcons();
  openModal('personModal');
}

function savePerson(){
  const id = parseInt(document.getElementById('personId').value)||0;
  const name = document.getElementById('personName').value.trim();
  const family = document.getElementById('personFamily').value.trim();
  const father = document.getElementById('personFather').value.trim();
  const nationalCode = document.getElementById('personNationalCode').value.trim();
  const birthday = document.getElementById('personBirthday').value.trim();
  const mobile1 = document.getElementById('personMobile1').value.trim();
  const genderEl = document.querySelector('input[name="personGender"]:checked');
  const gender = genderEl ? parseInt(genderEl.value) : 1;
  const status = parseInt(document.getElementById('personStatus').value);
  if(!name||!family||!mobile1){ toast('نام، نام خانوادگی و موبایل اصلی الزامی هستند','error'); return; }
  if(id){
    const p = getPersonById(id);
    Object.assign(p, {name,family,father,nationalCode,birthday,mobile1,
      mobile2:document.getElementById('personMobile2').value.trim(),
      mobile3:document.getElementById('personMobile3').value.trim(),
      gender,status});
    toast('اطلاعات شخص ویرایش شد','success');
  } else {
    const newId = Math.max(0,...PERSONS.map(p=>p.id))+1;
    PERSONS.push({id:newId,name,family,father,gender,nationalCode,birthday,mobile1,
      mobile2:document.getElementById('personMobile2').value.trim(),
      mobile3:document.getElementById('personMobile3').value.trim(),
      status,avatar:false,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('شخص جدید اضافه شد','success');
  }
  closeModal('personModal');
  PG.persons.page=1;
  renderPersonsTable();
}

function deletePerson(id){
  confirmDialog('آیا از حذف این شخص مطمئن هستید؟', ()=>{
    const i = PERSONS.findIndex(p=>p.id===id);
    if(i>-1){ PERSONS.splice(i,1); renderPersonsTable(); toast('شخص حذف شد','success'); }
  });
}

function openPersonFilter(){
  document.getElementById('filterGender').value = PERSONS_FILTER.gender;
  document.getElementById('filterHasAvatar').value = PERSONS_FILTER.hasAvatar;
  openModal('personFilterModal');
}

function applyPersonFilter(){
  PERSONS_FILTER.gender = document.getElementById('filterGender').value;
  PERSONS_FILTER.hasAvatar = document.getElementById('filterHasAvatar').value;
  PG.persons.page=1;
  closeModal('personFilterModal');
  renderPersonsTable();
}

function clearPersonFilter(){
  PERSONS_FILTER.gender=''; PERSONS_FILTER.hasAvatar='';
  PG.persons.page=1;
  renderPersonsTable();
}

function personsGotoPage(p){ PG.persons.page=p; renderPersonsTable(); }
function personsChangePerPage(v){ PG.persons.per=+v; PG.persons.page=1; renderPersonsTable(); }

/* ================================================================ USERS */

function getFilteredUsers(){
  let rows = USERS.map(u=>{
    const p = getPersonById(u.personId)||{};
    const r = getRoleById(u.roleId)||{};
    const g = getGroupById(r.groupId)||{};
    return { ...u, fullName:personFullName(p), mobile1:p.mobile1||'', roleGroup:g.persianName||'', roleName:r.persianName||'' };
  });
  const f = USERS_FILTER;
  if(f.search) rows = rows.filter(u=> u.fullName.includes(f.search)||u.mobile1.includes(f.search)||u.roleName.includes(f.search));
  if(f.userGroup) rows = rows.filter(u=>{
    const r = getRoleById(u.roleId); return r && r.groupId===parseInt(f.userGroup);
  });
  if(f.roleId) rows = rows.filter(u=> u.roleId===parseInt(f.roleId));
  if(f.createdFrom) rows = rows.filter(u=> u.createdAt>=f.createdFrom);
  if(f.createdTo) rows = rows.filter(u=> u.createdAt<=f.createdTo);
  if(f.visitFrom) rows = rows.filter(u=> u.lastVisit>=f.visitFrom);
  if(f.visitTo) rows = rows.filter(u=> u.lastVisit<=f.visitTo);
  return rows;
}

function getSortedUsers(rows){
  if(!USERS_SORT.key) return rows;
  const k=USERS_SORT.key, d=USERS_SORT.dir;
  return [...rows].sort((a,b)=>{
    let va=a[k], vb=b[k];
    if(typeof va==='number'||typeof vb==='number') return ((va||0)-(vb||0))*d;
    return String(va||'').localeCompare(String(vb||''),'fa')*d;
  });
}

function renderUsersTable(){
  const tbody = document.getElementById('usersBody');
  if(!tbody) return;
  const rows = getSortedUsers(getFilteredUsers());
  const pg = PG.users;
  const total = rows.length;
  const slice = rows.slice((pg.page-1)*pg.per, pg.page*pg.per);
  renderUsersFilterChips();

  if(!slice.length){
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>کاربری پیدا نشد</h4><button class="btn btn-soft" onclick="clearUsersFilter()"><i data-lucide="eraser"></i>پاک کردن فیلترها</button></div></td></tr>`;
    document.getElementById('usersPagination').innerHTML = '';
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = slice.map((u,i)=>{
    const p = getPersonById(u.personId);
    const sSym = (k,dir)=>{ const a=USERS_SORT.key===k; return `<span class="sort-ind ${a?(dir>0?'asc':'desc'):''}"></span>`; };
    return `<tr>
      <td class="mono t-small">${faNum((pg.page-1)*pg.per+i+1)}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          ${avatarHTML(p,32)}
          <div><div style="font-weight:600">${u.fullName}</div><div class="t-caption muted-cell mono">${u.mobile1}</div></div>
        </div>
      </td>
      <td><div><span class="badge primary t-small">${u.roleGroup}</span><div class="t-caption" style="margin-top:3px">${u.roleName}</div></div></td>
      <td class="mono t-small">${faNum(u.loginCount)}</td>
      <td class="muted-cell mono t-small">${u.lastVisit}</td>
      <td>${personStatusBadge(u.status)}</td>
      <td><div class="row-actions">
        <button class="act-i" title="دستگاه‌ها" onclick="openDevicesModal(${u.id})" style="color:var(--primary)"><i data-lucide="smartphone"></i></button>
        <button class="act-i edit" title="ویرایش" onclick="openEditUserModal(${u.id})"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteUser(${u.id})"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join('');
  document.getElementById('usersPagination').innerHTML = paginationHTML('users', total, pg);
  renderUsersHead();
  if(window.lucide) lucide.createIcons();
}

function renderUsersHead(){
  const sortCols = ['fullName','roleName','lastVisit','loginCount'];
  const labelMap = {fullName:'نام / موبایل',roleInfo:'نقش / گروه',loginCount:'تعداد لاگین',lastVisit:'آخرین بازدید',status:'وضعیت',actions:'عملیات'};
  const thead = document.getElementById('usersHead');
  if(!thead) return;
  thead.innerHTML = `<tr>
    <th style="width:48px">ردیف</th>
    ${['fullName','roleInfo','loginCount','lastVisit','status','actions'].map(k=>{
      const sortable = sortCols.includes(k);
      const isSorted = USERS_SORT.key===k;
      const arrow = sortable ? `<i data-lucide="${isSorted?(USERS_SORT.dir>0?'arrow-up':'arrow-down'):'chevrons-up-down'}" class="sort-i"></i>` : '';
      const onclick = sortable ? `onclick="sortUsersBy('${k}')"` : '';
      return `<th class="${sortable?'sortable':''} ${isSorted?'sorted':''}" ${onclick}><span class="th-in">${labelMap[k]||k}${arrow}</span></th>`;
    }).join('')}
  </tr>`;
  if(window.lucide) lucide.createIcons();
}

function sortUsersBy(key){
  if(USERS_SORT.key===key) USERS_SORT.dir*=-1; else { USERS_SORT.key=key; USERS_SORT.dir=1; }
  renderUsersTable();
}

function renderUsersFilterChips(){
  const row = document.getElementById('usersChips');
  if(!row) return;
  const f = USERS_FILTER; const chips = [];
  if(f.userGroup){ const g=getGroupById(parseInt(f.userGroup)); chips.push(`<span class="fchip"><span class="k">گروه:</span><span>${g.persianName}</span><span class="x" onclick="removeUserChip('userGroup')"><i data-lucide="x"></i></span></span>`); }
  if(f.roleId){ const r=getRoleById(parseInt(f.roleId)); chips.push(`<span class="fchip"><span class="k">نقش:</span><span>${r.persianName}</span><span class="x" onclick="removeUserChip('roleId')"><i data-lucide="x"></i></span></span>`); }
  if(f.createdFrom||f.createdTo) chips.push(`<span class="fchip"><span class="k">تاریخ ثبت:</span><span>${f.createdFrom||'…'} تا ${f.createdTo||'…'}</span><span class="x" onclick="removeUserChip('createdFrom');removeUserChip('createdTo')"><i data-lucide="x"></i></span></span>`);
  if(f.visitFrom||f.visitTo) chips.push(`<span class="fchip"><span class="k">آخرین بازدید:</span><span>${f.visitFrom||'…'} تا ${f.visitTo||'…'}</span><span class="x" onclick="removeUserChip('visitFrom');removeUserChip('visitTo')"><i data-lucide="x"></i></span></span>`);
  row.innerHTML = chips.join('');
  const btn = document.getElementById('userFilterBtn');
  const cnt = document.getElementById('userFilterCount');
  const n = chips.length;
  if(btn) btn.classList.toggle('on', n>0);
  if(cnt){ cnt.textContent=faNum(n); cnt.classList.toggle('hidden', n===0); }
  if(window.lucide) lucide.createIcons();
}

function removeUserChip(key){ USERS_FILTER[key]=''; PG.users.page=1; renderUsersTable(); }

function openAddUserModal(){
  document.getElementById('addUserPersonId').value='';
  document.getElementById('addUserPersonLabel').textContent='انتخاب کنید…';
  const sel = document.getElementById('addUserRoleId');
  sel.innerHTML = ROLES.map(r=>`<option value="${r.id}">${r.persianName} (${getGroupById(r.groupId).persianName})</option>`).join('');
  openModal('addUserModal');
}

let addUserSelectedPerson = null;
function selectPersonForUser(){
  const listEl = document.getElementById('addUserPersonSearch');
  const q = (listEl ? listEl.value : '').trim();
  const results = q ? PERSONS.filter(p=> p.name.includes(q)||p.family.includes(q)||p.mobile1.includes(q)) : PERSONS;
  const dd = document.getElementById('addUserPersonDD');
  if(!dd) return;
  dd.innerHTML = results.slice(0,8).map(p=>`<div class="ss-item" onclick="pickAddPerson(${p.id})">${avatarHTML(p,24)} ${personFullName(p)} · ${p.mobile1}</div>`).join('');
  dd.classList.add('open');
}

function pickAddPerson(id){
  const p = getPersonById(id);
  addUserSelectedPerson = p;
  document.getElementById('addUserPersonId').value = id;
  document.getElementById('addUserPersonLabel').textContent = personFullName(p)+' · '+p.mobile1;
  const dd = document.getElementById('addUserPersonDD');
  if(dd) dd.classList.remove('open');
}

function saveUser(){
  const personId = parseInt(document.getElementById('addUserPersonId').value)||0;
  const roleId = parseInt(document.getElementById('addUserRoleId').value)||0;
  if(!personId){ toast('لطفاً یک شخص انتخاب کنید','error'); return; }
  if(!roleId){ toast('لطفاً نقش را انتخاب کنید','error'); return; }
  if(USERS.find(u=>u.personId===personId)){ toast('این شخص قبلاً کاربر است','error'); return; }
  const newId = Math.max(0,...USERS.map(u=>u.id))+1;
  USERS.push({ id:newId, personId, roleId, maxMobile:2, loginCount:0, createdAt:'۱۴۰۴/۰۳/۰۴', lastVisit:'—', status:1, creator:'مهراد رستمی' });
  closeModal('addUserModal');
  PG.users.page=1;
  renderUsersTable();
  toast('کاربر جدید اضافه شد','success');
}

function openEditUserModal(id){
  const u = USERS.find(x=>x.id===id);
  if(!u) return;
  const p = getPersonById(u.personId);
  document.getElementById('editUserId').value = id;
  document.getElementById('editUserName').textContent = personFullName(p);
  document.getElementById('editUserMaxMobile').value = u.maxMobile;
  openModal('editUserModal');
}

function editUser(){
  const id = parseInt(document.getElementById('editUserId').value);
  const maxMobile = parseInt(document.getElementById('editUserMaxMobile').value)||1;
  const u = USERS.find(x=>x.id===id);
  if(u){ u.maxMobile=maxMobile; }
  closeModal('editUserModal');
  renderUsersTable();
  toast('کاربر ویرایش شد','success');
}

function deleteUser(id){
  confirmDialog('آیا از حذف این کاربر مطمئن هستید؟', ()=>{
    const i = USERS.findIndex(u=>u.id===id);
    if(i>-1){ USERS.splice(i,1); renderUsersTable(); toast('کاربر حذف شد','success'); }
  });
}

function openDevicesModal(userId){
  const u = USERS.find(x=>x.id===userId);
  const p = getPersonById(u ? u.personId : 0);
  document.getElementById('devicesUserName').textContent = p ? personFullName(p) : '—';
  document.getElementById('devicesUserId').value = userId;
  const devs = USER_DEVICES[userId]||[];
  const body = document.getElementById('devicesBody');
  const osIcon = (os)=>{ return os==='ios'?'<i data-lucide="smartphone" style="color:#555"></i>':os==='android'?'<i data-lucide="smartphone" style="color:#3DDC84"></i>':'<i data-lucide="monitor" style="color:#2563EB"></i>'; };
  if(!devs.length){
    body.innerHTML = `<div class="empty" style="padding:32px"><div class="e-ic"><i data-lucide="smartphone-nfc"></i></div><p>دستگاهی ثبت نشده</p></div>`;
  } else {
    body.innerHTML = devs.map(d=>`<div class="device-row">
      <div class="dev-ico">${osIcon(d.os)}</div>
      <div class="dev-info">
        <div class="dev-name">${d.device}</div>
        <div class="dev-last t-caption">${d.lastSeen}</div>
      </div>
      <button class="act-i del" title="حذف دستگاه" onclick="deleteDevice('${d.id}',${userId})"><i data-lucide="trash-2"></i></button>
    </div>`).join('');
  }
  if(window.lucide) lucide.createIcons();
  openModal('devicesModal');
}

function deleteDevice(devId, userId){
  const devs = USER_DEVICES[userId];
  if(!devs) return;
  const i = devs.findIndex(d=>d.id===devId);
  if(i>-1){ devs.splice(i,1); openDevicesModal(userId); toast('دستگاه حذف شد','success'); }
}

function openUserFilter(){
  const f = USERS_FILTER;
  const gSel = document.getElementById('filterUserGroup');
  gSel.innerHTML = `<option value="">همه گروه‌ها</option>${GROUPS.map(g=>`<option value="${g.id}" ${f.userGroup==g.id?'selected':''}>${g.persianName}</option>`).join('')}`;
  const rSel = document.getElementById('filterUserRole');
  rSel.innerHTML = `<option value="">همه نقش‌ها</option>${ROLES.map(r=>`<option value="${r.id}" ${f.roleId==r.id?'selected':''}>${r.persianName}</option>`).join('')}`;
  document.getElementById('filterUserCreatedFrom').value = f.createdFrom;
  document.getElementById('filterUserCreatedTo').value = f.createdTo;
  document.getElementById('filterUserVisitFrom').value = f.visitFrom;
  document.getElementById('filterUserVisitTo').value = f.visitTo;
  openModal('userFilterModal');
}

function applyUserFilter(){
  USERS_FILTER.userGroup = document.getElementById('filterUserGroup').value;
  USERS_FILTER.roleId = document.getElementById('filterUserRole').value;
  USERS_FILTER.createdFrom = document.getElementById('filterUserCreatedFrom').value;
  USERS_FILTER.createdTo = document.getElementById('filterUserCreatedTo').value;
  USERS_FILTER.visitFrom = document.getElementById('filterUserVisitFrom').value;
  USERS_FILTER.visitTo = document.getElementById('filterUserVisitTo').value;
  PG.users.page=1;
  closeModal('userFilterModal');
  renderUsersTable();
}

function clearUsersFilter(){
  Object.keys(USERS_FILTER).forEach(k=>USERS_FILTER[k]='');
  PG.users.page=1;
  renderUsersTable();
}

function usersGotoPage(p){ PG.users.page=p; renderUsersTable(); }
function usersChangePerPage(v){ PG.users.per=+v; PG.users.page=1; renderUsersTable(); }

/* ================================================================ SYS_USERS */
let sysSearch = '';

function getFilteredSysUsers(){
  let rows = [...SYS_USERS];
  if(sysSearch) rows = rows.filter(u=> u.fullName.includes(sysSearch)||u.username.toLowerCase().includes(sysSearch.toLowerCase())||u.mobile.includes(sysSearch));
  return rows;
}

function renderSysUsersTable(){
  const tbody = document.getElementById('sysUsersBody');
  if(!tbody) return;
  const rows = getFilteredSysUsers();
  const pg = PG.sys;
  const total = rows.length;
  const slice = rows.slice((pg.page-1)*pg.per, pg.page*pg.per);
  if(!slice.length){
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>کاربر سیستمی پیدا نشد</h4></div></td></tr>`;
    document.getElementById('sysPagination').innerHTML = '';
    if(window.lucide) lucide.createIcons(); return;
  }
  tbody.innerHTML = slice.map((u,i)=>{
    const roleChips = u.roleIds.map(rid=>{ const r=getRoleById(rid); return `<span class="badge neutral t-small">${r.persianName}</span>`; }).join(' ');
    const ltLabel = u.locationType===1?'استان':u.locationType===2?'شهرستان':'بخش';
    return `<tr>
      <td class="mono t-small">${faNum((pg.page-1)*pg.per+i+1)}</td>
      <td><div style="font-weight:600">${u.fullName}</div><div class="t-caption muted-cell mono">${u.username}</div></td>
      <td class="mono t-small">${u.mobile}</td>
      <td><div style="display:flex;flex-wrap:wrap;gap:4px">${roleChips}</div></td>
      <td class="t-small"><div><span class="badge info t-small">${ltLabel}</span></div><div class="t-caption muted-cell" style="margin-top:4px">${u.locationIds.join('، ')}</div></td>
      <td>${sysUserStatusBadge(u.status)}</td>
      <td><div class="row-actions">
        <button class="act-i edit" title="ویرایش" onclick="location.href='system-user-form.html?id=${u.id}'"><i data-lucide="pencil"></i></button>
        <button class="act-i del" title="حذف" onclick="deleteSysUser(${u.id})"><i data-lucide="trash-2"></i></button>
      </div></td>
    </tr>`;
  }).join('');
  document.getElementById('sysPagination').innerHTML = paginationHTML('sys', total, pg);
  if(window.lucide) lucide.createIcons();
}

// Filter out public/agency/builder groups for sys users
function getSysRoles(){
  const excludedGroups = [2,3,4]; // agency, builder, public
  return ROLES.filter(r=> !excludedGroups.includes(r.groupId));
}

function openSysUserModal(id){
  const u = id ? SYS_USERS.find(x=>x.id===id) : null;
  document.getElementById('sysUserModalTitle').textContent = u ? 'ویرایش کاربر سیستم' : 'افزودن کاربر سیستم';
  document.getElementById('sysUserId').value = u ? u.id : '';
  document.getElementById('sysFullName').value = u ? u.fullName : '';
  document.getElementById('sysUsername').value = u ? u.username : '';
  document.getElementById('sysMobile').value = u ? u.mobile : '';
  document.getElementById('sysStatus').value = u ? u.status : 1;
  document.getElementById('sysPassword').value = '';
  document.getElementById('sysPasswordConfirm').value = '';
  document.getElementById('sysPasswordNote').style.display = u ? 'block' : 'none';

  // Role checkboxes
  const rolesContainer = document.getElementById('sysRoleIds');
  const sysRoles = getSysRoles();
  rolesContainer.innerHTML = sysRoles.map(r=>`
    <label class="perm-item">
      <input type="checkbox" class="ck" name="sysRole" value="${r.id}" ${u&&u.roleIds.includes(r.id)?'checked':''}/>
      <span>${r.persianName}</span>
    </label>`).join('');

  // Location type
  const lt = u ? u.locationType : 1;
  document.querySelectorAll('input[name="sysLocType"]').forEach(r=>{ r.checked = +r.value===lt; });
  renderLocationOptions(lt, u ? u.locationIds : []);

  if(window.lucide) lucide.createIcons();
  openModal('sysUserModal');
}

const LOC_OPTIONS = {
  1: ['تهران','البرز','اصفهان','خراسان رضوی','فارس','مازندران','هرمزگان','گیلان','آذربایجان شرقی','کرمان'],
  2: ['تهران','شمیرانات','ری','کرج','اصفهان','مشهد','رامسر','کیش','ورامین'],
  3: ['لواسان','رودبار','چیتگر','گیشا','یوسف‌آباد','سعادت‌آباد','الهیه'],
};
function renderLocationOptions(lt, selected){
  const cont = document.getElementById('sysLocationIds');
  const opts = LOC_OPTIONS[lt]||[];
  cont.innerHTML = opts.map(o=>`<label class="perm-item">
    <input type="checkbox" class="ck" name="sysLoc" value="${o}" ${selected.includes(o)?'checked':''}/>
    <span>${o}</span>
  </label>`).join('');
}
function onLocTypeChange(val){
  renderLocationOptions(parseInt(val), []);
}

function saveSysUser(){
  const id = parseInt(document.getElementById('sysUserId').value)||0;
  const fullName = document.getElementById('sysFullName').value.trim();
  const username = document.getElementById('sysUsername').value.trim();
  const mobile = document.getElementById('sysMobile').value.trim();
  const status = parseInt(document.getElementById('sysStatus').value);
  const password = document.getElementById('sysPassword').value;
  const passwordConfirm = document.getElementById('sysPasswordConfirm').value;
  if(!fullName||!username||!mobile){ toast('نام کامل، نام کاربری و موبایل الزامی هستند','error'); return; }
  if(!id && !password){ toast('رمز عبور برای کاربر جدید الزامی است','error'); return; }
  if(password && password!==passwordConfirm){ toast('رمز عبور و تکرار آن یکسان نیستند','error'); return; }
  const roleIds = [...document.querySelectorAll('input[name="sysRole"]:checked')].map(i=>parseInt(i.value));
  if(!roleIds.length){ toast('حداقل یک نقش انتخاب کنید','error'); return; }
  const ltEl = document.querySelector('input[name="sysLocType"]:checked');
  const locationType = ltEl ? parseInt(ltEl.value) : 1;
  const locationIds = [...document.querySelectorAll('input[name="sysLoc"]:checked')].map(i=>i.value);
  if(id){
    const u = SYS_USERS.find(x=>x.id===id);
    Object.assign(u, {fullName,username,mobile,roleIds,locationType,locationIds,status});
    toast('کاربر سیستم ویرایش شد','success');
  } else {
    const newId = Math.max(0,...SYS_USERS.map(u=>u.id))+1;
    SYS_USERS.push({id:newId,fullName,username,mobile,roleIds,locationType,locationIds,status,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('کاربر سیستم جدید اضافه شد','success');
  }
  closeModal('sysUserModal');
  PG.sys.page=1;
  renderSysUsersTable();
}

function deleteSysUser(id){
  confirmDialog('آیا از حذف این کاربر سیستم مطمئن هستید؟', ()=>{
    const i = SYS_USERS.findIndex(u=>u.id===id);
    if(i>-1){ SYS_USERS.splice(i,1); renderSysUsersTable(); toast('کاربر سیستم حذف شد','success'); }
  });
}

function sysGotoPage(p){ PG.sys.page=p; renderSysUsersTable(); }
function sysChangePerPage(v){ PG.sys.per=+v; PG.sys.page=1; renderSysUsersTable(); }

/* ================================================================ COMMON HELPERS */
function populateGroupsDropdowns(){
  document.querySelectorAll('.groups-dropdown').forEach(sel=>{
    const cur = sel.value;
    sel.innerHTML = `<option value="">همه گروه‌ها</option>`+GROUPS.map(g=>`<option value="${g.id}">${g.persianName}</option>`).join('');
    sel.value = cur;
  });
}

/* ================================================================ INIT */
document.addEventListener('DOMContentLoaded',()=>{
  /* GROUPS page */
  if(document.getElementById('groupsBody')){
    renderGroupsTable();
    const si = document.getElementById('groupsSearchInput');
    if(si) si.addEventListener('input',e=>{ groupsSearch=e.target.value; renderGroupsTable(); document.getElementById('groupsSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* ROLES page */
  if(document.getElementById('rolesBody')){
    renderRolesTable();
    const si = document.getElementById('rolesSearchInput');
    if(si) si.addEventListener('input',e=>{ rolesSearch=e.target.value; renderRolesTable(); document.getElementById('rolesSearchBox').classList.toggle('has-val',!!e.target.value); });
    const gf = document.getElementById('rolesGroupFilter');
    if(gf){
      gf.innerHTML = `<option value="">همه گروه‌ها</option>`+GROUPS.map(g=>`<option value="${g.id}">${g.persianName}</option>`).join('');
      gf.addEventListener('change',e=>{ rolesGroupFilter=e.target.value; renderRolesTable(); });
    }
  }

  /* PERSONS page */
  if(document.getElementById('personsBody')){
    renderPersonsTable();
    const si = document.getElementById('personsSearchInput');
    if(si) si.addEventListener('input',e=>{ PERSONS_FILTER.search=e.target.value; PG.persons.page=1; renderPersonsTable(); document.getElementById('personsSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* USERS page */
  if(document.getElementById('usersBody')){
    renderUsersHead();
    renderUsersTable();
    const si = document.getElementById('usersSearchInput');
    if(si) si.addEventListener('input',e=>{ USERS_FILTER.search=e.target.value; PG.users.page=1; renderUsersTable(); document.getElementById('usersSearchBox').classList.toggle('has-val',!!e.target.value); });
    // person picker dropdown close
    document.addEventListener('click',e=>{ const dd=document.getElementById('addUserPersonDD'); if(dd&&!e.target.closest('.person-picker')) dd.classList.remove('open'); });
  }

  /* SYS_USERS page */
  if(document.getElementById('sysUsersBody')){
    renderSysUsersTable();
    const si = document.getElementById('sysSearchInput');
    if(si) si.addEventListener('input',e=>{ sysSearch=e.target.value; renderSysUsersTable(); document.getElementById('sysSearchBox').classList.toggle('has-val',!!e.target.value); });
  }

  /* ROLE PERMISSIONS page */
  if(document.getElementById('permsBody') && !document.getElementById('permsModal')){
    initPermsPage();
  }

  /* PERSON FORM page */
  if(document.getElementById('pfName')){
    initPersonFormPage();
  }

  /* SYS USER FORM page */
  if(document.getElementById('sfFullName')){
    initSysUserFormPage();
  }
});

/* ================================================================ ROLE PERMISSIONS PAGE */
function initPermsPage(){
  const params = new URLSearchParams(location.search);
  const roleId = parseInt(params.get('roleId'))||0;
  if(!roleId) return;
  const r = getRoleById(roleId);
  const g = getGroupById(r.groupId);
  const nameEl = document.getElementById('permsRoleName');
  const groupEl = document.getElementById('permsGroupName');
  if(nameEl) nameEl.textContent = r.persianName;
  if(groupEl) groupEl.textContent = g.persianName;
  const current = ROLE_PERMS[roleId]||[];
  const cats = {};
  ALL_PERMISSIONS.forEach(p=>{ if(!cats[p.cat]) cats[p.cat]=[]; cats[p.cat].push(p); });
  const body = document.getElementById('permsBody');
  if(!body) return;
  body.innerHTML = Object.entries(cats).map(([cat,perms])=>`
    <div class="perms-cat">
      <div class="perms-cat-title"><i data-lucide="shield"></i>${cat}</div>
      <div class="perms-grid">
        ${perms.map(p=>`<label class="perm-item">
          <input type="checkbox" class="ck" name="perm" value="${p.id}" ${current.includes(p.id)?'checked':''}/>
          <span>${p.label}</span>
        </label>`).join('')}
      </div>
    </div>`).join('');
  if(window.lucide) lucide.createIcons();
}

function savePermsPage(){
  const params = new URLSearchParams(location.search);
  const roleId = parseInt(params.get('roleId'))||0;
  const checked = [...document.querySelectorAll('#permsBody input[name="perm"]:checked')].map(i=>i.value);
  if(roleId) ROLE_PERMS[roleId] = checked;
  toast('دسترسی‌های نقش ذخیره شد','success');
  setTimeout(()=>{ location.href='roles.html'; }, 900);
}

function selectAllPermsPage(){ document.querySelectorAll('#permsBody input[name="perm"]').forEach(i=>i.checked=true); }
function clearAllPermsPage(){ document.querySelectorAll('#permsBody input[name="perm"]').forEach(i=>i.checked=false); }

/* ================================================================ PERSON FORM PAGE */
function initPersonFormPage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'))||0;
  const p = id ? getPersonById(id) : null;
  const titleEl = document.getElementById('personFormTitle');
  if(titleEl) titleEl.textContent = p ? 'ویرایش شخص' : 'افزودن شخص';
  if(document.getElementById('pfId')) document.getElementById('pfId').value = p ? p.id : '';
  document.getElementById('pfName').value = p ? p.name : '';
  document.getElementById('pfFamily').value = p ? p.family : '';
  document.getElementById('pfFather').value = p ? (p.father||'') : '';
  document.getElementById('pfNationalCode').value = p ? (p.nationalCode||'') : '';
  document.getElementById('pfBirthday').value = p ? (p.birthday||'') : '';
  document.getElementById('pfMobile1').value = p ? p.mobile1 : '';
  document.getElementById('pfMobile2').value = p ? (p.mobile2||'') : '';
  document.getElementById('pfMobile3').value = p ? (p.mobile3||'') : '';
  document.getElementById('pfStatus').value = p ? p.status : 1;
  document.querySelectorAll('input[name="pfGender"]').forEach(r=>{ r.checked = p ? +r.value===p.gender : r.value==='1'; });
  const prev = document.getElementById('pfAvatarPreview');
  if(prev){ prev.innerHTML = p ? avatarHTML(p,64) : '<div style="width:64px;height:64px;border-radius:50%;background:#E2E8F0;display:flex;align-items:center;justify-content:center"><i data-lucide="user" style="width:28px;height:28px;color:#94A3B8"></i></div>'; }
  if(window.lucide) lucide.createIcons();
}

function savePersonPage(){
  const id = parseInt(document.getElementById('pfId').value)||0;
  const name = document.getElementById('pfName').value.trim();
  const family = document.getElementById('pfFamily').value.trim();
  const father = document.getElementById('pfFather').value.trim();
  const nationalCode = document.getElementById('pfNationalCode').value.trim();
  const birthday = document.getElementById('pfBirthday').value.trim();
  const mobile1 = document.getElementById('pfMobile1').value.trim();
  const genderEl = document.querySelector('input[name="pfGender"]:checked');
  const gender = genderEl ? parseInt(genderEl.value) : 1;
  const status = parseInt(document.getElementById('pfStatus').value);
  if(!name||!family||!mobile1){ toast('نام، نام خانوادگی و موبایل اصلی الزامی هستند','error'); return; }
  if(id){
    const p = getPersonById(id);
    Object.assign(p, {name,family,father,nationalCode,birthday,mobile1,
      mobile2:document.getElementById('pfMobile2').value.trim(),
      mobile3:document.getElementById('pfMobile3').value.trim(), gender,status});
    toast('اطلاعات شخص ویرایش شد','success');
  } else {
    const newId = Math.max(0,...PERSONS.map(x=>x.id))+1;
    PERSONS.push({id:newId,name,family,father,gender,nationalCode,birthday,mobile1,
      mobile2:document.getElementById('pfMobile2').value.trim(),
      mobile3:document.getElementById('pfMobile3').value.trim(),
      status,avatar:false,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('شخص جدید اضافه شد','success');
  }
  setTimeout(()=>{ location.href='persons.html'; }, 900);
}

/* ================================================================ SYS USER FORM PAGE */
function initSysUserFormPage(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'))||0;
  const u = id ? SYS_USERS.find(x=>x.id===id) : null;
  const titleEl = document.getElementById('sysFormTitle');
  if(titleEl) titleEl.textContent = u ? 'ویرایش کاربر سیستم' : 'افزودن کاربر سیستم';
  document.getElementById('sfId').value = u ? u.id : '';
  document.getElementById('sfFullName').value = u ? u.fullName : '';
  document.getElementById('sfUsername').value = u ? u.username : '';
  document.getElementById('sfMobile').value = u ? u.mobile : '';
  document.getElementById('sfStatus').value = u ? u.status : 1;
  const noteEl = document.getElementById('sfPasswordNote');
  if(noteEl) noteEl.style.display = u ? 'block' : 'none';
  const sysRoles = getSysRoles();
  const rolesContainer = document.getElementById('sfRoleIds');
  if(rolesContainer){
    rolesContainer.innerHTML = sysRoles.map(r=>`
      <label class="perm-item">
        <input type="checkbox" class="ck" name="sfRole" value="${r.id}" ${u&&u.roleIds.includes(r.id)?'checked':''}/>
        <span>${r.persianName}</span>
      </label>`).join('');
  }
  const lt = u ? u.locationType : 1;
  document.querySelectorAll('input[name="sfLocType"]').forEach(r=>{ r.checked = +r.value===lt; });
  sfRenderLocOptions(lt, u ? u.locationIds : []);
  if(window.lucide) lucide.createIcons();
}

function sfRenderLocOptions(lt, selected){
  const cont = document.getElementById('sfLocationIds');
  if(!cont) return;
  const opts = LOC_OPTIONS[lt]||[];
  cont.innerHTML = opts.map(o=>`<label class="perm-item">
    <input type="checkbox" class="ck" name="sfLoc" value="${o}" ${selected.includes(o)?'checked':''}/>
    <span>${o}</span>
  </label>`).join('');
  if(window.lucide) lucide.createIcons();
}

function onSfLocTypeChange(val){ sfRenderLocOptions(parseInt(val), []); }

function saveSysUserPage(){
  const id = parseInt(document.getElementById('sfId').value)||0;
  const fullName = document.getElementById('sfFullName').value.trim();
  const username = document.getElementById('sfUsername').value.trim();
  const mobile = document.getElementById('sfMobile').value.trim();
  const status = parseInt(document.getElementById('sfStatus').value);
  const password = document.getElementById('sfPassword').value;
  const passwordConfirm = document.getElementById('sfPasswordConfirm').value;
  if(!fullName||!username||!mobile){ toast('نام کامل، نام کاربری و موبایل الزامی هستند','error'); return; }
  if(!id && !password){ toast('رمز عبور برای کاربر جدید الزامی است','error'); return; }
  if(password && password!==passwordConfirm){ toast('رمز عبور و تکرار آن یکسان نیستند','error'); return; }
  const roleIds = [...document.querySelectorAll('input[name="sfRole"]:checked')].map(i=>parseInt(i.value));
  if(!roleIds.length){ toast('حداقل یک نقش انتخاب کنید','error'); return; }
  const ltEl = document.querySelector('input[name="sfLocType"]:checked');
  const locationType = ltEl ? parseInt(ltEl.value) : 1;
  const locationIds = [...document.querySelectorAll('input[name="sfLoc"]:checked')].map(i=>i.value);
  if(id){
    const u = SYS_USERS.find(x=>x.id===id);
    Object.assign(u, {fullName,username,mobile,roleIds,locationType,locationIds,status});
    toast('کاربر سیستم ویرایش شد','success');
  } else {
    const newId = Math.max(0,...SYS_USERS.map(u=>u.id))+1;
    SYS_USERS.push({id:newId,fullName,username,mobile,roleIds,locationType,locationIds,status,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('کاربر سیستم جدید اضافه شد','success');
  }
  setTimeout(()=>{ location.href='system-users.html'; }, 900);
}
