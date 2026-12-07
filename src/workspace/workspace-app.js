(function(){
"use strict";
const Services=window.GrandLineWorkspaceServices;
const Portable=window.GrandLinePortableData;
if(!Services)return;
const $=(selector,root)=> (root||document).querySelector(selector);
const $$=(selector,root)=>Array.from((root||document).querySelectorAll(selector));
const settings=Services.createSettingsStore(),notices=Services.createNotificationStore(),searchEngine=Services.createSearchEngine();
let profile=Services.normalizeProfile({}),profileHealthy=true,lastAnnouncedStep=0,searchItems=[],searchRows=[],searchPreview=null,searchFull=false,searchIndexFailed=false,lastSuccessfulQuery="",avatarDraft=null,avatarUrl=null,avatarObjectUrl=null,activeSettingsCategory="appearance";
const SETTINGS_CATEGORIES=[
  ["appearance","Appearance"],["playback","Playback"],["accessibility","Accessibility"],["notifications","Notifications"],["profile","Profile"],["dataPrivacy","Data & Privacy"]
];
const PRESETS={compass:"⌖",ship:"船",anchor:"⚓",sword:"⚔",wave:"〰",book:"▤",star:"✦"};
const LABELS={errors:"Errors", "save-failures":"Save failures","experiment-activity":"Experiment activity","challenge-completions":"Challenge completions","progress-milestones":"Progress milestones","save-notifications":"Save notifications"};
function esc(value){return String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function toast(message){if(window.GrandLineWorkspace&&window.GrandLineWorkspace.toast)window.GrandLineWorkspace.toast(message);}
function download(name,data,type){
  const blob=new Blob([typeof data==="string"?data:JSON.stringify(data,null,2)],{type:type||"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function readJson(key){try{return JSON.parse(localStorage.getItem(key)||"null");}catch(error){return null;}}
function loadProfile(){
  try{
    const raw=localStorage.getItem(Services.PROFILE_KEY);
    if(raw===null){profile=Services.normalizeProfile({});localStorage.setItem(Services.PROFILE_KEY,JSON.stringify(profile));profileHealthy=true;return;}
    const parsed=JSON.parse(raw);
    if(!parsed||parsed.schemaVersion!==1||typeof parsed.displayName!=="string"){profile=Services.normalizeProfile({});profileHealthy=false;return;}
    profile=Services.normalizeProfile(parsed);profileHealthy=true;
  }catch(error){profile=Services.normalizeProfile({});profileHealthy=false;}
}
function saveProfile(next){
  try{profile=Services.normalizeProfile(Object.assign({},profile,next,{updatedAt:Date.now()}));localStorage.setItem(Services.PROFILE_KEY,JSON.stringify(profile));profileHealthy=true;renderProfile();renderSettings();document.dispatchEvent(new CustomEvent("grand-line:profile-updated"));return true;}
  catch(error){profileHealthy=false;renderProfile();renderSettings();toast("Profile could not be saved. Your current settings remain available until this page closes.");return false;}
}
function initials(name){const parts=String(name||"Learner").trim().split(/\s+/).filter(Boolean);return (parts.length>1?parts[0][0]+parts[parts.length-1][0]:parts[0].slice(0,2)).toLocaleUpperCase();}
function avatarMarkup(size){
  const cls="profile-avatar"+(size?" profile-avatar-"+size:"");
  if(profile.avatarType==="custom"&&avatarUrl)return '<span class="'+cls+'"><img alt="" src="'+avatarUrl+'"></span>';
  if(profile.avatarType==="preset")return '<span class="'+cls+'" aria-hidden="true">'+(PRESETS[profile.avatarPreset]||"⌖")+'</span>';
  return '<span class="'+cls+'" aria-hidden="true">'+esc(initials(profile.displayName))+'</span>';
}
function openAvatarDb(){
  return new Promise((resolve,reject)=>{
    if(!("indexedDB" in window)){reject(new Error("This browser does not support local avatar storage."));return;}
    const request=indexedDB.open("grandLineDSA.profile-assets.v1",1);
    request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains("assets"))request.result.createObjectStore("assets");};
    request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error("Avatar storage is unavailable."));
  });
}
async function getAvatar(){
  try{const db=await openAvatarDb();const blob=await new Promise((resolve,reject)=>{const tx=db.transaction("assets","readonly"),req=tx.objectStore("assets").get("avatar");req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});db.close();if(blob){if(avatarObjectUrl)URL.revokeObjectURL(avatarObjectUrl);avatarObjectUrl=URL.createObjectURL(blob);avatarUrl=avatarObjectUrl;}}
  catch(error){avatarUrl=null;}
  renderProfile();
}
async function storeAvatar(blob){
  const db=await openAvatarDb();
  await new Promise((resolve,reject)=>{const tx=db.transaction("assets","readwrite");tx.objectStore("assets").put(blob,"avatar");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
  db.close();
  if(avatarObjectUrl)URL.revokeObjectURL(avatarObjectUrl);avatarObjectUrl=URL.createObjectURL(blob);avatarUrl=avatarObjectUrl;
}
async function removeAvatar(){
  let db=null,removed=false;
  try{
    db=await openAvatarDb();
    await new Promise((resolve,reject)=>{
      const tx=db.transaction("assets","readwrite");
      tx.objectStore("assets").delete("avatar");
      tx.oncomplete=resolve;
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error||new Error("Avatar deletion was aborted."));
    });
    removed=true;
  }catch(error){removed=false;}
  finally{
    if(db)db.close();
    if(avatarObjectUrl)URL.revokeObjectURL(avatarObjectUrl);
    avatarObjectUrl=null;avatarUrl=null;
  }
  return removed;
}
function emitNotice(input){
  const prefs=settings.snapshot().notifications||{};
  const critical=Boolean(input.critical)||input.category==="errors"||input.category==="save-failures";
  if(!critical&&prefs[input.category]===false)return null;
  if(critical){const existing=notices.snapshot().find(item=>item.critical&&!item.resolved&&item.category===input.category&&item.title===input.title);if(existing)return existing;}
  const record=notices.add(input);
  if(!window.GrandLineWorkspace||window.GrandLineWorkspace.getCurrentPage()!=="visualizer")renderNoticeToast(record);
  renderNotificationBadge();return record;
}
function renderNoticeToast(item){
  const region=$("#workspaceToastRegion");if(!region)return;
  const node=document.createElement("div");node.className="workspace-toast"+(item.critical?" workspace-toast-critical":"");node.dataset.notificationToast=item.id;
  node.innerHTML='<div class="workspace-toast-copy"><strong>'+esc(item.title)+'</strong><span>'+esc(item.message)+'</span></div><button type="button" class="workspace-toast-close" aria-label="Dismiss notification">×</button>';
  node.querySelector("button").addEventListener("click",()=>{if(!item.critical||item.resolved){notices.markRead(item.id);node.remove();renderNotificationBadge();}});
  region.append(node);
  if(!item.critical)setTimeout(()=>{if(node.isConnected){notices.markRead(item.id);node.remove();renderNotificationBadge();}},4200);
}
function renderNotificationBadge(){
  const button=$("#workspaceNotificationsButton");if(!button)return;
  const count=notices.unreadCount();button.innerHTML='Notifications'+(count?'<span class="notification-count" aria-label="'+count+' unread">'+(count>99?"99+":count)+'</span>':"");
  button.setAttribute("aria-label",count?count+" unread notifications":"Notifications");
}
function renderNotificationCenter(){
  const root=$("#notificationCenterContent");if(!root)return;
  const rows=notices.snapshot().slice().reverse();
  root.innerHTML=(notices.isHealthy()?"":'<div class="learning-storage-warning" role="alert">Notification storage is unavailable or contains unsupported data. Existing records have been preserved; new notifications may not survive reload.</div>')+'<div class="settings-section-heading"><div><h3>Notification history</h3><p>'+notices.unreadCount()+' unread · Critical errors remain until resolved</p></div><button type="button" class="workspace-action" data-notification-action="read-all">Mark all read</button></div>'+
    (rows.length?'<div class="notification-list">'+rows.map(item=>'<article class="notification-item'+(item.read?" is-read":"")+(item.critical?" is-critical":"")+'"><div class="notification-item-main"><div class="notification-item-top"><strong>'+esc(item.title)+'</strong><span>'+new Date(item.createdAt).toLocaleString()+'</span></div><p>'+esc(item.message)+'</p><small>'+esc(LABELS[item.category]||item.category)+(item.critical?(item.resolved?" · Resolved":" · Critical"):"")+'</small></div><div class="notification-item-actions">'+(!item.read?'<button type="button" data-notification-action="read" data-id="'+esc(item.id)+'">Mark read</button>':"")+(item.critical&&!item.resolved?'<button type="button" data-notification-action="resolve" data-id="'+esc(item.id)+'">Resolve</button>':'<button type="button" data-notification-action="clear" data-id="'+esc(item.id)+'">Clear</button>')+'</div></article>').join("")+'</div>':'<div class="settings-empty">No notifications yet.</div>')+
    '<p class="settings-footnote">Critical errors and save failures cannot be disabled. Unresolved critical items cannot be cleared.</p>';
}
function renderProfile(){
  const button=$("#workspaceProfileButton");if(button)button.innerHTML=avatarMarkup("small")+'<span class="profile-button-name">'+esc(profile.displayName)+'</span>';
  const stats=window.GrandLineLearningProgress&&window.GrandLineLearningProgress.stats?window.GrandLineLearningProgress.stats():{challengesCompleted:0,operationsExplored:0,attempts:0};
  const root=$("#profileMenuContent");if(root)root.innerHTML=(profileHealthy?"":'<div class="learning-storage-warning" role="alert">Profile storage is unavailable or contains unsupported data. Existing data has been preserved; applying profile edits can replace this record.</div>')+'<div class="profile-summary">'+avatarMarkup("large")+'<div><strong>'+esc(profile.displayName)+'</strong><span>Local learner profile</span></div></div><div class="profile-learning-stats"><div><strong>'+stats.challengesCompleted+'</strong><span>Challenges completed</span></div><div><strong>'+stats.operationsExplored+'/7</strong><span>Array operations explored</span></div><div><strong>'+stats.attempts+'</strong><span>Attempts recorded</span></div></div><div class="profile-shortcuts"><button type="button" data-profile-action="edit">Edit profile</button><button type="button" data-profile-action="progress">View learning progress</button><button type="button" data-profile-action="settings">Settings</button><button type="button" data-profile-action="backup">Export backup</button></div><p class="settings-footnote">Profile and learning data stay in this browser. No sign-in or cloud sync is available.</p>';
}
function buildSearchIndex(){
  const items=[],push=item=>items.push(item);
  const nav=[["dashboard","Dashboard"],["overview","Overview"],["curriculum","Curriculum"],["visualizer","Visualizer"],["experiments","Experiments"],["templates","Templates"],["challenges","Challenges"],["progress","Progress"],["settings","Settings"]];
  nav.forEach(([id,title])=>push({id:"nav:"+id,category:"navigation",title,description:"Open the "+title+" workspace page.",keywords:[id],action:"navigate",target:id}));
  const modules=window.GrandLineLearning&&window.GrandLineLearning.getCurriculum?window.GrandLineLearning.getCurriculum():[];
  modules.forEach(module=>module.sections.forEach(section=>push({id:"lesson:"+section[0],category:"lessons",title:section[0]+" "+section[1],description:"Module "+module.number+" · "+module.title,keywords:[module.title,section[1],section[0]],action:"lesson",sectionId:section[0]})));
  const operations=window.GrandLineChallengeEngine&&window.GrandLineChallengeEngine.operations||{};
  const learningSnapshot=window.GrandLineLearningProgress&&window.GrandLineLearningProgress.snapshot?window.GrandLineLearningProgress.snapshot():{operations:{},challenges:{}};
  Object.keys(operations).forEach(key=>push({id:"operation:"+key,category:"operations",title:operations[key],description:"Array operation · Open the visualizer.",keywords:[key,"array",operations[key]],lastUsedAt:learningSnapshot.operations[key]&&learningSnapshot.operations[key].completedAt||0,action:"operation",operation:key}));
  const engine=window.GrandLineChallengeEngine;
  if(engine)engine.list().forEach(item=>{const record=learningSnapshot.challenges[item.id];push({id:"challenge:"+item.id,category:"challenges",title:item.title,description:item.description+" "+item.prompt,keywords:[item.operation,item.difficulty,item.structure,item.prompt],difficulty:item.difficulty,difficultyRank:engine.difficulties.indexOf(item.difficulty),lastUsedAt:record&&record.lastAttemptAt||0,action:"challenge",challengeId:item.id});});
  const exp=window.GrandLineExperiments;
  if(exp){
    const state=exp.getState();
    [state&&state.active].concat(state&&state.saved||[]).filter(Boolean).forEach(item=>push({id:"experiment:"+item.id,category:"experiments",title:item.name,description:item.structure+" · "+item.operation+" · "+item.status,keywords:[item.operation,item.structure,item.status],createdAt:item.createdAt,updatedAt:item.updatedAt,lastUsedAt:item.lastOpenedAt,metadata:"Values: "+(item.inputs&&item.inputs.values||"(empty)")+" · Argument: "+(item.inputs&&item.inputs.argument||"—"),action:"experiment",recordId:item.id}));
    (exp.getBuiltIns()||[]).concat(exp.getTemplates()||[]).forEach(item=>push({id:"template:"+item.id,category:"templates",title:item.name,description:item.description+" · "+item.operation,keywords:[item.operation,item.difficulty,item.category],createdAt:item.createdAt,updatedAt:item.updatedAt,metadata:"Values: "+(item.inputs&&item.inputs.values||"(empty)")+" · Argument: "+(item.inputs&&item.inputs.argument||"—"),action:"template",recordId:item.id}));
  }
  searchItems=items;
}
function searchCategoryLabel(category){return ({navigation:"Navigation",lessons:"Lessons",operations:"Operations",challenges:"Challenges",experiments:"Experiments",templates:"Templates"})[category]||category;}
function renderSearchResults(){
  const root=$("#globalSearchResults");if(!root)return;
  if(searchIndexFailed){
    const previous=searchRows.length?searchRows.map(item=>'<button type="button" class="search-result" data-search-result="'+esc(item.id)+'"><span class="search-result-category">'+esc(searchCategoryLabel(item.category))+'</span><span class="search-result-title">'+esc(item.title)+'</span><span class="search-result-description">'+esc(item.description)+'</span></button>').join(""):'<div class="search-empty">No previous results are available.</div>';
    root.innerHTML='<div class="search-error-banner" role="alert"><strong>Search refresh failed</strong><span>Showing previous results for “'+esc(lastSuccessfulQuery||"the last successful query")+'”. These are not matches for the current query.</span><button type="button" class="workspace-action" data-search-retry>Retry</button></div>'+previous;
    const count=$("#globalSearchCount");if(count)count.textContent=searchRows.length+" previous results";
    return;
  }
  const q=$("#globalSearchInput").value,category=$("#globalSearchCategory").value,sort=$("#globalSearchSort").value;
  searchRows=searchEngine.search(searchItems,q,{category,sort});lastSuccessfulQuery=q;
  root.innerHTML=searchRows.length?searchRows.map(item=>'<button type="button" class="search-result" data-search-result="'+esc(item.id)+'"><span class="search-result-category">'+esc(searchCategoryLabel(item.category))+'</span><span class="search-result-title">'+esc(item.title)+'</span><span class="search-result-description">'+esc(item.description)+'</span></button>').join(""):'<div class="search-empty"><strong>No results found</strong><span>Try another term or browse a related category.</span><div class="search-related-categories"><button type="button" data-search-category="lessons">Lessons</button><button type="button" data-search-category="operations">Operations</button><button type="button" data-search-category="challenges">Challenges</button><button type="button" data-search-category="experiments">Experiments</button><button type="button" data-search-category="templates">Templates</button></div><button type="button" class="workspace-action" data-search-clear>Clear search</button></div>';
  const count=$("#globalSearchCount");if(count)count.textContent=searchRows.length+" results";
  if(searchPreview&&!searchRows.some(x=>x.id===searchPreview.id))searchPreview=null;
  renderSearchPreview();
}
function renderSearchPreview(){
  const root=$("#globalSearchPreview");if(!root)return;
  if(!searchPreview){root.innerHTML='<div class="search-preview-empty">Select a result to preview its details and available action.</div>';return;}
  const item=searchPreview;
  root.innerHTML='<div class="eyebrow">'+esc(searchCategoryLabel(item.category))+'</div><h3>'+esc(item.title)+'</h3><p>'+esc(item.description)+'</p>'+(item.metadata?'<p class="search-preview-metadata">'+esc(item.metadata)+'</p>':"")+'<div class="search-preview-meta">'+(item.difficulty?'<span>'+esc(item.difficulty)+'</span>':"")+(item.operation?'<span>'+esc(item.operation)+'</span>':"")+'</div><div class="search-preview-actions"><button type="button" class="workspace-action workspace-action-primary" data-search-open="'+esc(item.id)+'">'+(item.category==="experiments"||item.category==="templates"?"View in workspace":"Open")+'</button><button type="button" class="workspace-action" data-search-back>Back to results</button></div>';
}
function openSearch(full){
  const previousItems=searchItems.slice(),previousRows=searchRows.slice(),previousPreview=searchPreview,dialog=$("#globalSearchDialog");
  searchFull=Boolean(full);dialog.classList.toggle("is-full-search",searchFull);
  try{buildSearchIndex();searchIndexFailed=false;searchPreview=null;}
  catch(error){
    searchItems=previousItems;searchRows=previousRows;searchPreview=previousPreview;searchIndexFailed=true;
    if(!dialog.open)dialog.showModal();
    renderSearchResults();renderSearchPreview();$("#globalSearchInput").focus();return;
  }
  if(!dialog.open)dialog.showModal();
  $("#globalSearchInput").value=$("#globalSearchInput").value||"";
  renderSearchResults();$("#globalSearchInput").focus();
}
function launchSearchItem(item){
  if(!item)return;
  const nav=window.GrandLineWorkspace;
  if(item.action==="navigate"){nav.navigate(item.target);$("#globalSearchDialog").close();return;}
  if(item.action==="lesson"){nav.navigate("overview");$("#globalSearchDialog").close();setTimeout(()=>window.GrandLineLearning.selectSection(item.sectionId,true),0);return;}
  if(item.action==="operation"){
    nav.navigate("visualizer");$("#globalSearchDialog").close();
    setTimeout(()=>{const button=Array.from(document.querySelectorAll("[data-operation]")).find(node=>node.dataset.operation===item.operation);if(button)button.click();},0);return;
  }
  if(item.action==="challenge"){
    nav.navigate("challenges");$("#globalSearchDialog").close();
    setTimeout(()=>{const target=Array.from(document.querySelectorAll("[data-open-challenge]")).find(node=>node.dataset.openChallenge===item.challengeId);if(target)target.click();},0);return;
  }
  if(item.action==="experiment"){nav.navigate("experiments");$("#globalSearchDialog").close();return;}
  if(item.action==="template"){nav.navigate("templates");$("#globalSearchDialog").close();return;}
}
function renderSettings(){
  const root=$("#settingsWorkspace");if(!root)return;
  const value=settings.snapshot(),category=activeSettingsCategory;
  const nav=SETTINGS_CATEGORIES.map(([id,label])=>'<button type="button" class="settings-category'+(category===id?" is-active":"")+'" data-settings-category="'+id+'">'+label+'</button>').join("");
  const mobile='<label class="settings-mobile-label" for="settingsCategorySelect">Settings category</label><select id="settingsCategorySelect">'+SETTINGS_CATEGORIES.map(([id,label])=>'<option value="'+id+'"'+(id===category?" selected":"")+'>'+label+'</option>').join("")+'</select>';
  let body="";
  if(category==="appearance")body='<h2>Appearance</h2><p>Choose a theme. System follows your operating system preference.</p>'+field("Theme",'<select data-setting="appearance.theme"><option value="system">System</option><option value="dark">Dark</option><option value="light">Light</option></select>',value.appearance.theme);
  if(category==="playback")body='<h2>Playback</h2><p>Set defaults for visualizer playback and execution detail.</p>'+field("Default playback speed",'<select data-setting="playback.speed"><option value="automatic">Automatic</option><option value="0.5x">0.5×</option><option value="1x">1×</option><option value="2x">2×</option></select>',value.playback.speed)+field("Execution detail",'<select data-setting="playback.detailMode"><option value="standard">Standard</option><option value="detailed">Detailed</option></select>',value.playback.detailMode);
  if(category==="accessibility")body='<h2>Accessibility</h2><p>Control motion, keyboard shortcuts, and announcements.</p>'+field("Reduced motion",'<select data-setting="accessibility.reducedMotion"><option value="system">Follow system</option><option value="reduce">Reduce motion</option><option value="no-preference">Allow motion</option></select>',value.accessibility.reducedMotion)+field("Visualizer keyboard shortcuts",'<input type="checkbox" data-setting="accessibility.keyboardShortcuts">',value.accessibility.keyboardShortcuts)+field("Screen-reader announcements",'<select data-setting="accessibility.announcements"><option value="balanced">Balanced</option><option value="all">Every selected step</option><option value="critical">Important events only</option></select>',value.accessibility.announcements);
  if(category==="notifications")body='<h2>Notifications</h2><p>Choose which non-critical events appear in notification history. Errors and save failures always remain enabled.</p>'+Services.CATEGORIES.map(key=>field(LABELS[key],'<input type="checkbox" data-setting="notifications.'+key+'"'+((key==="errors"||key==="save-failures")?' disabled':'')+'>',value.notifications[key])).join("");
  if(category==="profile")body='<h2>Profile</h2><p>Your profile is stored locally in this browser. No sign-in is required.</p>'+(profileHealthy?"":'<div class="learning-storage-warning" role="alert">Profile storage is unavailable or contains unsupported data. Existing data was preserved.</div>')+'<div class="settings-profile-preview">'+avatarMarkup("large")+'<div><strong>'+esc(profile.displayName)+'</strong><span>Local learner profile</span></div></div>'+field("Display name",'<input type="text" maxlength="60" id="settingsDisplayName" value="'+esc(profile.displayName)+'">',null)+'<button type="button" class="workspace-action workspace-action-primary" data-profile-action="edit">Edit profile and avatar</button>';
  if(category==="dataPrivacy")body='<h2>Data & Privacy</h2><p>Export or import application-owned learning records and preferences. Files use versioned JSON; no unrelated browser data or credentials are included.</p><div class="settings-action-row"><div><strong>Export portable backup</strong><p>Includes profile, preferences, lesson/challenge progress, saved experiments, and custom templates. Notification history and custom avatar image bytes are not included.</p><label class="portable-option"><input id="backupIncludeActive" type="checkbox"> Include active experiment (restores paused)</label></div><button type="button" class="workspace-action workspace-action-primary" data-profile-action="backup">Export backup</button></div><div class="settings-action-row portable-import-row"><div><strong>Import portable backup</strong><p>Validate and preview the file before merging. Existing records are not silently overwritten.</p><label class="portable-file-label" for="portableImportFile">Choose backup JSON</label><input id="portableImportFile" type="file" accept="application/json,.json"></div></div><div id="portableImportPreview" class="portable-preview" hidden aria-live="polite"></div><div id="portableImportActions" class="portable-import-actions" hidden><button type="button" class="workspace-action workspace-action-primary" data-import-mode="merge">Merge backup</button><button type="button" class="workspace-action" data-import-mode="replace">Replace imported data</button><button type="button" class="workspace-action" data-import-cancel>Cancel</button></div><div class="settings-action-row"><div><strong>Reset learning progress</strong><p>Preview lesson statuses, challenge attempts, hints, operations, and recent activity before resetting.</p><label class="portable-option"><input id="resetWorkspacePreferences" type="checkbox"> Also reset workspace preferences</label></div><button type="button" class="workspace-action workspace-action-danger" data-profile-action="reset-progress">Reset progress</button></div><div class="settings-action-row"><div><strong>Reset active experiment</strong><p>Delete only the current active experiment. Saved experiments, custom templates, and learning progress remain.</p></div><button type="button" class="workspace-action workspace-action-danger" data-profile-action="reset-active-experiment">Reset active experiment</button></div><div class="settings-danger-zone"><strong>Delete local learner profile</strong><p>Deletes the local profile, learning progress, and experiments. Custom templates, notification history, and workspace preferences are retained.</p><button type="button" class="workspace-action workspace-action-danger" data-profile-action="delete">Delete profile and learning data</button></div>';
  root.innerHTML='<div class="settings-layout"><nav class="settings-category-nav" aria-label="Settings categories">'+nav+'</nav><div class="settings-content">'+mobile+'<div class="settings-content-inner">'+body+'<div class="settings-save-status" id="settingsSaveStatus" role="status">'+(settings.isHealthy()?"Saved":"Save failed · Existing settings were preserved")+'</div><button type="button" class="workspace-action" id="settingsRetrySave" data-settings-retry'+(settings.isHealthy()?" hidden":"")+'">Retry save</button></div></div></div>';
  $$("[data-setting]",root).forEach(node=>{
    const [group,key]=node.dataset.setting.split(".");
    if(node.type==="checkbox")node.checked=Boolean(value[group][key]);else node.value=value[group][key];
  });
}
function field(label,control,value){
  return '<label class="settings-field"><span>'+esc(label)+'</span><span class="settings-control">'+control+'</span></label>';
}
function applyReducedMotion(mode){
  const reduced=mode==="reduce"||(mode==="system"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  document.documentElement.dataset.reducedMotion=reduced?"reduce":"no-preference";
}
function applyAnnouncementPreference(mode){
  ["vizArray","vizExplanation","vizCompletion"].forEach(id=>{const node=document.getElementById(id);if(node)node.setAttribute("aria-live","off");});
  const region=document.getElementById("visualizerAnnouncementRegion");
  if(region)region.setAttribute("aria-live","polite");
  document.documentElement.dataset.announcements=mode;
  lastAnnouncedStep=0;
}
function announceVisualizerStep(event){
  const detail=event.detail||{},region=document.getElementById("visualizerAnnouncementRegion");
  if(!region)return;
  const mode=settings.snapshot().accessibility.announcements||"balanced";
  const eventType=String(detail.eventType||"").toLowerCase();
  const critical=/match|found|not-found|boundary|complete|error|finished/.test(eventType);
  const step=Number(detail.step)||0,automatic=Boolean(detail.automatic);
  const announce=!automatic||mode==="all"||critical||(mode==="balanced"&&step>0&&step%5===0);
  if(!announce||(automatic&&step===lastAnnouncedStep))return;
  lastAnnouncedStep=step;
  region.textContent="Step "+step+" of "+detail.total+". "+String(detail.explanation||"");
}
function updateSetting(path,node){
  const [group,key]=path.split("."),value=node.type==="checkbox"?node.checked:node.value;
  const ok=settings.update(group,key,value);
  const status=$("#settingsSaveStatus"),retry=$("#settingsRetrySave");if(status)status.textContent=ok?"Saved":"Save failed · changes remain in this tab";if(retry)retry.hidden=ok;
  if(!ok){toast("Settings could not be saved. Retry after checking browser storage.");return;}
  if(group==="appearance"&&key==="theme"&&window.GrandLineWorkspace)window.GrandLineWorkspace.setTheme(value);
  if(group==="playback"){
    const speed=$("#vizSpeed");
    if(key==="speed"){const map={automatic:"auto","0.5x":"0.5","1x":"1","2x":"2"},stored=map[value]||"auto";try{localStorage.setItem("grandLineDSA.visualizer.speed.v1",stored);}catch(error){}if(speed){speed.value=stored;speed.dispatchEvent(new Event("change",{bubbles:true}));}}
    if(key==="detailMode"){try{localStorage.setItem("grandLineDSA.visualizer.detailMode.v1",value);}catch(error){}const detail=document.querySelector("[data-detail="+value+"]");if(detail)detail.click();}
  }
  if(group==="accessibility"&&key==="reducedMotion")applyReducedMotion(value);
  if(group==="accessibility"&&key==="announcements")applyAnnouncementPreference(value);
  if(group==="notifications"){renderNotificationCenter();renderNotificationBadge();}
}
function collectBackup(includeActive){
  if(!Portable)throw new Error("Portable backup support is unavailable.");
  const experiments=window.GrandLineExperiments,learning=window.GrandLineLearningProgress;
  if(!settings.isHealthy()||!profileHealthy||!learning||!learning.isHealthy()||!experiments||!experiments.isHealthy()||!experiments.isTemplateHealthy()){
    throw new Error("One or more local data stores are unavailable or invalid. Resolve the storage warning before exporting a complete backup.");
  }
  return Portable.createBackup({
    profile:profile,settings:settings.snapshot(),learningProgress:learning.snapshot(),
    experiments:experiments.getState(),
    templates:{schemaVersion:1,templates:experiments.getTemplates()}
  },Boolean(includeActive));
}
function exportBackup(includeActive){
  try{
    const backup=collectBackup(includeActive);
    download("grand-line-dsa-backup-"+new Date().toISOString().slice(0,10)+".json",backup);
    return true;
  }catch(error){toast(error.message||"Backup could not be created.");return false;}
}
function exportBackupWithChoice(){
  const includeActive=window.confirm("Include the active experiment in this backup? It will always restore paused. Choose Cancel to export without the active experiment.");
  return exportBackup(includeActive);
}
function writeRecords(records){
  const keys=Object.keys(records),previous={},written=[];
  try{keys.forEach(key=>{previous[key]=localStorage.getItem(key);});}
  catch(error){return{ok:false,error:"Browser storage could not be read. No changes were applied."};}
  try{
    keys.forEach(key=>{
      if(records[key]===null)localStorage.removeItem(key);
      else localStorage.setItem(key,records[key]);
      written.push(key);
    });
    return{ok:true};
  }catch(error){
    let rollbackFailed=false;
    written.reverse().forEach(key=>{try{if(previous[key]===null)localStorage.removeItem(key);else localStorage.setItem(key,previous[key]);}catch(rollbackError){rollbackFailed=true;}});
    return{ok:false,error:rollbackFailed?"Storage failed and automatic rollback was incomplete. Do not close this tab; export any recoverable data and inspect browser storage.":"Storage rejected the change. Previous records were restored; no import/reset was applied."};
  }
}
function localPortableState(allowRecovery){
  const learning=window.GrandLineLearningProgress,experiments=window.GrandLineExperiments;
  const healthy=settings.isHealthy()&&profileHealthy&&learning&&learning.isHealthy()&&experiments&&experiments.isHealthy()&&experiments.isTemplateHealthy();
  if(!healthy&&!allowRecovery)throw new Error("A local data store is unavailable or invalid. Merge is paused to protect existing records; use an explicitly confirmed Replace only if you intend to overwrite the affected local data.");
  return{
    profile:profileHealthy?profile:Services.normalizeProfile({}),
    settings:settings.isHealthy()?settings.snapshot():Portable.DEFAULT_SETTINGS,
    learningProgress:learning&&learning.isHealthy()?learning.snapshot():Portable.emptyProgress(),
    experiments:experiments&&experiments.isHealthy()?experiments.getState():window.GrandLineExperimentStore.emptyState(),
    templates:{schemaVersion:1,templates:experiments&&experiments.isTemplateHealthy()?experiments.getTemplates():[]},
    builtInTemplateNames:experiments?experiments.getBuiltIns().map(item=>item.name):[],
    healthy:healthy
  };
}
let pendingPortableImport=null;
function clearPortableImport(){
  pendingPortableImport=null;
  const preview=$("#portableImportPreview"),actions=$("#portableImportActions"),file=$("#portableImportFile");
  if(preview){preview.hidden=true;preview.textContent="";}
  if(actions)actions.hidden=true;
  if(file)file.value="";
}
async function inspectPortableImport(file){
  if(!file)return;
  try{
    if(file.type!=="application/json"&&!file.name.toLowerCase().endsWith(".json"))throw new Error("Choose a .json Grand Line DSA backup.");
    if(file.size>10*1024*1024)throw new Error("Backup files must be 10 MB or smaller.");
    const parsed=JSON.parse(await file.text()),validated=Portable.validateBackup(parsed);
    if(!validated.ok)throw new Error(validated.error);
    const local=localPortableState(true),plan=Portable.planImport(local,parsed,"merge",Date.now());
    if(!plan.ok)throw new Error(plan.error);
    pendingPortableImport={raw:parsed,local:local};
    const preview=$("#portableImportPreview");
    preview.innerHTML="<strong>Backup validated · schema version 1</strong><p>"+plan.summary.lessons+" lesson statuses · "+plan.summary.challenges+" challenge records · "+plan.summary.attempts+" attempts · "+plan.summary.operations+" explored operations · "+plan.summary.savedExperiments+" experiments · "+plan.summary.templates+" custom templates</p><p>Merge preserves your current profile and combines learning records. Imported settings can be applied after confirmation. Duplicate experiment and template names are automatically disambiguated. Custom avatar image bytes are not included; imported custom avatars use initials.</p>"+(local.healthy?"":"<p role=\"alert\">Some local stores are invalid or unavailable. Merge is disabled to protect them; Replace can restore the validated backup after explicit confirmation.</p>");
    preview.hidden=false;$("#portableImportActions").hidden=false;const mergeButton=$("#portableImportActions [data-import-mode=merge]");if(mergeButton)mergeButton.disabled=!local.healthy;
  }catch(error){
    clearPortableImport();
    const preview=$("#portableImportPreview");preview.textContent=error.message||"The backup could not be read.";preview.hidden=false;
    toast(error.message||"Backup import failed.");
  }
}
async function applyPortableImport(mode){
  if(!pendingPortableImport)return;
  const replacing=mode==="replace";
  let local,plan;
  try{
    local=localPortableState(replacing);
    if(window.GrandLineExperiments&&window.GrandLineExperiments.isHealthy()&&!window.GrandLineExperiments.flushSave())throw new Error("The active experiment could not be saved. Retry saving before importing.");
    plan=Portable.planImport(local,pendingPortableImport.raw,replacing?"replace":"merge",Date.now());
    if(!plan.ok)throw new Error(plan.error);
    if(replacing){
      const ok=await window.GrandLineWorkspace.confirm("Replace local profile, preferences, lesson/challenge progress, saved experiments, and custom templates with the validated backup? The current active experiment is retained if the backup does not contain one. This cannot be undone.","Replace local data");
      if(!ok)return;
    }else if(plan.preferencesChanged){
      const applyPreferences=window.confirm("The backup contains different workspace preferences. Apply the imported theme, playback, accessibility, and notification preferences? Choose Cancel to keep your current preferences while merging learning data.");
      if(!applyPreferences)plan.data.settings=local.settings;
    }
  }catch(error){toast(error.message||"Import could not be prepared.");return;}
  const records={
    "grandLineDSA.profile.v1":JSON.stringify(plan.data.profile),
    "grandLineDSA.settings.v1":JSON.stringify(plan.data.settings),
    "grandLineDSA.learningProgress.v1":JSON.stringify(plan.data.learningProgress),
    "grandLineDSA.bookProgress.v1":JSON.stringify(plan.data.bookProgress),
    "grandLineDSA":null,
    "grandLineDSA.experiments.v1":JSON.stringify(plan.data.experiments),
    "grandLineDSA.templates.v1":JSON.stringify(plan.data.templates)
  };
  const result=writeRecords(records);
  if(!result.ok){toast(result.error);return;}
  clearPortableImport();
  toast(replacing?"Backup restored. Reloading the workspace.":"Backup merged. Reloading the workspace.");
  setTimeout(()=>window.location.reload(),350);
}
function flushExperimentBeforeTransition(){
  const experiments=window.GrandLineExperiments;
  if(experiments&&experiments.isHealthy()&&!experiments.flushSave()){
    toast("The active experiment could not be saved. Retry saving before resetting data.");
    return false;
  }
  return true;
}
async function resetLearningProgress(){
  const learning=window.GrandLineLearningProgress;
  if(!learning||!learning.isHealthy()){toast("Learning progress storage is invalid or unavailable. No reset was applied.");return;}
  let preview;
  try{preview=Portable.resetPreview(learning.snapshot());}catch(error){toast(error.message);return;}
  const includePreferences=$("#resetWorkspacePreferences")&&$("#resetWorkspacePreferences").checked;
  const summary="This will reset:\n"+
    "Lesson statuses — "+JSON.stringify(preview.lessonStatuses)+"\n"+
    "Challenge records — "+preview.challengeRecords+"\n"+
    "Attempts — "+preview.attempts+" · Hints used — "+preview.hintsUsed+"\n"+
    "Explored operations — "+preview.operationsExplored+"\n"+
    "Aggregate — "+preview.totalLessonStatuses+" lesson statuses · "+preview.masteredChallenges+" mastered challenges · "+preview.completedChallenges+" completed/mastered challenges\n"+
    "Recent activity entries — "+preview.recentActivity+"\n\n"+
    (includePreferences?"Workspace preferences will also return to defaults.":"Workspace preferences, profile, experiments, and templates will be preserved.");
  if(window.confirm("Export a backup before resetting learning progress?")){if(!exportBackup(true))return;}
  const confirmed=await window.GrandLineWorkspace.confirm(summary,"Confirm progress reset");
  if(!confirmed)return;
  const records={
    "grandLineDSA.learningProgress.v1":JSON.stringify(Portable.emptyProgress()),
    "grandLineDSA.bookProgress.v1":JSON.stringify({current:"1.1",statuses:{}}),
    "grandLineDSA":null
  };
  if(includePreferences)records["grandLineDSA.settings.v1"]=JSON.stringify(Portable.DEFAULT_SETTINGS);
  if(!flushExperimentBeforeTransition())return;
  const result=writeRecords(records);
  if(!result.ok){toast(result.error);return;}
  toast("Learning progress reset. Reloading the workspace.");
  setTimeout(()=>window.location.reload(),350);
}
async function resetActiveExperiment(){
  const experiments=window.GrandLineExperiments;
  if(!experiments||!experiments.isHealthy()){toast("Experiment storage is invalid or unavailable. No reset was applied.");return;}
  const state=experiments.getState();
  if(!state.active){toast("There is no active experiment to reset.");return;}
  if(window.confirm("Export a backup before resetting the active experiment?")){if(!exportBackup(true))return;}
  const confirmed=await window.GrandLineWorkspace.confirm("Delete only the active experiment? All "+state.saved.length+" saved experiments, custom templates, learning progress, profile, and workspace preferences will remain unchanged.","Confirm active experiment reset");
  if(!confirmed)return;
  if(!flushExperimentBeforeTransition())return;
  const next={schemaVersion:state.schemaVersion,active:null,saved:state.saved};
  const result=writeRecords({"grandLineDSA.experiments.v1":JSON.stringify(next)});
  if(!result.ok){toast(result.error);return;}
  toast("Active experiment reset. Reloading the workspace.");
  setTimeout(()=>window.location.reload(),350);
}
async function deleteLocalProfile(){
  if(window.confirm("Export a backup before deleting the local profile and learning data?")){if(!exportBackup(true))return;}
  const confirmed=await window.GrandLineWorkspace.confirm("Delete the local profile, learning progress, and active/saved experiments? A new Learner profile will be created on reload. Custom templates, notification history, and workspace preferences will be retained. This cannot be undone.","Delete local profile and learning data");
  if(!confirmed)return;
  if(!flushExperimentBeforeTransition())return;
  const hadCustomAvatar=profile.avatarType==="custom";
  const nextProfile=Services.normalizeProfile({});
  const result=writeRecords({
    "grandLineDSA.profile.v1":JSON.stringify(nextProfile),
    "grandLineDSA.learningProgress.v1":null,
    "grandLineDSA.bookProgress.v1":null,
    "grandLineDSA":null,
    "grandLineDSA.experiments.v1":JSON.stringify(window.GrandLineExperimentStore.emptyState())
  });
  if(!result.ok){toast(result.error);return;}
  const avatarRemoved=await removeAvatar();
  toast(hadCustomAvatar&&!avatarRemoved?"Profile, progress, and experiments were reset, but the custom avatar image could not be deleted from IndexedDB. Templates and preferences were retained.":"Local profile, progress, and experiments deleted. Templates and preferences were retained.");
  setTimeout(()=>window.location.reload(),350);
}
function openProfileEditor(){
  $("#profileDisplayName").value=profile.displayName;
  $$('input[name="profileAvatar"]').forEach(node=>node.checked=node.value===(profile.avatarType==="preset"?profile.avatarPreset:profile.avatarType));
  $("#profileAvatarFile").value="";avatarDraft=null;
  const preview=$("#profileAvatarPreview");preview.innerHTML=profile.avatarType==="custom"&&avatarUrl?avatarMarkup("large"):"No new image selected";preview.dataset.previewUrl="";
  $("#profileEditorDialog").showModal();
}
function init(){
  let hadSettingsRecord=true;
  try{hadSettingsRecord=localStorage.getItem(Services.SETTINGS_KEY)!==null;}catch(error){}
  settings.load();notices.load();
  try { if (!hadSettingsRecord) { const previousTheme=localStorage.getItem("grandLineDSA.workspace.theme.v1"); if(previousTheme==="dark"||previousTheme==="light")settings.update("appearance","theme",previousTheme);
      const oldSpeed=localStorage.getItem("grandLineDSA.visualizer.speed.v1"),speedMap={"auto":"automatic","0.5":"0.5x","1":"1x","2":"2x"};
      if(speedMap[oldSpeed])settings.update("playback","speed",speedMap[oldSpeed]);
      const oldDetail=localStorage.getItem("grandLineDSA.visualizer.detailMode.v1");
      if(oldDetail==="standard"||oldDetail==="detailed")settings.update("playback","detailMode",oldDetail);
    } } catch(error) {}
  loadProfile();
  getAvatar();
  renderProfile();renderNotificationBadge();renderSettings();
  if(window.GrandLineWorkspace)window.GrandLineWorkspace.setTheme(settings.snapshot().appearance.theme);
  const playbackDefaults=settings.snapshot().playback,speedControl=$("#vizSpeed");
  const speedMap={automatic:"auto","0.5x":"0.5","1x":"1","2x":"2"},storedSpeed=speedMap[playbackDefaults.speed]||"auto";try{localStorage.setItem("grandLineDSA.visualizer.speed.v1",storedSpeed);}catch(error){}if(speedControl)speedControl.value=storedSpeed;
  try{localStorage.setItem("grandLineDSA.visualizer.detailMode.v1",playbackDefaults.detailMode);}catch(error){}
  if(playbackDefaults.detailMode==="detailed"){const detailed=document.querySelector("[data-detail=detailed]");if(detailed)detailed.click();}
  applyReducedMotion(settings.snapshot().accessibility.reducedMotion);
  applyAnnouncementPreference(settings.snapshot().accessibility.announcements);
  const searchDialog=$("#globalSearchDialog");
  document.addEventListener("grand-line:visualizer-step",announceVisualizerStep);
  const motionQuery=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)");
  if(motionQuery){const onMotionChange=()=>{if(settings.snapshot().accessibility.reducedMotion==="system")applyReducedMotion("system");};if(motionQuery.addEventListener)motionQuery.addEventListener("change",onMotionChange);else if(motionQuery.addListener)motionQuery.addListener(onMotionChange);}
  document.addEventListener("grand-line:theme-changed",event=>settings.update("appearance","theme",event.detail.theme));
  document.addEventListener("grand-line:playback-speed-changed",event=>{const map={auto:"automatic","0.5":"0.5x","1":"1x","2":"2x"};settings.update("playback","speed",map[event.detail.speed]||"automatic");});
  document.addEventListener("grand-line:playback-detail-changed",event=>settings.update("playback","detailMode",event.detail.detailMode));
  $("#workspaceSearchButton").addEventListener("click",()=>openSearch(false));
  $("#workspaceNotificationsButton").addEventListener("click",()=>{renderNotificationCenter();$("#notificationCenterDialog").showModal();});
  $("#workspaceProfileButton").addEventListener("click",()=>{$("#profileMenuDialog").showModal();renderProfile();});
  $("#globalSearchInput").addEventListener("input",()=>{searchPreview=null;renderSearchResults();});
  $("#globalSearchCategory").addEventListener("change",function(){
    const choices={all:[["relevance","Relevance"],["recent","Recently used"]],lessons:[["relevance","Relevance"],["alphabetical","Alphabetical"]],challenges:[["relevance","Relevance"],["difficulty","Difficulty"],["recent","Recently used"]],experiments:[["recent","Recently used"],["recently-created","Recently created"],["alphabetical","Alphabetical"]],templates:[["recently-modified","Recently modified"],["recently-created","Recently created"],["alphabetical","Alphabetical"]],operations:[["relevance","Relevance"],["alphabetical","Alphabetical"]],navigation:[["relevance","Relevance"],["alphabetical","Alphabetical"]]};
    const select=$("#globalSearchSort");select.replaceChildren();
    (choices[this.value]||choices.all).forEach(function(choice){const option=document.createElement("option");option.value=choice[0];option.textContent=choice[1];select.append(option);});
    renderSearchResults();
  });
  $("#globalSearchSort").addEventListener("change",renderSearchResults);
  $("#globalSearchExpand").addEventListener("click",()=>{searchFull=!searchFull;searchDialog.classList.toggle("is-full-search",searchFull);});
  $("#globalSearchResults").addEventListener("click",event=>{
    if(event.target.closest("[data-search-retry]")){openSearch(searchFull);return;}
    const categoryButton=event.target.closest("[data-search-category]");
    if(categoryButton){$("#globalSearchCategory").value=categoryButton.dataset.searchCategory;$("#globalSearchCategory").dispatchEvent(new Event("change",{bubbles:true}));return;}
    const button=event.target.closest("[data-search-result]");
    if(button){
      const item=searchRows.find(x=>x.id===button.dataset.searchResult)||null;
      if(item&&window.matchMedia&&window.matchMedia("(max-width:760px)").matches){launchSearchItem(item);return;}
      searchPreview=item;renderSearchPreview();
    }
    if(event.target.closest("[data-search-clear]")){$("#globalSearchInput").value="";searchPreview=null;renderSearchResults();}
  });
  $("#globalSearchPreview").addEventListener("click",event=>{
    if(event.target.closest("[data-search-back]")){searchPreview=null;renderSearchPreview();return;}
    const button=event.target.closest("[data-search-open]");if(button)launchSearchItem(searchPreview);
  });
  $("#globalSearchInput").addEventListener("keydown",event=>{if(event.key==="Enter"&&searchRows.length){searchPreview=searchRows[0];renderSearchPreview();}});
  document.addEventListener("keydown",event=>{
    const editing=event.target&&(event.target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"&&!editing){event.preventDefault();if(!searchDialog.open)openSearch(false);else $("#globalSearchInput").focus();}
    const interactive=event.target&&event.target.closest&&event.target.closest("button,a,input,textarea,select,[contenteditable=true]");
    if(!editing&&!interactive&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&(!event.shiftKey||event.key==="?")&&window.GrandLineWorkspace&&window.GrandLineWorkspace.getCurrentPage()==="visualizer"&&settings.snapshot().accessibility.keyboardShortcuts&&!searchDialog.open){
      const actions={" ":"vizPlay","ArrowLeft":"vizPrev","ArrowRight":"vizNext","Home":"vizReset","r":"vizReset","R":"vizReset"};
      if(actions[event.key]){const control=document.getElementById(actions[event.key]);if(control&&!control.disabled){event.preventDefault();control.click();}}
      else if(event.key==="End"){const next=document.getElementById("vizNext");if(next&&!next.disabled){event.preventDefault();let guard=0;while(next&&!next.disabled&&guard++<600)next.click();}}
      else if(event.key==="?"){event.preventDefault();toast("Visualizer shortcuts: Space play/pause · ←/→ step · Home/R reset · End final step.");}
    }
    if(event.key==="Escape"&&searchDialog.open){event.preventDefault();searchDialog.close();searchFull=false;searchDialog.classList.remove("is-full-search");}
  });
  $("#notificationCenterContent").addEventListener("click",event=>{
    const button=event.target.closest("[data-notification-action]");if(!button)return;
    const action=button.dataset.notificationAction,id=button.dataset.id;
    if(action==="read-all")notices.snapshot().forEach(x=>notices.markRead(x.id));
    if(action==="read")notices.markRead(id);
    if(action==="resolve"){notices.resolve(id);const toastNode=document.querySelector('[data-notification-toast="'+id+'"]');if(toastNode)toastNode.remove();}
    if(action==="clear")notices.clear(id);
    renderNotificationCenter();renderNotificationBadge();
  });
  $("#settingsWorkspace").addEventListener("click",event=>{
    if(event.target.closest("[data-settings-retry]")){const ok=settings.save();const status=$("#settingsSaveStatus"),retry=$("#settingsRetrySave");if(status)status.textContent=ok?"Saved":"Save failed · changes remain in this tab";if(retry)retry.hidden=ok;return;}
    if(event.target.closest("[data-import-cancel]")){clearPortableImport();return;}
    const importMode=event.target.closest("[data-import-mode]");if(importMode){applyPortableImport(importMode.dataset.importMode);return;}
    const category=event.target.closest("[data-settings-category]");if(category){activeSettingsCategory=category.dataset.settingsCategory;renderSettings();}
    const action=event.target.closest("[data-profile-action]");if(action)handleProfileAction(action.dataset.profileAction);
  });
  $("#settingsWorkspace").addEventListener("change",event=>{
    if(event.target.id==="settingsCategorySelect"){activeSettingsCategory=event.target.value;renderSettings();return;}
    if(event.target.id==="portableImportFile"){inspectPortableImport(event.target.files&&event.target.files[0]);return;}
    if(event.target.dataset.setting)updateSetting(event.target.dataset.setting,event.target);
  });
  $("#settingsWorkspace").addEventListener("change",event=>{
    if(event.target.id==="settingsDisplayName"){saveProfile({displayName:event.target.value});}
  });
  $("#settingsRestoreDefaults").addEventListener("click",async()=>{
    const ok=await window.GrandLineWorkspace.confirm("Restore Appearance, Playback, Accessibility, and Notification settings to defaults? Learning progress, experiments, profile, and templates will not be deleted.","Restore settings defaults");
    if(!ok)return;
    const saved=settings.restoreDefaults();if(saved){window.GrandLineWorkspace.setTheme("system");try{localStorage.setItem("grandLineDSA.visualizer.speed.v1","auto");localStorage.setItem("grandLineDSA.visualizer.detailMode.v1","standard");}catch(error){}const speed=$("#vizSpeed");if(speed){speed.value="auto";speed.dispatchEvent(new Event("change",{bubbles:true}));}const standard=document.querySelector("[data-detail=standard]");if(standard)standard.click();applyReducedMotion("system");applyAnnouncementPreference("balanced");activeSettingsCategory="appearance";renderSettings();toast("Settings restored. Learning data was not changed.");}
    else toast("Settings defaults could not be saved.");
  });
  $("#profileMenuContent").addEventListener("click",event=>{const action=event.target.closest("[data-profile-action]");if(action)handleProfileAction(action.dataset.profileAction);});
  $("#profileEditorDialog").addEventListener("click",event=>{
    if(event.target.closest("[data-profile-cancel]")){$("#profileEditorDialog").close();return;}
    if(event.target.closest("[data-profile-apply]"))applyProfileEdit();
  });
  $$('input[name="profileAvatar"]').forEach(node=>node.addEventListener("change",()=>{if(avatarDraft){avatarDraft=null;$("#profileAvatarFile").value="";const preview=$("#profileAvatarPreview");if(preview.dataset.previewUrl)URL.revokeObjectURL(preview.dataset.previewUrl);preview.dataset.previewUrl="";preview.textContent="No new image selected";}}));
  $("#profileEditorDialog").addEventListener("close",()=>{const preview=$("#profileAvatarPreview");if(preview.dataset.previewUrl){URL.revokeObjectURL(preview.dataset.previewUrl);preview.dataset.previewUrl="";}});
  $("#profileAvatarFile").addEventListener("change",event=>{
    const file=event.target.files&&event.target.files[0];if(!file)return;
    avatarDraft=null;
    const preview=$("#profileAvatarPreview");if(preview.dataset.previewUrl)URL.revokeObjectURL(preview.dataset.previewUrl);preview.dataset.previewUrl="";preview.textContent="No new image selected";
    if(!["image/png","image/jpeg","image/webp"].includes(file.type)){toast("Choose a PNG, JPEG, or WebP image.");event.target.value="";return;}
    if(file.size>2*1024*1024){toast("Avatar images must be 2 MB or smaller.");event.target.value="";return;}
    avatarDraft=file;const url=URL.createObjectURL(file);preview.innerHTML='<img alt="Avatar preview" src="'+url+'">';preview.dataset.previewUrl=url;
  });
  $("#notificationPreferencesShortcut").addEventListener("click",()=>{activeSettingsCategory="notifications";renderSettings();$("#notificationCenterDialog").close();window.GrandLineWorkspace.navigate("settings");});
  document.addEventListener("grand-line:notification",event=>emitNotice(event.detail||{}));
  document.addEventListener("grand-line:experiment-save-status",event=>{
    const detail=event.detail||{};
    if(detail.status==="failed")emitNotice({category:"save-failures",critical:true,title:"Experiment save failed",message:detail.message||"Your changes remain in this tab. Retry saving."});
    else if(detail.status==="saved"){
      notices.snapshot().filter(item=>item.category==="save-failures"&&item.critical&&!item.resolved).forEach(item=>{notices.resolve(item.id);const node=document.querySelector('[data-notification-toast="'+item.id+'"]');if(node)node.remove();});
      renderNotificationCenter();renderNotificationBadge();
      emitNotice({category:"save-notifications",title:"Experiment saved",message:detail.message||"Your experiment was saved."});
    }
  });
  document.addEventListener("grand-line:experiment-activity",event=>emitNotice(Object.assign({category:"experiment-activity"},event.detail||{})));
  document.addEventListener("grand-line:challenge-completed",event=>emitNotice(Object.assign({category:"challenge-completions",title:"Challenge completed"},event.detail||{})));
  document.addEventListener("grand-line:progress-milestone",event=>emitNotice(Object.assign({category:"progress-milestones"},event.detail||{})));
  document.addEventListener("grand-line:storage-error",event=>emitNotice(Object.assign({category:"errors",critical:true},event.detail||{})));
  window.GrandLineNotifications={add:emitNotice,resolve:id=>{notices.resolve(id);renderNotificationCenter();renderNotificationBadge();},getAll:notices.snapshot};
  window.GrandLineProfile={get:()=>JSON.parse(JSON.stringify(profile)),exportBackup:exportBackup};
  window.GrandLineSettings={get:settings.snapshot,update:(group,key,value)=>{const ok=settings.update(group,key,value);renderSettings();return ok;}};
}
function handleProfileAction(action){
  if(action==="edit"){openProfileEditor();$("#profileMenuDialog").close();}
  if(action==="progress"){window.GrandLineWorkspace.navigate("progress");$("#profileMenuDialog").close();}
  if(action==="settings"){window.GrandLineWorkspace.navigate("settings");$("#profileMenuDialog").close();}
  if(action==="backup"){const checkbox=$("#backupIncludeActive");if(checkbox)exportBackup(checkbox.checked);else exportBackupWithChoice();}
  if(action==="delete"){deleteLocalProfile();}
  if(action==="reset-progress"){resetLearningProgress();}
  if(action==="reset-active-experiment"){resetActiveExperiment();}
}
async function applyProfileEdit(){
  const name=Array.from($("#profileDisplayName").value.trim()).slice(0,30).join("")||"Learner";
  const choice=$('input[name="profileAvatar"]:checked');
  const avatarValue=choice?choice.value:"initials";
  if(avatarDraft){try{await storeAvatar(avatarDraft);saveProfile({displayName:name,avatarType:"custom"});}catch(error){toast(error.message||"Avatar could not be stored in this browser.");return;}}
  else if(avatarValue==="initials"){await removeAvatar();saveProfile({displayName:name,avatarType:"initials"});}
  else if(PRESETS[avatarValue]){await removeAvatar();saveProfile({displayName:name,avatarType:"preset",avatarPreset:avatarValue});}
  else if(avatarValue==="custom")saveProfile({displayName:name,avatarType:"custom"});
  else saveProfile({displayName:name,avatarType:"initials"});
  $("#profileEditorDialog").close();renderProfile();toast("Profile updated.");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
