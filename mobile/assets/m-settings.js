/* ============================================================
   m-settings.js — Mobile Settings (تنظیمات پایه)
   Reuses data + helpers from ../assets/settings.js
   ============================================================ */

function mDrawer(open){
  document.getElementById('mDrawer').classList.toggle('open',open);
  document.getElementById('mDrawerOv').classList.toggle('open',open);
}
function mSheet(id,open){ const el=document.getElementById(id); if(el) el.classList.toggle('open',open); }
function mScreen(id,open){ const el=document.getElementById(id); if(el) el.classList.toggle('open',open); }

/* ================================================================ MAP CATEGORIES */
let mMcActionId = null;
let mMcData = [];

function mRenderMapCats(){
  const box = document.getElementById('mMapCatList');
  if(!box) return;
  mMcData = [...MAP_CATS];
  const q = document.getElementById('mMcSearch')?.value || '';
  if(q) mMcData = mMcData.filter(r=>r.title.includes(q));
  if(!mMcData.length){
    box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`;
    lucide.createIcons(); return;
  }
  box.innerHTML = mMcData.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:var(--primary)"></div>
      <button class="more-btn" onclick="mMcActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="layers"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">${r.createdAt}</div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mMcActions(id){
  mMcActionId=id;
  const r=MAP_CATS.find(x=>x.id===id);
  document.getElementById('mMcActionTitle').textContent=r.title;
  mSheet('mMcActionSheet',true);
}
function mMcDo(act){
  mSheet('mMcActionSheet',false);
  if(act==='edit') mOpenMcForm(mMcActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ MAP_CATS.splice(MAP_CATS.findIndex(x=>x.id===mMcActionId),1); mRenderMapCats(); toast('حذف شد','success'); });
}
function mOpenMcForm(id){
  const r=id?MAP_CATS.find(x=>x.id===id):null;
  document.getElementById('mMcFormTitle').textContent=r?'ویرایش دسته':'افزودن دسته';
  document.getElementById('mMcId').value=r?r.id:'';
  document.getElementById('mMcTitle').value=r?r.title:'';
  mScreen('mMcForm',true);
}
function mSaveMapCat(){
  const id=parseInt(document.getElementById('mMcId').value)||0;
  const title=document.getElementById('mMcTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=MAP_CATS.find(x=>x.id===id); r.title=title; r.updatedAt='۱۴۰۴/۰۴/۱۳'; toast('ویرایش شد','success'); }
  else { MAP_CATS.push({id:Math.max(0,...MAP_CATS.map(x=>x.id))+1,title,createdAt:'۱۴۰۴/۰۴/۱۳',updatedAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mMcForm',false); mRenderMapCats();
}

/* ================================================================ AD TYPES */
let mAtActionId = null;
function mRenderAdTypes(){
  const box=document.getElementById('mAdTypeList');
  if(!box) return;
  let data=[...AD_TYPES];
  const q=document.getElementById('mAtSearch')?.value||'';
  if(q) data=data.filter(r=>r.title.includes(q));
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:#0891b2"></div>
      <button class="more-btn" onclick="mAtActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:#e0f2fe;color:#0891b2"><i data-lucide="tag"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">${r.createdAt}</div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mAtActions(id){ mAtActionId=id; document.getElementById('mAtActionTitle').textContent=AD_TYPES.find(x=>x.id===id)?.title||''; mSheet('mAtActionSheet',true); }
function mAtDo(act){
  mSheet('mAtActionSheet',false);
  if(act==='edit') mOpenAtForm(mAtActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ AD_TYPES.splice(AD_TYPES.findIndex(x=>x.id===mAtActionId),1); mRenderAdTypes(); toast('حذف شد','success'); });
}
function mOpenAtForm(id){
  const r=id?AD_TYPES.find(x=>x.id===id):null;
  document.getElementById('mAtFormTitle').textContent=r?'ویرایش نوع':'افزودن نوع آگهی';
  document.getElementById('mAtId').value=r?r.id:'';
  document.getElementById('mAtTitle').value=r?r.title:'';
  mScreen('mAtForm',true);
}
function mSaveAdType(){
  const id=parseInt(document.getElementById('mAtId').value)||0;
  const title=document.getElementById('mAtTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ AD_TYPES.find(x=>x.id===id).title=title; toast('ویرایش شد','success'); }
  else { AD_TYPES.push({id:Math.max(0,...AD_TYPES.map(x=>x.id))+1,title,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mAtForm',false); mRenderAdTypes();
}

/* ================================================================ USER TYPES */
let mUtActionId = null;
function mRenderUserTypes(){
  const box=document.getElementById('mUserTypeList');
  if(!box) return;
  let data=[...USER_TYPES];
  const q=document.getElementById('mUtSearch')?.value||'';
  if(q) data=data.filter(r=>r.title.includes(q));
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:#16a34a"></div>
      <button class="more-btn" onclick="mUtActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:#dcfce7;color:#16a34a"><i data-lucide="user-check"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">اولویت: ${faNum(r.priority)} · ${r.createdAt}</div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mUtActions(id){ mUtActionId=id; document.getElementById('mUtActionTitle').textContent=USER_TYPES.find(x=>x.id===id)?.title||''; mSheet('mUtActionSheet',true); }
function mUtDo(act){
  mSheet('mUtActionSheet',false);
  if(act==='edit') mOpenUtForm(mUtActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ USER_TYPES.splice(USER_TYPES.findIndex(x=>x.id===mUtActionId),1); mRenderUserTypes(); toast('حذف شد','success'); });
}
function mOpenUtForm(id){
  const r=id?USER_TYPES.find(x=>x.id===id):null;
  document.getElementById('mUtFormTitle').textContent=r?'ویرایش نوع':'افزودن نوع کاربری';
  document.getElementById('mUtId').value=r?r.id:'';
  document.getElementById('mUtTitle').value=r?r.title:'';
  document.getElementById('mUtPriority').value=r?r.priority:'';
  mScreen('mUtForm',true);
}
function mSaveUserType(){
  const id=parseInt(document.getElementById('mUtId').value)||0;
  const title=document.getElementById('mUtTitle').value.trim();
  const priority=parseInt(document.getElementById('mUtPriority').value)||0;
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=USER_TYPES.find(x=>x.id===id); r.title=title; r.priority=priority; toast('ویرایش شد','success'); }
  else { USER_TYPES.push({id:Math.max(0,...USER_TYPES.map(x=>x.id))+1,title,priority,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mUtForm',false); mRenderUserTypes();
}

/* ================================================================ PROPERTY TYPES */
let mPtActionId = null;
function mRenderPropTypes(){
  const box=document.getElementById('mPropTypeList');
  if(!box) return;
  let data=[...PROPERTY_TYPES];
  const q=document.getElementById('mPtSearch')?.value||'';
  if(q) data=data.filter(r=>r.title.includes(q));
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:#ea580c"></div>
      <button class="more-btn" onclick="mPtActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:#ffedd5;color:#ea580c"><i data-lucide="home"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">اولویت: ${faNum(r.priority)} · ${r.createdAt}</div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mPtActions(id){ mPtActionId=id; document.getElementById('mPtActionTitle').textContent=PROPERTY_TYPES.find(x=>x.id===id)?.title||''; mSheet('mPtActionSheet',true); }
function mPtDo(act){
  mSheet('mPtActionSheet',false);
  if(act==='edit') mOpenPtForm(mPtActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ PROPERTY_TYPES.splice(PROPERTY_TYPES.findIndex(x=>x.id===mPtActionId),1); mRenderPropTypes(); toast('حذف شد','success'); });
}
function mOpenPtForm(id){
  const r=id?PROPERTY_TYPES.find(x=>x.id===id):null;
  document.getElementById('mPtFormTitle').textContent=r?'ویرایش نوع':'افزودن نوع ملک';
  document.getElementById('mPtId').value=r?r.id:'';
  document.getElementById('mPtTitle').value=r?r.title:'';
  document.getElementById('mPtPriority').value=r?r.priority:'';
  mScreen('mPtForm',true);
}
function mSavePropType(){
  const id=parseInt(document.getElementById('mPtId').value)||0;
  const title=document.getElementById('mPtTitle').value.trim();
  const priority=parseInt(document.getElementById('mPtPriority').value)||0;
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=PROPERTY_TYPES.find(x=>x.id===id); r.title=title; r.priority=priority; toast('ویرایش شد','success'); }
  else { PROPERTY_TYPES.push({id:Math.max(0,...PROPERTY_TYPES.map(x=>x.id))+1,title,priority,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mPtForm',false); mRenderPropTypes();
}

/* ================================================================ ATTRIBUTE GROUPS */
let mAgActionId = null;
function mRenderAttrGroups(){
  const box=document.getElementById('mAttrGroupList');
  if(!box) return;
  let data=[...ATTR_GROUPS];
  const q=document.getElementById('mAgSearch')?.value||'';
  if(q) data=data.filter(r=>r.title.includes(q));
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:var(--primary)"></div>
      <button class="more-btn" onclick="mAgActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="layout-list"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">ترتیب: ${faNum(r.priority)} · ${faNum(r.cellCount)} ستون · ${r.createdAt}</div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mAgActions(id){ mAgActionId=id; document.getElementById('mAgActionTitle').textContent=ATTR_GROUPS.find(x=>x.id===id)?.title||''; mSheet('mAgActionSheet',true); }
function mAgDo(act){
  mSheet('mAgActionSheet',false);
  if(act==='edit') mOpenAgForm(mAgActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ ATTR_GROUPS.splice(ATTR_GROUPS.findIndex(x=>x.id===mAgActionId),1); mRenderAttrGroups(); toast('حذف شد','success'); });
}
function mOpenAgForm(id){
  const r=id?ATTR_GROUPS.find(x=>x.id===id):null;
  document.getElementById('mAgFormTitle').textContent=r?'ویرایش گروه':'افزودن گروه فیلد';
  document.getElementById('mAgId').value=r?r.id:'';
  document.getElementById('mAgTitle').value=r?r.title:'';
  document.getElementById('mAgPriority').value=r?r.priority:'';
  document.getElementById('mAgCellCount').value=r?r.cellCount:2;
  mScreen('mAgForm',true);
}
function mSaveAttrGroup(){
  const id=parseInt(document.getElementById('mAgId').value)||0;
  const title=document.getElementById('mAgTitle').value.trim();
  const priority=parseInt(document.getElementById('mAgPriority').value)||0;
  const cellCount=parseInt(document.getElementById('mAgCellCount').value)||2;
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=ATTR_GROUPS.find(x=>x.id===id); Object.assign(r,{title,priority,cellCount}); toast('ویرایش شد','success'); }
  else { ATTR_GROUPS.push({id:Math.max(0,...ATTR_GROUPS.map(x=>x.id))+1,title,priority,cellCount,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mAgForm',false); mRenderAttrGroups();
}

/* ================================================================ GUILDS */
let mGuActionId = null;
function mRenderGuilds(){
  const box=document.getElementById('mGuildList');
  if(!box) return;
  let data=[...GUILDS];
  const q=document.getElementById('mGuSearch')?.value||'';
  if(q) data=data.filter(r=>r.title.includes(q));
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:#9333ea"></div>
      <button class="more-btn" onclick="mGuActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:#f3e8ff;color:#9333ea"><i data-lucide="briefcase"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.title}</div>
          <div class="cd">${priceLabel(r.price)} · ضریب ${r.coefficient}</div>
          <div class="m-card-badges">
            ${r.showInRating?`<span class="badge success t-small">نمایش در ارزیابی</span>`:`<span class="badge neutral t-small">بدون ارزیابی</span>`}
          </div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mGuActions(id){ mGuActionId=id; document.getElementById('mGuActionTitle').textContent=GUILDS.find(x=>x.id===id)?.title||''; mSheet('mGuActionSheet',true); }
function mGuDo(act){
  mSheet('mGuActionSheet',false);
  if(act==='edit') mOpenGuForm(mGuActionId);
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ GUILDS.splice(GUILDS.findIndex(x=>x.id===mGuActionId),1); mRenderGuilds(); toast('حذف شد','success'); });
}
function mOpenGuForm(id){
  const r=id?GUILDS.find(x=>x.id===id):null;
  document.getElementById('mGuFormTitle').textContent=r?'ویرایش گروه':'افزودن گروه صنفی';
  document.getElementById('mGuId').value=r?r.id:'';
  document.getElementById('mGuTitle').value=r?r.title:'';
  document.getElementById('mGuPrice').value=r?r.price:'';
  document.getElementById('mGuCoefficient').value=r?r.coefficient:'1';
  document.getElementById('mGuShowInRating').value=r?(r.showInRating?'1':'0'):'0';
  mScreen('mGuForm',true);
}
function mSaveGuild(){
  const id=parseInt(document.getElementById('mGuId').value)||0;
  const title=document.getElementById('mGuTitle').value.trim();
  const price=parseInt(document.getElementById('mGuPrice').value)||0;
  const coefficient=parseFloat(document.getElementById('mGuCoefficient').value)||1;
  const showInRating=document.getElementById('mGuShowInRating').value==='1';
  if(!title){ toast('نام الزامی است','error'); return; }
  if(id){ const r=GUILDS.find(x=>x.id===id); Object.assign(r,{title,price,coefficient,showInRating}); toast('ویرایش شد','success'); }
  else { GUILDS.push({id:Math.max(0,...GUILDS.map(x=>x.id))+1,title,price,coefficient,showInRating,image:false,createdAt:'۱۴۰۴/۰۴/۱۳'}); toast('اضافه شد','success'); }
  mScreen('mGuForm',false); mRenderGuilds();
}

/* ================================================================ REGIONS */
let mRegTab = 1;
function mRenderRegions(){
  const box=document.getElementById('mRegionList');
  if(!box) return;
  const rt=REGION_TYPES[mRegTab];
  let data=[...rt.data];
  const q=document.getElementById('mRegSearch')?.value||'';
  if(q) data=data.filter(r=>r.name.includes(q));
  // update tab chips
  document.querySelectorAll('.m-reg-tab').forEach(b=>{
    b.classList.toggle('active', parseInt(b.dataset.tab)===mRegTab);
  });
  const tabLabel=document.getElementById('mRegTabLabel');
  if(tabLabel) tabLabel.textContent=rt.label;
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="map-pin"></i></div><h4>${rt.label}ی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(r=>`
    <div class="m-card">
      <div class="accent" style="background:#0f766e"></div>
      <button class="more-btn" onclick="mRegActions(${r.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:#ccfbf1;color:#0f766e"><i data-lucide="map-pin"></i></div>
        <div class="m-card-body">
          <div class="nm">${r.name}</div>
          <div class="cd">${r.parentName?`${rt.parentLabel}: ${r.parentName} · `:''}<span dir="ltr" style="font-family:monospace">${r.gisId||'—'}</span></div>
        </div>
      </div>
    </div>`).join('');
  lucide.createIcons();
}
function mSwitchRegTab(t){ mRegTab=t; document.getElementById('mRegSearch').value=''; mRenderRegions(); }
let mRegActionId=null;
function mRegActions(id){ mRegActionId=id; const r=REGION_TYPES[mRegTab].data.find(x=>x.id===id); document.getElementById('mRegActionTitle').textContent=r?.name||''; mSheet('mRegActionSheet',true); }
function mRegDo(act){
  mSheet('mRegActionSheet',false);
  if(act==='edit') mOpenRegForm(mRegActionId);
  if(act==='delete'){
    const rt=REGION_TYPES[mRegTab];
    confirmDialog(`حذف شود؟`,()=>{ const i=rt.data.findIndex(x=>x.id===mRegActionId); if(i>-1){ rt.data.splice(i,1); mRenderRegions(); toast('حذف شد','success'); } });
  }
}
function mOpenRegForm(id){
  const rt=REGION_TYPES[mRegTab];
  const r=id?rt.data.find(x=>x.id===id):null;
  document.getElementById('mRegFormTitle').textContent=r?`ویرایش ${rt.label}`:`افزودن ${rt.label}`;
  document.getElementById('mRegId').value=r?r.id:'';
  document.getElementById('mRegName').value=r?r.name:'';
  document.getElementById('mRegGisId').value=r?r.gisId||'':'';
  const parentRow=document.getElementById('mRegParentRow');
  if(rt.parentType){
    parentRow.style.display='';
    document.getElementById('mRegParentLabel').textContent=rt.parentLabel;
    const parentData=REGION_TYPES[rt.parentType]?.data||[];
    document.getElementById('mRegParentId').innerHTML=`<option value="">انتخاب کنید</option>`+parentData.map(p=>`<option value="${p.id}" ${r&&r.parentId===p.id?'selected':''}>${p.name}</option>`).join('');
  } else { parentRow.style.display='none'; }
  mScreen('mRegForm',true);
}
function mSaveRegion(){
  const rt=REGION_TYPES[mRegTab];
  const id=parseInt(document.getElementById('mRegId').value)||0;
  const name=document.getElementById('mRegName').value.trim();
  const gisId=document.getElementById('mRegGisId').value.trim();
  if(!name){ toast('نام الزامی است','error'); return; }
  const parentId=parseInt(document.getElementById('mRegParentId')?.value)||null;
  const parentName=parentId?REGION_TYPES[rt.parentType]?.data.find(x=>x.id===parentId)?.name||null:null;
  if(id){ const r=rt.data.find(x=>x.id===id); Object.assign(r,{name,gisId,parentId,parentName}); toast('ویرایش شد','success'); }
  else { rt.data.push({id:Math.max(0,...rt.data.map(x=>x.id))+1,name,gisId,parentId,parentName}); toast('اضافه شد','success'); }
  mScreen('mRegForm',false); mRenderRegions();
}

/* ================================================================ BASE SETTINGS */
function mRenderBaseSettings(){
  const box=document.getElementById('mBaseSettingsList');
  if(!box) return;
  box.innerHTML=BASE_SETTINGS.map(s=>`
    <div class="m-setting-row">
      <div class="m-setting-label">${s.label}</div>
      <div class="m-setting-key">${s.key}</div>
      <input class="m-setting-input" type="${s.type===2?'number':'text'}" id="mBs_${s.key}" value="${s.value}" ${s.type!==2?'dir="ltr"':''} placeholder="${s.type===2?'عدد':'متن'}"/>
    </div>`).join('');
}
function mSaveBaseSettings(){
  BASE_SETTINGS.forEach(s=>{ const el=document.getElementById('mBs_'+s.key); if(el) s.value=el.value; });
  toast('تنظیمات ذخیره شد','success');
}

/* ================================================================ SUBSCRIPTION PRICE */
let mSubTab='base';
function mSwitchSubTab(t){
  mSubTab=t;
  document.querySelectorAll('.m-sub-tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));
  document.getElementById('mSubBasePanel').style.display=t==='base'?'':'none';
  document.getElementById('mSubMonthsPanel').style.display=t==='months'?'':'none';
}
function mRenderSubPrices(){
  const base=document.getElementById('mSubBaseList');
  const months=document.getElementById('mSubMonthsList');
  if(base) base.innerHTML=SUB_PRICES_BASE.map(s=>`
    <div class="m-price-row">
      <div class="m-price-label">${s.label}</div>
      <div class="m-price-input-wrap"><input type="number" id="mSub_${s.key}" value="${s.value}" class="m-price-input" dir="ltr"/><span class="m-price-unit">تومان</span></div>
    </div>`).join('');
  if(months) months.innerHTML=SUB_PRICES_MONTHS.map(s=>`
    <div class="m-month-card">
      <div class="m-month-label">${s.label.replace('ضریب ','')}</div>
      <input type="number" id="mSub_${s.key}" value="${s.value}" class="m-month-input" min="0" max="100" dir="ltr"/>
      <div class="m-month-unit">%</div>
    </div>`).join('');
}
function mSaveSubPrices(){
  const arr=mSubTab==='base'?SUB_PRICES_BASE:SUB_PRICES_MONTHS;
  arr.forEach(s=>{ const el=document.getElementById('mSub_'+s.key); if(el) s.value=parseFloat(el.value)||0; });
  toast('ذخیره شد','success');
}

/* ================================================================ ATTRIBUTES */
let mAttrData=[], mAttrActionId=null;
function mRenderAttributes(){
  const box=document.getElementById('mAttrList');
  if(!box) return;
  mAttrData=[...ATTRIBUTES];
  const q=document.getElementById('mAttrSearch')?.value||'';
  const gf=document.getElementById('mAttrGroupF')?.value||'';
  if(q) mAttrData=mAttrData.filter(a=>a.title.includes(q)||a.name.includes(q));
  if(gf) mAttrData=mAttrData.filter(a=>a.groupId===parseInt(gf));
  if(!mAttrData.length){ box.innerHTML=`<div class="empty" style="padding:50px 20px"><div class="e-ic"><i data-lucide="search-x"></i></div><h4>شاخصی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=mAttrData.map(a=>{
    const g=ATTR_GROUPS.find(x=>x.id===a.groupId);
    return `<div class="m-card">
      <div class="accent" style="background:var(--primary)"></div>
      <button class="more-btn" onclick="mAttrActions(${a.id})"><i data-lucide="more-vertical"></i></button>
      <div class="m-card-top">
        <div class="m-thumb" style="background:var(--primary-soft);color:var(--primary)"><i data-lucide="sliders-horizontal"></i></div>
        <div class="m-card-body">
          <div class="nm">${a.title}</div>
          <div class="cd" dir="ltr" style="font-family:monospace;font-size:11px">${a.name}</div>
          <div class="m-card-badges">
            ${attrTypeBadge(a.type)}
            ${g?`<span class="badge neutral t-small">${g.title}</span>`:''}
            ${a.required?`<span class="badge warning t-small">الزامی</span>`:''}
          </div>
        </div>
      </div>
    </div>`;
  }).join('');
  lucide.createIcons();
}
function mAttrActions(id){ mAttrActionId=id; document.getElementById('mAttrActionTitle').textContent=ATTRIBUTES.find(x=>x.id===id)?.title||''; mSheet('mAttrActionSheet',true); }
function mAttrDo(act){
  mSheet('mAttrActionSheet',false);
  if(act==='edit') location.href='../attribute-form.html?id='+mAttrActionId;
  if(act==='delete') confirmDialog('حذف شود؟',()=>{ ATTRIBUTES.splice(ATTRIBUTES.findIndex(x=>x.id===mAttrActionId),1); mRenderAttributes(); toast('حذف شد','success'); });
}

/* ================================================================ AD/REQUEST GROUPS (tree) */
function mRenderTree(data, boxId, entity){
  const box=document.getElementById(boxId);
  if(!box) return;
  if(!data.length){ box.innerHTML=`<div class="empty" style="padding:40px 20px"><div class="e-ic"><i data-lucide="inbox"></i></div><h4>موردی پیدا نشد</h4></div>`; lucide.createIcons(); return; }
  box.innerHTML=data.map(root=>mTreeNode(root,entity,0)).join('');
  lucide.createIcons();
}
function mTreeNode(node,entity,depth){
  const indent=depth*20;
  const hasChildren=node.children&&node.children.length;
  const icons=['tag','user','home'];
  const colors=['var(--primary)','#0891b2','#16a34a'];
  return `<div style="padding-right:${indent}px">
    <div class="m-tree-row">
      <i data-lucide="${icons[depth]||'circle'}" style="width:14px;height:14px;color:${colors[depth]||'var(--text-muted)'}"></i>
      <span class="m-tree-name">${node.title}</span>
      <div class="m-tree-actions">
        ${depth<2?`<button class="m-iconbtn" style="width:28px;height:28px" onclick="mOpenTreeForm('${entity}',${node.id},${depth+1})"><i data-lucide="plus"></i></button>`:''}
        <button class="m-iconbtn" style="width:28px;height:28px" onclick="mOpenTreeEdit('${entity}',${node.id},${depth})"><i data-lucide="pencil"></i></button>
        <button class="m-iconbtn" style="width:28px;height:28px;color:var(--danger)" onclick="mDelTree('${entity}',${node.id})"><i data-lucide="trash-2"></i></button>
      </div>
    </div>
    ${hasChildren?node.children.map(c=>mTreeNode(c,entity,depth+1)).join(''):''}
  </div>`;
}
function mOpenTreeForm(entity,parentId,depth){
  const levelLabel=depth===0?'نوع':(depth===1?'نوع کاربری':'نوع ملک');
  document.getElementById('mTreeFormTitle').textContent=`افزودن ${levelLabel}`;
  document.getElementById('mTreeEntity').value=entity;
  document.getElementById('mTreeParentId').value=parentId||0;
  document.getElementById('mTreeDepth').value=depth;
  document.getElementById('mTreeId').value='';
  document.getElementById('mTreeTitle').value='';
  mScreen('mTreeForm',true);
}
function mOpenTreeEdit(entity,id,depth){
  const data=entity==='ad'?AD_GROUPS:REQUEST_GROUPS;
  const node=findTreeNode(data,id);
  const levelLabel=depth===0?'نوع':(depth===1?'نوع کاربری':'نوع ملک');
  document.getElementById('mTreeFormTitle').textContent=`ویرایش ${levelLabel}`;
  document.getElementById('mTreeEntity').value=entity;
  document.getElementById('mTreeParentId').value='';
  document.getElementById('mTreeDepth').value=depth;
  document.getElementById('mTreeId').value=id;
  document.getElementById('mTreeTitle').value=node?node.title:'';
  mScreen('mTreeForm',true);
}
function mSaveTree(){
  const entity=document.getElementById('mTreeEntity').value;
  const id=parseInt(document.getElementById('mTreeId').value)||0;
  const parentId=parseInt(document.getElementById('mTreeParentId').value)||0;
  const depth=parseInt(document.getElementById('mTreeDepth').value)||0;
  const title=document.getElementById('mTreeTitle').value.trim();
  if(!title){ toast('نام الزامی است','error'); return; }
  const data=entity==='ad'?AD_GROUPS:REQUEST_GROUPS;
  const containerId=entity==='ad'?'mAdGroupTree':'mReqGroupTree';
  if(id){ const n=findTreeNode(data,id); if(n) n.title=title; toast('ویرایش شد','success'); }
  else {
    const newNode={id:Date.now(),title,children:depth<2?[]:undefined};
    if(depth===0){ data.push({...newNode,createdAt:'۱۴۰۴/۰۴/۱۳',children:[]}); }
    else { const p=findTreeNode(data,parentId); if(p){ if(!p.children) p.children=[]; p.children.push(newNode); } }
    toast('اضافه شد','success');
  }
  mScreen('mTreeForm',false);
  mRenderTree(data,containerId,entity);
}
function mDelTree(entity,id){
  const data=entity==='ad'?AD_GROUPS:REQUEST_GROUPS;
  const containerId=entity==='ad'?'mAdGroupTree':'mReqGroupTree';
  confirmDialog('حذف شود؟',()=>{ removeTreeNode(data,id); mRenderTree(data,containerId,entity); toast('حذف شد','success'); });
}

/* ================================================================ DOMContentLoaded */
document.addEventListener('DOMContentLoaded',()=>{
  if(document.getElementById('mMapCatList'))  mRenderMapCats();
  if(document.getElementById('mAdTypeList'))  mRenderAdTypes();
  if(document.getElementById('mUserTypeList'))mRenderUserTypes();
  if(document.getElementById('mPropTypeList'))mRenderPropTypes();
  if(document.getElementById('mAttrGroupList'))mRenderAttrGroups();
  if(document.getElementById('mGuildList'))   mRenderGuilds();
  if(document.getElementById('mRegionList'))  mRenderRegions();
  if(document.getElementById('mBaseSettingsList')) mRenderBaseSettings();
  if(document.getElementById('mSubBaseList')){ mRenderSubPrices(); mSwitchSubTab('base'); }
  if(document.getElementById('mAttrList')){
    mRenderAttributes();
    const gf=document.getElementById('mAttrGroupF');
    if(gf) gf.innerHTML=`<option value="">همه گروه‌ها</option>`+ATTR_GROUPS.map(g=>`<option value="${g.id}">${g.title}</option>`).join('');
  }
  if(document.getElementById('mAdGroupTree')) mRenderTree(AD_GROUPS,'mAdGroupTree','ad');
  if(document.getElementById('mReqGroupTree')) mRenderTree(REQUEST_GROUPS,'mReqGroupTree','req');
});
