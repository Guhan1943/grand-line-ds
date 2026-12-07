(function(){
"use strict";
const body=document.body;
const sidebar=document.getElementById("workspaceSidebar");
const overlay=document.getElementById("workspaceOverlay");
const pageRoot=document.getElementById("workspacePages");
const pages=Array.from(document.querySelectorAll("[data-workspace-page]"));
const navLinks=Array.from(document.querySelectorAll("[data-workspace-target]"));
const title=document.getElementById("workspacePageTitle");
const breadcrumb=document.getElementById("workspaceBreadcrumb");
const actions=document.getElementById("workspacePageActions");
const THEME_KEY="grandLineDSA.workspace.theme.v1";
const SIDEBAR_KEY="grandLineDSA.workspace.sidebar.v1";
const labels={dashboard:"Dashboard",overview:"Dashboard",lesson:"Learning",curriculum:"Curriculum",visualizer:"Visualizer",experiments:"Experiments",templates:"Templates",challenges:"Challenges",progress:"Progress",settings:"Settings"};
const icons={dashboard:"◎",overview:"◎",lesson:"⌂",curriculum:"▤",visualizer:"▦",experiments:"◫",templates:"▤",challenges:"◇",progress:"↗",settings:"⚙"};
let currentPage="dashboard";
let toastTimer=null;
let visualizerPanel=null;
let visualizerRoot=null;
let overviewShell=null;
let overviewFooter=null;
let visualizerPage=null;
let visualizerObserver=null;
function safeRead(key){try{return localStorage.getItem(key);}catch(error){return null;}}
function safeWrite(key,value){try{localStorage.setItem(key,value);return true;}catch(error){return false;}}
function applyTheme(theme){
  const selected=theme==="system"?(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):(theme==="light"?"light":"dark");
  body.dataset.theme=selected;
  body.dataset.themePreference=theme==="system"?"system":selected;
  const button=document.getElementById("workspaceThemeToggle");
  if(button){button.textContent=selected==="dark"?"Light theme":"Dark theme";button.setAttribute("aria-label","Switch to "+(selected==="dark"?"light":"dark")+" theme");}
}
function initTheme(){
  const saved=safeRead(THEME_KEY);
  if(saved==="dark"||saved==="light"||saved==="system"){applyTheme(saved);return;}
  // Grand Line DSA now starts in dark glass mode unless the learner has saved a preference.
  // The explicit system preference remains available when selected from Settings.
  applyTheme("dark");
}
function setSidebarCollapsed(collapsed){
  body.classList.toggle("sidebar-collapsed",collapsed);
  const button=document.getElementById("workspaceSidebarToggle");
  if(button){button.setAttribute("aria-expanded",String(!collapsed));button.setAttribute("aria-label",collapsed?"Expand sidebar":"Collapse sidebar");}
  safeWrite(SIDEBAR_KEY,collapsed?"collapsed":"expanded");
}
function closeDrawer(restoreFocus){
  body.classList.remove("drawer-open");
  const main=document.querySelector(".workspace-main");
  if(main)main.inert=false;
  const menu=document.getElementById("workspaceMobileMenu");
  if(menu){menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation menu");if(restoreFocus)menu.focus();}
}
function openDrawer(){
  body.classList.add("drawer-open");
  const main=document.querySelector(".workspace-main");
  if(main)main.inert=true;
  const menu=document.getElementById("workspaceMobileMenu");
  if(menu){menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Close navigation menu");}
  const firstLink=sidebar&&sidebar.querySelector("[data-workspace-target]");
  if(firstLink)firstLink.focus();
}
function refreshVisualizerPanel(){
  if(!visualizerPanel||!visualizerRoot)return;
  const loading=visualizerRoot.getAttribute("aria-busy")==="true";
  const hasElements=visualizerRoot.children.length>0;
  const hasText=visualizerRoot.textContent.trim().length>0;
  visualizerPanel.hidden=!(loading||hasElements||hasText);
}
function placeVisualizer(page){
  if(!visualizerPanel)return;
  if(page==="visualizer"&&visualizerPage){visualizerPage.append(visualizerPanel);}
  else if(overviewShell){overviewShell.insertBefore(visualizerPanel,overviewFooter);}
  refreshVisualizerPanel();
}
function showPage(name,updateHash,moveFocus){
  const requested=labels[name]?name:"dashboard";
  const page=requested==="overview"?"dashboard":requested;
  const contentPage=page==="lesson"?"overview":page;
  currentPage=page;
  placeVisualizer(contentPage);
  pages.forEach(function(node){node.hidden=node.dataset.workspacePage!==contentPage;});
  navLinks.forEach(function(link){
    const active=link.dataset.workspaceTarget===page;
    if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  });
  title.textContent=labels[page];
  breadcrumb.textContent=(page==="lesson"||page==="visualizer"?"Workspace":"Grand Line DSA")+" / "+labels[page];
  if(pageRoot)pageRoot.scrollTo({top:0,behavior:"auto"});
  renderHeaderActions(page);
  closeDrawer();
  if(updateHash&&window.location.hash!=="#"+page)history.pushState({workspacePage:page},"","#"+page);
  document.title="Grand Line DSA · "+labels[page];
  if(moveFocus&&title){title.focus({preventScroll:true});}
}
function renderHeaderActions(page){
  actions.innerHTML="";
  if(page==="lesson"){
    const button=makeAction("Continue lesson",true,function(){
      const target=document.getElementById("lessonPanel");
      if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
      const current=document.getElementById("lessonTitle");
      if(current)current.setAttribute("tabindex","-1");
    });
    actions.append(button);
  }else if(page==="curriculum"){
    actions.append(makeAction("Back to overview",false,function(){showPage("overview",true);}));
  }else if(page==="visualizer"){
    actions.append(makeAction("Build steps",true,function(){const button=document.getElementById("vizBuild");if(button)button.click();}));
    actions.append(makeAction("Reset",false,function(){const button=document.getElementById("vizReset");if(button)button.click();}));
  }
}
function makeAction(text,primary,callback){
  const button=document.createElement("button");
  button.type="button";button.className="workspace-action"+(primary?" workspace-action-primary":"");
  button.textContent=text;button.addEventListener("click",callback);return button;
}
function showToast(message){
  const region=document.getElementById("workspaceToastRegion");
  if(!region)return;
  const toast=document.createElement("div");
  toast.className="workspace-toast";toast.setAttribute("role","status");toast.textContent=message;
  region.append(toast);
  window.setTimeout(function(){toast.remove();},3600);
}
function init(){
  const roadmap=document.getElementById("roadmapPanel");
  const curriculumContent=document.getElementById("curriculumContent");
  if(roadmap&&curriculumContent)curriculumContent.append(roadmap);
  visualizerPanel=document.getElementById("visualizerPanel");
  visualizerRoot=document.getElementById("dsaVisualizer");
  overviewShell=document.querySelector("#page-overview .workspace-content-shell");
  overviewFooter=document.querySelector("#page-overview .workspace-content-shell > footer");
  visualizerPage=document.querySelector('[data-workspace-page="visualizer"]');
  if(visualizerRoot){
    visualizerObserver=new MutationObserver(refreshVisualizerPanel);
    visualizerObserver.observe(visualizerRoot,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["aria-busy"]});
  }
  const savedSidebar=safeRead(SIDEBAR_KEY);
  setSidebarCollapsed(savedSidebar==="collapsed");
  initTheme();
  document.getElementById("workspaceSidebarToggle").addEventListener("click",function(){setSidebarCollapsed(!body.classList.contains("sidebar-collapsed"));});
  document.getElementById("workspaceMobileMenu").addEventListener("click",function(){body.classList.contains("drawer-open")?closeDrawer():openDrawer();});
  overlay.addEventListener("click",function(){closeDrawer(true);});
  document.getElementById("workspaceThemeToggle").addEventListener("click",function(){const next=body.dataset.theme==="dark"?"light":"dark";applyTheme(next);safeWrite(THEME_KEY,next);document.dispatchEvent(new CustomEvent("grand-line:theme-changed",{detail:{theme:next}}));});
  navLinks.forEach(function(link){link.addEventListener("click",function(){showPage(link.dataset.workspaceTarget,true,true);});});
  window.addEventListener("hashchange",function(){showPage(window.location.hash.slice(1),false);});
  window.addEventListener("popstate",function(){showPage(window.location.hash.slice(1),false);});
  document.addEventListener("keydown",function(event){
    if(!body.classList.contains("drawer-open"))return;
    if(event.key==="Escape"){event.preventDefault();closeDrawer(true);return;}
    if(event.key!=="Tab")return;
    const focusable=Array.from(sidebar.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(node){return !node.hidden;});
    if(!focusable.length){event.preventDefault();return;}
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&(document.activeElement===first||!sidebar.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!sidebar.contains(document.activeElement))){event.preventDefault();first.focus();}
  });
  const initial=window.location.hash.slice(1);
  showPage(labels[initial]?initial:"dashboard",!labels[initial]);
  const dialog=document.getElementById("workspaceDialog");
  let dialogResolve=null;
  document.getElementById("workspaceDialogCancel").addEventListener("click",function(){if(dialog.open)dialog.close("cancel");});
  document.getElementById("workspaceDialogConfirm").addEventListener("click",function(){if(dialog.open)dialog.close("confirm");});
  dialog.addEventListener("close",function(){if(dialogResolve){dialogResolve(dialog.returnValue==="confirm");dialogResolve=null;}});
  window.GrandLineWorkspace={
    navigate:function(page){if(labels[page])showPage(page==="overview"?"lesson":page,true);},
    toast:showToast,
    confirm:function(message,heading){
      document.getElementById("workspaceDialogTitle").textContent=heading||"Confirm action";
      document.getElementById("workspaceDialogMessage").textContent=message;
      dialog.showModal();
      return new Promise(function(resolve){dialogResolve=resolve;});
    },
    getCurrentPage:function(){return currentPage;},
    setTheme:function(theme){const next=["system","dark","light"].includes(theme)?theme:"system";applyTheme(next);safeWrite(THEME_KEY,next);}
  };
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
