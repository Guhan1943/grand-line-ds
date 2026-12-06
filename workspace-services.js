(function(root){
"use strict";
const NOTIFICATION_KEY="grandLineDSA.notifications.v1";
const SETTINGS_KEY="grandLineDSA.settings.v1";
const PROFILE_KEY="grandLineDSA.profile.v1";
const NOTIFICATION_VERSION=1, SETTINGS_VERSION=1, PROFILE_VERSION=1;
const CATEGORIES=["errors","save-failures","experiment-activity","challenge-completions","progress-milestones","save-notifications"];
const DEFAULT_PREFERENCES={"errors":true,"save-failures":true,"experiment-activity":true,"challenge-completions":true,"progress-milestones":true,"save-notifications":false};
const DEFAULT_SETTINGS={
  schemaVersion:SETTINGS_VERSION,
  appearance:{theme:"system"},
  playback:{speed:"automatic",detailMode:"standard"},
  accessibility:{reducedMotion:"system",keyboardShortcuts:true,announcements:"balanced"},
  notifications:Object.assign({},DEFAULT_PREFERENCES),
  profile:{},
  dataPrivacy:{}
};
function safeParse(raw){try{return raw===null?null:JSON.parse(raw);}catch(error){return null;}}
function resolveStorage(storage){
  if(storage)return storage;
  try{return root.localStorage;}
  catch(error){return{getItem:function(){throw error;},setItem:function(){throw error;},removeItem:function(){throw error;}};}
}
function clone(value){return JSON.parse(JSON.stringify(value));}
function createSettingsStore(storage){
  const io=resolveStorage(storage); let state=clone(DEFAULT_SETTINGS),healthy=true,blocked=false;
  function load(){
    try{
      const raw=io.getItem(SETTINGS_KEY);
      if(raw===null){state=clone(DEFAULT_SETTINGS);save();return snapshot();}
      const parsed=safeParse(raw);
      if(!parsed||parsed.schemaVersion!==SETTINGS_VERSION||typeof parsed!=="object"){healthy=false;blocked=true;return snapshot();}
      state=clone(DEFAULT_SETTINGS);
      ["appearance","playback","accessibility","notifications"].forEach(k=>{if(parsed[k]&&typeof parsed[k]==="object")state[k]=Object.assign({},state[k],parsed[k]);});
      if(!["system","dark","light"].includes(state.appearance.theme))state.appearance.theme="system";
      if(!["automatic","0.5x","1x","2x"].includes(state.playback.speed))state.playback.speed="automatic";
      if(!["standard","detailed"].includes(state.playback.detailMode))state.playback.detailMode="standard";
      if(!["system","reduce","no-preference"].includes(state.accessibility.reducedMotion))state.accessibility.reducedMotion="system";
      if(typeof state.accessibility.keyboardShortcuts!=="boolean")state.accessibility.keyboardShortcuts=true;
      if(!["balanced","all","critical"].includes(state.accessibility.announcements))state.accessibility.announcements="balanced";
      CATEGORIES.forEach(k=>{if(k==="errors"||k==="save-failures")state.notifications[k]=true;else state.notifications[k]=state.notifications[k]!==false;});
      healthy=true;
    }catch(error){healthy=false;}
    return snapshot();
  }
  function save(){if(blocked){healthy=false;return false;}try{io.setItem(SETTINGS_KEY,JSON.stringify(state));healthy=true;return true;}catch(error){healthy=false;return false;}}
  function update(category,key,value){
    if(!["appearance","playback","accessibility","notifications"].includes(category)||!Object.prototype.hasOwnProperty.call(state[category],key))return false;
    const allowed={
      "appearance.theme":["system","dark","light"],
      "playback.speed":["automatic","0.5x","1x","2x"],
      "playback.detailMode":["standard","detailed"],
      "accessibility.reducedMotion":["system","reduce","no-preference"],
      "accessibility.announcements":["balanced","all","critical"]
    };
    const path=category+"."+key;
    if(allowed[path]&&!allowed[path].includes(value))return false;
    if((category==="notifications"||category==="accessibility"&&key==="keyboardShortcuts")&&typeof value!=="boolean")return false;
    if(category==="notifications"&&(key==="errors"||key==="save-failures"))value=true;
    state[category][key]=value;return save();
  }
  function restoreDefaults(){if(blocked)return false;state=clone(DEFAULT_SETTINGS);return save();}
  function snapshot(){return clone(state);}
  return {load,save,update,restoreDefaults,snapshot,isHealthy:()=>healthy};
}
function createNotificationStore(storage,clock){
  const io=resolveStorage(storage),now=clock||Date.now;let state={schemaVersion:NOTIFICATION_VERSION,items:[]},healthy=true,blocked=false;
  function load(){
    try{const raw=io.getItem(NOTIFICATION_KEY);if(raw===null){save();return snapshot();}
      const parsed=safeParse(raw);
      if(!parsed||parsed.schemaVersion!==NOTIFICATION_VERSION||!Array.isArray(parsed.items)){healthy=false;blocked=true;return snapshot();}
      state={schemaVersion:1,items:parsed.items.filter(x=>x&&typeof x.id==="string"&&CATEGORIES.includes(x.category)&&typeof x.title==="string").slice(-100).map(x=>Object.assign({read:false,critical:false,resolved:false,createdAt:now()},x))};healthy=true;
    }catch(error){healthy=false;}return snapshot();
  }
  function save(){if(blocked){healthy=false;return false;}try{io.setItem(NOTIFICATION_KEY,JSON.stringify(state));healthy=true;return true;}catch(error){healthy=false;return false;}}
  function add(input){
    const item=input||{},category=CATEGORIES.includes(item.category)?item.category:"save-notifications";
    const critical=Boolean(item.critical)||category==="errors"||category==="save-failures";
    const record={id:String(item.id||("notice-"+now()+"-"+Math.random().toString(36).slice(2,8))),category,title:String(item.title||"Notification").slice(0,100),message:String(item.message||"").slice(0,500),critical:critical,resolved:Boolean(item.resolved),read:false,createdAt:Number(item.createdAt)||now(),action:item.action?String(item.action).slice(0,100):""};
    state.items.push(record);state.items=state.items.slice(-100);save();return clone(record);
  }
  function markRead(id){const item=state.items.find(x=>x.id===id);if(!item)return false;item.read=true;return save();}
  function resolve(id){const item=state.items.find(x=>x.id===id);if(!item)return false;item.resolved=true;item.read=true;return save();}
  function clear(id){const item=state.items.find(x=>x.id===id);if(!item||item.critical&&!item.resolved)return false;state.items=state.items.filter(x=>x.id!==id);return save();}
  function clearRead(){const before=state.items.length;state.items=state.items.filter(x=>!x.read||x.critical&&!x.resolved);save();return before-state.items.length;}
  function unreadCount(){return state.items.filter(x=>!x.read).length;}
  function snapshot(){return clone(state.items);}
  return {load,add,markRead,resolve,clear,clearRead,unreadCount,snapshot,isHealthy:()=>healthy};
}
function normalizeProfile(input){
  const p=input&&typeof input==="object"?input:{};
  const name=Array.from(String(p.displayName||"").trim()).slice(0,30).join("")||"Learner";
  const presets=["initials","compass","ship","anchor","sword","wave","book","star"];
  return {schemaVersion:PROFILE_VERSION,displayName:name,avatarType:["initials","preset","custom"].includes(p.avatarType)?p.avatarType:"initials",avatarPreset:presets.includes(p.avatarPreset)?p.avatarPreset:"compass",avatarUpdatedAt:Number(p.avatarUpdatedAt)||0,createdAt:Number(p.createdAt)||Date.now(),updatedAt:Number(p.updatedAt)||Date.now()};
}
function createSearchEngine(){
  function score(item,query){
    const q=String(query||"").trim().toLocaleLowerCase();if(!q)return 0;
    const title=String(item.title||"").toLocaleLowerCase(),description=String(item.description||"").toLocaleLowerCase(),keywords=(item.keywords||[]).join(" ").toLocaleLowerCase();
    if(title===q)return 120;if(title.startsWith(q))return 95;if(title.includes(q))return 75;
    if(keywords.includes(q))return 55;if(description.includes(q))return 35;
    const tokens=q.split(/\s+/).filter(Boolean);const hay=title+" "+description+" "+keywords;
    const matches=tokens.filter(t=>hay.includes(t)).length;
    return matches?Math.round(20*matches/tokens.length):0;
  }
  function search(items,query,options){
    const opts=options||{},q=String(query||"").trim();if(!q)return [];
    let rows=items.map(item=>Object.assign({},item,{relevance:score(item,q)})).filter(x=>x.relevance>0);
    if(opts.category&&opts.category!=="all")rows=rows.filter(x=>x.category===opts.category);
    const sort=opts.sort||"relevance";
    rows.sort((a,b)=>{
      if(sort==="alphabetical")return a.title.localeCompare(b.title);
      if(sort==="difficulty")return (a.difficultyRank||9)-(b.difficultyRank||9)||b.relevance-a.relevance;
      if(sort==="recent")return (b.lastUsedAt||b.updatedAt||b.createdAt||0)-(a.lastUsedAt||a.updatedAt||a.createdAt||0)||b.relevance-a.relevance;
      if(sort==="recently-created")return (b.createdAt||0)-(a.createdAt||0)||b.relevance-a.relevance;
      if(sort==="recently-modified")return (b.updatedAt||0)-(a.updatedAt||0)||b.relevance-a.relevance;
      return b.relevance-a.relevance||(b.lastUsedAt||0)-(a.lastUsedAt||0)||a.title.localeCompare(b.title);
    });
    return rows;
  }
  return {score,search};
}
const api={NOTIFICATION_KEY,SETTINGS_KEY,PROFILE_KEY,CATEGORIES,DEFAULT_SETTINGS:clone(DEFAULT_SETTINGS),createSettingsStore,createNotificationStore,normalizeProfile,createSearchEngine,resolveStorage};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.GrandLineWorkspaceServices=api;
})(typeof window!=="undefined"?window:globalThis);
