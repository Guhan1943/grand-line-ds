"use strict";
const assert=require("node:assert/strict");
const Services=require("../src/workspace/workspace-services.js");
function memoryStorage(seed){const data=Object.assign({},seed||{});return{getItem:key=>Object.prototype.hasOwnProperty.call(data,key)?data[key]:null,setItem:(key,value)=>{data[key]=String(value);},removeItem:key=>delete data[key],dump:()=>data};}
{
  const storage=memoryStorage();
  const settings=Services.createSettingsStore(storage);
  settings.load();
  assert.equal(settings.snapshot().appearance.theme,"system");
  assert.equal(settings.update("appearance","theme","dark"),true);
  assert.equal(settings.snapshot().appearance.theme,"dark");
  assert.equal(settings.update("notifications","errors",false),true);
  assert.equal(settings.snapshot().notifications.errors,true,"critical errors cannot be disabled");
  assert.equal(settings.update("notifications","save-failures",false),true);
  assert.equal(settings.snapshot().notifications["save-failures"],true,"critical save failures cannot be disabled");
  assert.equal(settings.update("unknown","key",true),false);
  assert.equal(settings.update("appearance","theme","neon"),false,"unsupported settings values are rejected");
  assert.equal(settings.update("accessibility","keyboardShortcuts","yes"),false,"boolean preferences require boolean values");
  assert.equal(settings.restoreDefaults(),true);
  assert.equal(settings.snapshot().appearance.theme,"system");
}
{
  const raw="{broken";
  const storage=memoryStorage({[Services.SETTINGS_KEY]:raw});
  const settings=Services.createSettingsStore(storage);
  settings.load();
  assert.equal(settings.isHealthy(),false);
  assert.equal(settings.update("appearance","theme","light"),false);
  assert.equal(storage.getItem(Services.SETTINGS_KEY),raw,"corrupt settings must not be overwritten automatically");
  assert.equal(settings.restoreDefaults(),true,"explicit Restore Defaults can recover corrupt settings");
  assert.equal(JSON.parse(storage.getItem(Services.SETTINGS_KEY)).schemaVersion,1);
  const unavailable=Services.createSettingsStore({getItem(){throw new Error("blocked");},setItem(){throw new Error("blocked");}});
  unavailable.load();
  assert.equal(unavailable.isHealthy(),false,"unavailable storage is reported without crashing");
  assert.equal(unavailable.update("appearance","theme","light"),false);
}
{
  let time=100;
  const storage=memoryStorage();
  const notices=Services.createNotificationStore(storage,()=>++time);
  notices.load();
  const ordinary=notices.add({category:"challenge-completions",title:"Challenge complete",message:"Array traversal"});
  const critical=notices.add({category:"save-failures",title:"Save failed",critical:true});
  assert.equal(notices.unreadCount(),2);
  assert.equal(notices.clear(critical.id),false,"unresolved critical notifications cannot be cleared");
  assert.equal(notices.markRead(ordinary.id),true);
  assert.equal(notices.unreadCount(),1);
  assert.equal(notices.resolve(critical.id),true);
  assert.equal(notices.clear(critical.id),true,"resolved critical notifications can be cleared");
  for(let i=0;i<105;i++)notices.add({category:"save-notifications",title:"Saved "+i});
  assert.equal(notices.snapshot().length,100,"notification history is bounded");
}
{
  const profile=Services.normalizeProfile({displayName:"  Guhan 🚀 Developer with a long name  ",avatarType:"preset",avatarPreset:"ship"});
  assert.equal(Array.from(profile.displayName).length,30,"profile names are limited to 30 Unicode code points");
  assert.equal(profile.avatarType,"preset");
  assert.equal(profile.avatarPreset,"ship");
  assert.equal(Services.normalizeProfile({displayName:"   "}).displayName,"Learner");
  assert.equal(Services.normalizeProfile({avatarType:"remote-url"}).avatarType,"initials");
  assert.equal(Services.normalizeProfile({avatarType:"custom"}).avatarType,"custom","custom avatar metadata is supported");
}
{
  const engine=Services.createSearchEngine();
  const items=[
    {id:"1",category:"lessons",title:"Array insertion",description:"Insert an element"},
    {id:"2",category:"operations",title:"Insertion",description:"Array operation"},
    {id:"3",category:"challenges",title:"Array insertion challenge",description:"Beginner challenge",difficultyRank:0}
  ];
  const rows=engine.search(items,"Array insertion",{});
  assert.equal(rows[0].id,"1","exact title match ranks above partial matches");
  assert.equal(engine.search(items,"insertion",{category:"operations"}).length,1,"category filtering is applied");
  assert.equal(engine.search(items,"nothing",{}).length,0,"no-match queries return an empty list");
}
console.log("Phase 5 workspace services tests passed.");
