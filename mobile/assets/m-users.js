/* ============================================================
   m-users.js — Mobile User Management
   Covers Groups, Roles, Persons, Users, SysUsers mobile pages.
   Reuses data + helpers from ../assets/users.js
   ============================================================ */

/* ---- drawer & navigation ---- */
function mDrawer(open){
  document.getElementById('mDrawer').classList.toggle('open',open);
  document.getElementById('mDrawerOv').classList.toggle('open',open);
}

function mSheet(id,open){
  const el=document.getElementById(id);
  if(el) el.classList.toggle('open',open);
}

function mScreen(id,open){
  const el=document.getElementById(id);
  if(el) el.classList.toggle('open',open);
}

/* ================================================================ GROUPS MOBILE */
let mGroupsData = [...GROUPS];
let mGroupActionId = null;

function mRenderGroups(){
  const box = document.getElementById('mGroupList');
  if(!box) return;
  const rows = mGroupsData;
  if(!rows.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>گروهی پیدا نشد</h4></div>`;
    lucide.createIcons(); return;
  }
  box.innerHTML = rows.map(g=>`
    <div class="m-card" style="cursor:default" onclick="">
      <div class="accent" style="background:var(--primary)"></div>
      <button class="more-btn" onclick="mGroupActions(${g.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="users"></i></div>
        <div class="m-card-body">
          <div class="nm">${g.persianName}</div>
          <div class="cd" dir="ltr">${g.name}</div>
          <div class="m-card-badges">
            <span class="badge primary t-small">گروه #${g.id}</span>
          </div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}

function mFilterGroups(q){
  mGroupsData = q ? GROUPS.filter(g=>g.persianName.includes(q)||g.name.toLowerCase().includes(q.toLowerCase())) : [...GROUPS];
  mRenderGroups();
}

function mGroupActions(id){
  mGroupActionId = id;
  const g = GROUPS.find(x=>x.id===id);
  document.getElementById('mGroupActionTitle').textContent = g.persianName;
  mSheet('mGroupAction',true);
}

function mGroupDo(act){
  mSheet('mGroupAction',false);
  if(act==='edit') mOpenGroupForm(mGroupActionId);
  if(act==='delete'){
    confirmDialog('آیا از حذف این گروه مطمئن هستید؟',()=>{
      const i=GROUPS.findIndex(g=>g.id===mGroupActionId);
      if(i>-1){ GROUPS.splice(i,1); mGroupsData=[...GROUPS]; mRenderGroups(); toast('گروه حذف شد','success'); }
    });
  }
}

function mOpenGroupForm(id){
  const g = id ? GROUPS.find(x=>x.id===id) : null;
  document.getElementById('mGroupFormTitle').textContent = g ? 'ویرایش گروه' : 'افزودن گروه';
  document.getElementById('mGroupId').value = g ? g.id : '';
  document.getElementById('mGroupPersianName').value = g ? g.persianName : '';
  document.getElementById('mGroupName').value = g ? g.name : '';
  mScreen('mGroupForm',true);
}

function mSaveGroup(){
  const id = parseInt(document.getElementById('mGroupId').value)||0;
  const persianName = document.getElementById('mGroupPersianName').value.trim();
  const name = document.getElementById('mGroupName').value.trim();
  if(!persianName||!name){ toast('لطفاً همه فیلدها را پر کنید','error'); return; }
  if(id){
    const g=GROUPS.find(x=>x.id===id); g.persianName=persianName; g.name=name;
    toast('گروه ویرایش شد','success');
  } else {
    const newId=Math.max(0,...GROUPS.map(g=>g.id))+1;
    GROUPS.push({id:newId,name,persianName});
    toast('گروه جدید اضافه شد','success');
  }
  mGroupsData=[...GROUPS];
  mScreen('mGroupForm',false);
  mRenderGroups();
}

/* ================================================================ ROLES MOBILE */
let mRolesData = [...ROLES];
let mRoleActionId = null;
let mPermsRoleId = null;

function mRenderRoles(){
  const box = document.getElementById('mRoleList');
  if(!box) return;
  if(!mRolesData.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>نقشی پیدا نشد</h4></div>`;
    lucide.createIcons(); return;
  }
  box.innerHTML = mRolesData.map(r=>{
    const g = getGroupById(r.groupId);
    return `<div class="m-card" style="cursor:default">
      <div class="accent" style="background:var(--primary)"></div>
      <button class="more-btn" onclick="mRoleActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="shield"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.persianName}</div>
          <div class="cd" dir="ltr">${r.name}</div>
          <div class="m-card-badges">
            <span class="badge primary">${g.persianName}</span>
            <span class="badge neutral t-small">${faNum((ROLE_PERMS[r.id]||[]).length)} دسترسی</span>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
  lucide.createIcons();
}

function mFilterRoles(q){
  mRolesData = q ? ROLES.filter(r=>r.persianName.includes(q)||r.name.toLowerCase().includes(q.toLowerCase())) : [...ROLES];
  mRenderRoles();
}

function mRoleActions(id){
  mRoleActionId = id;
  const r = ROLES.find(x=>x.id===id);
  document.getElementById('mRoleActionTitle').textContent = r.persianName;
  mSheet('mRoleAction',true);
}

function mRoleDo(act){
  mSheet('mRoleAction',false);
  if(act==='edit') mOpenRoleForm(mRoleActionId);
  if(act==='perms') mOpenPermsForm(mRoleActionId);
  if(act==='delete'){
    confirmDialog('آیا از حذف این نقش مطمئن هستید؟',()=>{
      const i=ROLES.findIndex(r=>r.id===mRoleActionId);
      if(i>-1){ ROLES.splice(i,1); delete ROLE_PERMS[mRoleActionId]; mRolesData=[...ROLES]; mRenderRoles(); toast('نقش حذف شد','success'); }
    });
  }
}

function mOpenRoleForm(id){
  const r = id ? ROLES.find(x=>x.id===id) : null;
  document.getElementById('mRoleFormTitle').textContent = r ? 'ویرایش نقش' : 'افزودن نقش';
  document.getElementById('mRoleId').value = r ? r.id : '';
  document.getElementById('mRolePersianName').value = r ? r.persianName : '';
  document.getElementById('mRoleName').value = r ? r.name : '';
  const sel = document.getElementById('mRoleGroupId');
  sel.innerHTML = GROUPS.map(g=>`<option value="${g.id}" ${r&&r.groupId===g.id?'selected':''}>${g.persianName}</option>`).join('');
  if(!r && GROUPS.length) sel.value = GROUPS[0].id;
  mScreen('mRoleForm',true);
}

function mSaveRole(){
  const id=parseInt(document.getElementById('mRoleId').value)||0;
  const persianName=document.getElementById('mRolePersianName').value.trim();
  const name=document.getElementById('mRoleName').value.trim();
  const groupId=parseInt(document.getElementById('mRoleGroupId').value);
  if(!persianName||!name||!groupId){ toast('لطفاً همه فیلدها را پر کنید','error'); return; }
  if(id){
    const r=ROLES.find(x=>x.id===id); r.persianName=persianName; r.name=name; r.groupId=groupId;
    toast('نقش ویرایش شد','success');
  } else {
    const newId=Math.max(0,...ROLES.map(r=>r.id))+1;
    ROLES.push({id:newId,name,persianName,groupId}); ROLE_PERMS[newId]=[];
    toast('نقش جدید اضافه شد','success');
  }
  mRolesData=[...ROLES];
  mScreen('mRoleForm',false);
  mRenderRoles();
}

function mOpenPermsForm(roleId){
  mPermsRoleId = roleId;
  const r = getRoleById(roleId);
  document.getElementById('mPermsRoleName').textContent = r.persianName;
  const current = ROLE_PERMS[roleId]||[];
  const cats = {};
  ALL_PERMISSIONS.forEach(p=>{ if(!cats[p.cat]) cats[p.cat]=[]; cats[p.cat].push(p); });
  document.getElementById('mPermsBody').innerHTML = Object.entries(cats).map(([cat,perms])=>`
    <div style="margin-bottom:16px">
      <div class="m-perm-cat">${cat}</div>
      ${perms.map(p=>`<div class="m-perm-item">
        <input type="checkbox" class="ck" name="mPerm" value="${p.id}" ${current.includes(p.id)?'checked':''}/>
        <span>${p.label}</span>
      </div>`).join('')}
    </div>`).join('');
  mScreen('mPermsForm',true);
}

function mSavePerms(){
  if(!mPermsRoleId) return;
  ROLE_PERMS[mPermsRoleId] = [...document.querySelectorAll('input[name="mPerm"]:checked')].map(i=>i.value);
  mScreen('mPermsForm',false);
  mRenderRoles();
  toast('دسترسی‌های نقش ذخیره شد','success');
}

/* ================================================================ PERSONS MOBILE */
let mPersonsSearch = '';
let mPersonsGender = '';
let mPersonsAvatar = '';
let mPersonActionId = null;

function mGetFilteredPersons(){
  let rows = [...PERSONS];
  if(mPersonsSearch) rows=rows.filter(p=>p.name.includes(mPersonsSearch)||p.family.includes(mPersonsSearch)||p.mobile1.includes(mPersonsSearch));
  if(mPersonsGender) rows=rows.filter(p=>p.gender===parseInt(mPersonsGender));
  if(mPersonsAvatar==='1') rows=rows.filter(p=>p.avatar);
  else if(mPersonsAvatar==='0') rows=rows.filter(p=>!p.avatar);
  return rows;
}

function mRenderPersons(){
  const box=document.getElementById('mPersonList');
  if(!box) return;
  const rows=mGetFilteredPersons();
  const cnt=document.getElementById('mPersonCount');
  if(cnt) cnt.innerHTML=`<b>${faNum(rows.length)}</b> شخص`;
  if(!rows.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>شخصی پیدا نشد</h4><button class="btn btn-soft" onclick="mClearPersonFilter()"><i data-lucide="eraser"></i>پاک کردن</button></div>`;
    lucide.createIcons(); return;
  }
  const STATUS_C={0:'#94A3B8',1:'#16A34A',2:'#D97706',3:'#DC2626'};
  const STATUS_L={0:'نامشخص',1:'فعال',2:'غیرفعال',3:'مسدود'};
  const STATUS_CLS={0:'neutral',1:'success',2:'warning',3:'danger'};
  box.innerHTML=rows.map(p=>`<div class="m-card" style="cursor:default">
    <div class="accent" style="background:${STATUS_C[p.status]||'#94A3B8'}"></div>
    <button class="more-btn" onclick="mPersonActions(${p.id})"><i data-lucide="more-vertical"></i></button>
    <div class="m-card-top">
      <div style="flex-shrink:0">${avatarHTML(p,44)}</div>
      <div class="m-card-body">
        <div class="nm">${p.name} ${p.family}</div>
        <div class="cd">${p.mobile1}</div>
        <div class="m-card-badges">
          <span class="badge ${STATUS_CLS[p.status]}"><span class="dot"></span>${STATUS_L[p.status]}</span>
          ${p.gender===1?'<span class="badge info t-small">مرد</span>':'<span class="badge t-small" style="background:#FDF2F8;color:#BE185D">زن</span>'}
          ${p.avatar?'<span class="badge success t-small">آواتار ✓</span>':''}
        </div>
      </div>
    </div>
  </div>`).join('');
  mRenderPersonChips();
  lucide.createIcons();
}

function mRenderPersonChips(){
  const row=document.getElementById('mPersonChips');
  if(!row) return;
  const chips=[];
  if(mPersonsGender==='1') chips.push(`<span class="fchip"><span class="k">جنسیت:</span><span>مرد</span><span class="x" onclick="mRemovePersonChip('gender')"><i data-lucide="x"></i></span></span>`);
  if(mPersonsGender==='2') chips.push(`<span class="fchip"><span class="k">جنسیت:</span><span>زن</span><span class="x" onclick="mRemovePersonChip('gender')"><i data-lucide="x"></i></span></span>`);
  if(mPersonsAvatar==='1') chips.push(`<span class="fchip"><span class="k">آواتار:</span><span>دارد</span><span class="x" onclick="mRemovePersonChip('avatar')"><i data-lucide="x"></i></span></span>`);
  if(mPersonsAvatar==='0') chips.push(`<span class="fchip"><span class="k">آواتار:</span><span>ندارد</span><span class="x" onclick="mRemovePersonChip('avatar')"><i data-lucide="x"></i></span></span>`);
  row.innerHTML=chips.join('');
  const btn=document.getElementById('mPersonFilterBtn');
  const cnt=document.getElementById('mPersonFCount');
  const n=chips.length;
  if(btn) btn.classList.toggle('on',n>0);
  if(cnt){ cnt.textContent=faNum(n); cnt.classList.toggle('show',n>0); }
  lucide.createIcons();
}

function mRemovePersonChip(key){
  if(key==='gender') mPersonsGender='';
  if(key==='avatar') mPersonsAvatar='';
  mRenderPersons();
}

function mOnPersonSearch(v){ mPersonsSearch=v; mRenderPersons(); }

function mApplyPersonFilter(){
  mPersonsGender=document.getElementById('mFilterPersonGender').value;
  mPersonsAvatar=document.getElementById('mFilterPersonAvatar').value;
  mScreen('mPersonFilter',false);
  mRenderPersons();
}

function mClearPersonFilter(){
  mPersonsGender=''; mPersonsAvatar='';
  const g=document.getElementById('mFilterPersonGender'); if(g) g.value='';
  const a=document.getElementById('mFilterPersonAvatar'); if(a) a.value='';
  mRenderPersons();
}

function mPersonActions(id){
  mPersonActionId=id;
  const p=getPersonById(id);
  document.getElementById('mPersonActionTitle').textContent=personFullName(p);
  mSheet('mPersonAction',true);
}

function mPersonDo(act){
  mSheet('mPersonAction',false);
  if(act==='edit') mOpenPersonForm(mPersonActionId);
  if(act==='delete'){
    confirmDialog('آیا از حذف این شخص مطمئن هستید؟',()=>{
      const i=PERSONS.findIndex(p=>p.id===mPersonActionId);
      if(i>-1){ PERSONS.splice(i,1); mRenderPersons(); toast('شخص حذف شد','success'); }
    });
  }
}

function mOpenPersonForm(id){
  const p=id?getPersonById(id):null;
  document.getElementById('mPersonFormTitle').textContent=p?'ویرایش شخص':'افزودن شخص';
  document.getElementById('mPersonId').value=p?p.id:'';
  document.getElementById('mPersonName').value=p?p.name:'';
  document.getElementById('mPersonFamily').value=p?p.family:'';
  document.getElementById('mPersonFather').value=p?p.father:'';
  document.getElementById('mPersonNationalCode').value=p?p.nationalCode:'';
  document.getElementById('mPersonBirthday').value=p?p.birthday:'';
  document.getElementById('mPersonMobile1').value=p?p.mobile1:'';
  document.getElementById('mPersonMobile2').value=p?p.mobile2:'';
  document.getElementById('mPersonMobile3').value=p?p.mobile3:'';
  document.getElementById('mPersonStatus').value=p?p.status:1;
  document.querySelectorAll('input[name="mPersonGender"]').forEach(r=>{ r.checked=p?+r.value===p.gender:false; });
  if(!p){ const el=document.querySelector('input[name="mPersonGender"][value="1"]'); if(el) el.checked=true; }
  mScreen('mPersonForm',true);
}

function mSavePerson(){
  const id=parseInt(document.getElementById('mPersonId').value)||0;
  const name=document.getElementById('mPersonName').value.trim();
  const family=document.getElementById('mPersonFamily').value.trim();
  const mobile1=document.getElementById('mPersonMobile1').value.trim();
  if(!name||!family||!mobile1){ toast('نام، نام خانوادگی و موبایل الزامی هستند','error'); return; }
  const gEl=document.querySelector('input[name="mPersonGender"]:checked');
  const gender=gEl?parseInt(gEl.value):1;
  const status=parseInt(document.getElementById('mPersonStatus').value);
  if(id){
    const p=getPersonById(id);
    Object.assign(p,{name,family,father:document.getElementById('mPersonFather').value.trim(),
      nationalCode:document.getElementById('mPersonNationalCode').value.trim(),
      birthday:document.getElementById('mPersonBirthday').value.trim(),
      mobile1,mobile2:document.getElementById('mPersonMobile2').value.trim(),
      mobile3:document.getElementById('mPersonMobile3').value.trim(),gender,status});
    toast('شخص ویرایش شد','success');
  } else {
    const newId=Math.max(0,...PERSONS.map(p=>p.id))+1;
    PERSONS.push({id:newId,name,family,father:document.getElementById('mPersonFather').value.trim(),gender,
      nationalCode:document.getElementById('mPersonNationalCode').value.trim(),
      birthday:document.getElementById('mPersonBirthday').value.trim(),
      mobile1,mobile2:document.getElementById('mPersonMobile2').value.trim(),
      mobile3:document.getElementById('mPersonMobile3').value.trim(),
      status,avatar:false,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('شخص جدید اضافه شد','success');
  }
  mScreen('mPersonForm',false);
  mRenderPersons();
}

/* ================================================================ USERS MOBILE */
let mUsersSearch = '';
let mUserActionId = null;

function mGetUsers(){
  let rows=USERS.map(u=>{
    const p=getPersonById(u.personId)||{};
    const r=getRoleById(u.roleId)||{};
    const g=getGroupById(r.groupId)||{};
    return {...u,fullName:personFullName(p),mobile1:p.mobile1||'',roleGroup:g.persianName||'',roleName:r.persianName||''};
  });
  if(mUsersSearch) rows=rows.filter(u=>u.fullName.includes(mUsersSearch)||u.mobile1.includes(mUsersSearch));
  return rows;
}

function mRenderUsers(){
  const box=document.getElementById('mUserList');
  if(!box) return;
  const rows=mGetUsers();
  const cnt=document.getElementById('mUserCount');
  if(cnt) cnt.innerHTML=`<b>${faNum(rows.length)}</b> کاربر`;
  if(!rows.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>کاربری پیدا نشد</h4></div>`;
    lucide.createIcons(); return;
  }
  const STATUS_C={0:'#94A3B8',1:'#16A34A',2:'#D97706',3:'#DC2626'};
  const STATUS_L={0:'نامشخص',1:'فعال',2:'غیرفعال',3:'مسدود'};
  const STATUS_CLS={0:'neutral',1:'success',2:'warning',3:'danger'};
  box.innerHTML=rows.map(u=>{
    const p=getPersonById(u.personId);
    return `<div class="m-card" style="cursor:default">
      <div class="accent" style="background:${STATUS_C[u.status]||'#94A3B8'}"></div>
      <button class="more-btn" onclick="mUserActions(${u.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div style="flex-shrink:0">${avatarHTML(p,44)}</div>
        <div class="m-card-body">
          <div class="nm">${u.fullName}</div>
          <div class="cd">${u.mobile1}</div>
          <div class="m-card-badges">
            <span class="badge primary t-small">${u.roleGroup}</span>
            <span class="badge neutral t-small">${u.roleName}</span>
            <span class="badge ${STATUS_CLS[u.status]}"><span class="dot"></span>${STATUS_L[u.status]}</span>
          </div>
        </div>
      </div>
      <div class="m-card-foot">
        <div class="m-card-meta">
          <span>آخرین بازدید: ${u.lastVisit}</span>
          <span>لاگین: ${faNum(u.loginCount)}</span>
        </div>
      </div>
    </div>`;
  }).join('');
  lucide.createIcons();
}

function mOnUserSearch(v){ mUsersSearch=v; mRenderUsers(); }

function mUserActions(id){
  mUserActionId=id;
  const u=USERS.find(x=>x.id===id);
  const p=getPersonById(u.personId);
  document.getElementById('mUserActionTitle').textContent=personFullName(p);
  mSheet('mUserAction',true);
}

function mUserDo(act){
  mSheet('mUserAction',false);
  if(act==='devices') mOpenDevices(mUserActionId);
  if(act==='edit') mOpenUserEdit(mUserActionId);
  if(act==='delete'){
    confirmDialog('آیا از حذف این کاربر مطمئن هستید؟',()=>{
      const i=USERS.findIndex(u=>u.id===mUserActionId);
      if(i>-1){ USERS.splice(i,1); mRenderUsers(); toast('کاربر حذف شد','success'); }
    });
  }
}

function mOpenDevices(userId){
  const u=USERS.find(x=>x.id===userId);
  const p=getPersonById(u?u.personId:0);
  document.getElementById('mDevicesUserName').textContent=p?personFullName(p):'—';
  const devs=USER_DEVICES[userId]||[];
  const osIcon=(os)=>os==='ios'?'<i data-lucide="smartphone" style="color:#555"></i>':os==='android'?'<i data-lucide="smartphone" style="color:#3DDC84"></i>':'<i data-lucide="monitor" style="color:#2563EB"></i>';
  const body=document.getElementById('mDevicesBody');
  if(!devs.length){
    body.innerHTML=`<div style="text-align:center;padding:30px;color:var(--text-muted)"><i data-lucide="smartphone-nfc" style="width:40px;height:40px;margin-bottom:10px"></i><p>دستگاهی ثبت نشده</p></div>`;
  } else {
    body.innerHTML=devs.map(d=>`<div class="m-dev-row">
      <div class="m-dev-ico">${osIcon(d.os)}</div>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:600">${d.device}</div>
        <div style="font-size:12px;color:var(--text-muted)">${d.lastSeen}</div>
      </div>
      <button class="act-i del" onclick="mDeleteDevice('${d.id}',${userId})"><i data-lucide="trash-2"></i></button>
    </div>`).join('');
  }
  lucide.createIcons();
  mScreen('mDevicesForm',true);
}

function mDeleteDevice(devId,userId){
  const devs=USER_DEVICES[userId];
  if(!devs) return;
  const i=devs.findIndex(d=>d.id===devId);
  if(i>-1){ devs.splice(i,1); mOpenDevices(userId); toast('دستگاه حذف شد','success'); }
}

function mOpenUserEdit(userId){
  const u=USERS.find(x=>x.id===userId);
  if(!u) return;
  const p=getPersonById(u.personId);
  document.getElementById('mEditUserId').value=userId;
  document.getElementById('mEditUserName').textContent=personFullName(p);
  document.getElementById('mEditUserMaxMobile').value=u.maxMobile;
  mScreen('mUserEditForm',true);
}

function mDoEditUser(){
  const id=parseInt(document.getElementById('mEditUserId').value);
  const maxMobile=parseInt(document.getElementById('mEditUserMaxMobile').value)||1;
  const u=USERS.find(x=>x.id===id);
  if(u){ u.maxMobile=maxMobile; }
  mScreen('mUserEditForm',false);
  mRenderUsers();
  toast('کاربر ویرایش شد','success');
}

function mSaveUser(){
  const personId=parseInt(document.getElementById('mAddUserPersonSel').value)||0;
  const roleId=parseInt(document.getElementById('mAddUserRoleSel').value)||0;
  if(!personId){ toast('لطفاً یک شخص انتخاب کنید','error'); return; }
  if(USERS.find(u=>u.personId===personId)){ toast('این شخص قبلاً کاربر است','error'); return; }
  const newId=Math.max(0,...USERS.map(u=>u.id))+1;
  USERS.push({id:newId,personId,roleId,maxMobile:2,loginCount:0,createdAt:'۱۴۰۴/۰۳/۰۴',lastVisit:'—',status:1,creator:'مهراد رستمی'});
  mScreen('mUserAddForm',false);
  mRenderUsers();
  toast('کاربر جدید اضافه شد','success');
}

function mInitAddUserForm(){
  const pSel=document.getElementById('mAddUserPersonSel');
  const rSel=document.getElementById('mAddUserRoleSel');
  if(pSel) pSel.innerHTML=PERSONS.map(p=>`<option value="${p.id}">${personFullName(p)} · ${p.mobile1}</option>`).join('');
  if(rSel) rSel.innerHTML=ROLES.map(r=>`<option value="${r.id}">${r.persianName} (${getGroupById(r.groupId).persianName})</option>`).join('');
}

/* ================================================================ SYS USERS MOBILE */
let mSysSearch2='';
let mSysActionId=null;

function mGetSysUsers(){
  let rows=[...SYS_USERS];
  if(mSysSearch2) rows=rows.filter(u=>u.fullName.includes(mSysSearch2)||u.username.toLowerCase().includes(mSysSearch2.toLowerCase()));
  return rows;
}

function mRenderSysUsers(){
  const box=document.getElementById('mSysList');
  if(!box) return;
  const rows=mGetSysUsers();
  const cnt=document.getElementById('mSysCount');
  if(cnt) cnt.innerHTML=`<b>${faNum(rows.length)}</b> کاربر سیستم`;
  if(!rows.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>کاربری پیدا نشد</h4></div>`;
    lucide.createIcons(); return;
  }
  box.innerHTML=rows.map(u=>{
    const roleChips=u.roleIds.map(rid=>`<span class="badge neutral t-small">${getRoleById(rid).persianName}</span>`).join(' ');
    const ltLabel=u.locationType===1?'استان':u.locationType===2?'شهرستان':'بخش';
    return `<div class="m-card" style="cursor:default">
      <div class="accent" style="background:${u.status===1?'#16A34A':'#94A3B8'}"></div>
      <button class="more-btn" onclick="mSysActions(${u.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="user-cog"></i></div>
        <div class="m-card-body">
          <div class="nm">${u.fullName}</div>
          <div class="cd" dir="ltr">${u.username}</div>
          <div class="m-card-badges">${roleChips}</div>
        </div>
      </div>
      <div class="m-card-foot">
        <div class="m-card-meta">
          <span class="badge info t-small">${ltLabel}</span>
          <span class="t-caption">${u.locationIds.join('، ')}</span>
        </div>
        ${u.status===1?'<span class="badge success t-small"><span class="dot"></span>فعال</span>':'<span class="badge warning t-small"><span class="dot"></span>غیرفعال</span>'}
      </div>
    </div>`;
  }).join('');
  lucide.createIcons();
}

function mOnSysSearch(v){ mSysSearch2=v; mRenderSysUsers(); }

function mSysActions(id){
  mSysActionId=id;
  const u=SYS_USERS.find(x=>x.id===id);
  document.getElementById('mSysActionTitle').textContent=u.fullName;
  mSheet('mSysAction',true);
}

function mSysDo(act){
  mSheet('mSysAction',false);
  if(act==='edit') mOpenSysUserForm(mSysActionId);
  if(act==='delete'){
    confirmDialog('آیا از حذف این کاربر سیستم مطمئن هستید؟',()=>{
      const i=SYS_USERS.findIndex(u=>u.id===mSysActionId);
      if(i>-1){ SYS_USERS.splice(i,1); mRenderSysUsers(); toast('کاربر سیستم حذف شد','success'); }
    });
  }
}

function mOpenSysUserForm(id){
  const u=id?SYS_USERS.find(x=>x.id===id):null;
  document.getElementById('mSysFormTitle').textContent=u?'ویرایش کاربر سیستم':'افزودن کاربر سیستم';
  document.getElementById('mSysUserId').value=u?u.id:'';
  document.getElementById('mSysFullName').value=u?u.fullName:'';
  document.getElementById('mSysUsername').value=u?u.username:'';
  document.getElementById('mSysMobile').value=u?u.mobile:'';
  document.getElementById('mSysStatus').value=u?u.status:1;
  document.getElementById('mSysPassword').value='';
  document.getElementById('mSysPasswordConfirm').value='';

  // Roles
  const sysRoles=getSysRoles();
  document.getElementById('mSysRolesContainer').innerHTML=sysRoles.map(r=>`<div class="m-perm-item">
    <input type="checkbox" class="ck" name="mSysRole" value="${r.id}" ${u&&u.roleIds.includes(r.id)?'checked':''}/>
    <span>${r.persianName}</span>
  </div>`).join('');

  // Location type
  const lt=u?u.locationType:1;
  document.querySelectorAll('input[name="mSysLocType"]').forEach(r=>{ r.checked=+r.value===lt; });
  mRenderSysLocs(lt,u?u.locationIds:[]);

  mScreen('mSysUserForm',true);
}

function mRenderSysLocs(lt,selected){
  const opts=LOC_OPTIONS[lt]||[];
  document.getElementById('mSysLocsContainer').innerHTML=opts.map(o=>`<div class="m-perm-item">
    <input type="checkbox" class="ck" name="mSysLoc" value="${o}" ${selected.includes(o)?'checked':''}/>
    <span>${o}</span>
  </div>`).join('');
}

function mOnSysLocType(val){
  mRenderSysLocs(parseInt(val),[]);
}

function mSaveSysUser(){
  const id=parseInt(document.getElementById('mSysUserId').value)||0;
  const fullName=document.getElementById('mSysFullName').value.trim();
  const username=document.getElementById('mSysUsername').value.trim();
  const mobile=document.getElementById('mSysMobile').value.trim();
  const status=parseInt(document.getElementById('mSysStatus').value);
  const password=document.getElementById('mSysPassword').value;
  const passwordConfirm=document.getElementById('mSysPasswordConfirm').value;
  if(!fullName||!username||!mobile){ toast('نام کامل، نام کاربری و موبایل الزامی هستند','error'); return; }
  if(!id&&!password){ toast('رمز عبور برای کاربر جدید الزامی است','error'); return; }
  if(password&&password!==passwordConfirm){ toast('رمز عبور و تکرار آن یکسان نیستند','error'); return; }
  const roleIds=[...document.querySelectorAll('input[name="mSysRole"]:checked')].map(i=>parseInt(i.value));
  if(!roleIds.length){ toast('حداقل یک نقش انتخاب کنید','error'); return; }
  const ltEl=document.querySelector('input[name="mSysLocType"]:checked');
  const locationType=ltEl?parseInt(ltEl.value):1;
  const locationIds=[...document.querySelectorAll('input[name="mSysLoc"]:checked')].map(i=>i.value);
  if(id){
    const u=SYS_USERS.find(x=>x.id===id);
    Object.assign(u,{fullName,username,mobile,roleIds,locationType,locationIds,status});
    toast('کاربر سیستم ویرایش شد','success');
  } else {
    const newId=Math.max(0,...SYS_USERS.map(u=>u.id))+1;
    SYS_USERS.push({id:newId,fullName,username,mobile,roleIds,locationType,locationIds,status,createdAt:'۱۴۰۴/۰۳/۰۴'});
    toast('کاربر سیستم جدید اضافه شد','success');
  }
  mScreen('mSysUserForm',false);
  mRenderSysUsers();
}

/* ================================================================ INIT */
document.addEventListener('DOMContentLoaded',()=>{
  lucide.createIcons();

  if(document.getElementById('mGroupList')){ mRenderGroups(); }
  if(document.getElementById('mRoleList')){ mRenderRoles(); }
  if(document.getElementById('mPersonList')){ mRenderPersons(); }
  if(document.getElementById('mUserList')){
    mRenderUsers();
    mInitAddUserForm();
  }
  if(document.getElementById('mSysList')){ mRenderSysUsers(); }
});
