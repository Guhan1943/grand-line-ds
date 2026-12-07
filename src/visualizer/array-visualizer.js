(function () {
"use strict";
const root=document.getElementById("dsaVisualizer");
if(!root||!window.ArrayExecutionEngine||!window.ArrayExecutionHistory)return;
root.innerHTML=[
'<div class="panel-heading"><div><h2>Array Visualizer</h2><p>Build a deterministic execution trace and inspect each algorithm decision.</p></div><span class="eyebrow">Reference structure · 01</span></div>',
'<div class="viz-session-bar"><div class="viz-session-main"><div class="viz-session-label"><small>Active experiment</small><strong id="vizSessionName">Loading session…</strong></div><span class="viz-session-pill" id="vizSessionStatus">Active</span><span class="viz-session-save" id="vizSaveState" data-state="saved">Saved</span><button type="button" class="workspace-action" id="vizRetrySave" hidden>Retry save</button></div><div class="viz-session-actions"><select id="vizSavedSessions" aria-label="Switch to a saved experiment"><option value="">Switch to saved experiment…</option></select><span class="viz-session-save" id="vizExperimentLimit">0 / 20 saved</span><button type="button" class="workspace-action" id="vizNewExperiment">New experiment</button><button type="button" class="workspace-action" id="vizSaveTemplate">Save as template</button><button type="button" class="workspace-action" id="vizOpenExperiments">All experiments</button></div></div>',
'<section class="viz-operation-picker" aria-label="Array operations">',
'<div class="viz-operation-group"><h3>Traversal</h3><button class="viz-operation-card is-selected" data-operation="traverse" aria-pressed="true" type="button"><strong>Traverse</strong><span>Visit each element</span></button></div>',
'<div class="viz-operation-group"><h3>Access &amp; modification</h3><div class="viz-operation-grid">',
'<button class="viz-operation-card" data-operation="access" aria-pressed="false" type="button"><strong>Access</strong><span>Read by index</span></button>',
'<button class="viz-operation-card" data-operation="update" aria-pressed="false" type="button"><strong>Update</strong><span>Replace a value</span></button>',
'<button class="viz-operation-card" data-operation="insert" aria-pressed="false" type="button"><strong>Insert</strong><span>Shift right, then write</span></button>',
'<button class="viz-operation-card" data-operation="delete" aria-pressed="false" type="button"><strong>Delete</strong><span>Shift left, then shrink</span></button></div></div>',
'<div class="viz-operation-group"><h3>Searching</h3><div class="viz-operation-grid">',
'<button class="viz-operation-card" data-operation="linearSearch" aria-pressed="false" type="button"><strong>Linear search</strong><span>Check one by one</span></button>',
'<button class="viz-operation-card" data-operation="binarySearch" aria-pressed="false" type="button"><strong>Binary search</strong><span>Halve a sorted range</span></button></div></div></section>',
'<section class="viz-input-panel" aria-label="Operation inputs"><div class="viz-input-grid">',
'<label class="viz-input-field viz-array-input">Array values <span>Comma-separated integers · up to 20 · blank means empty</span><input id="vizValues" value="12, 7, 19, 4, 15" maxlength="160"></label>',
'<label class="viz-input-field" id="vizArgumentField"><span id="vizArgumentLabel">Index</span><input id="vizArgument" type="number" step="1" value="2"></label>',
'<label class="viz-input-field" id="vizValueField" hidden><span id="vizValueLabel">New value</span><input id="vizValue" type="number" step="1" value="99"></label></div>',
'<div class="viz-input-actions"><label class="viz-example-preset">Example<select id="vizExamplePreset"><option value="default">Operation example</option><option value="duplicates">Duplicates</option><option value="sorted">Sorted</option><option value="single">Single element</option><option value="empty">Empty array</option></select></label><button type="button" class="subtle-button" id="vizRestore">Restore example</button><button type="button" class="subtle-button" id="vizSort" hidden>Sort values explicitly</button><button type="button" class="workspace-action workspace-action-primary" id="vizBuild">Build steps</button></div>',
'<p class="viz-inline-note" id="vizInputNote">Traversal reads each value from left to right.</p><div class="visualizer-error" id="vizError" role="alert" aria-live="polite"></div></section>',
'<section class="viz-execution" aria-label="Execution playback"><div class="viz-execution-heading"><div><div class="eyebrow">Execution trace</div><h3 id="vizOperationTitle">Traverse</h3></div><div class="viz-granularity" role="group" aria-label="Inspector detail"><button type="button" data-detail="standard" aria-pressed="true">Standard</button><button type="button" data-detail="detailed" aria-pressed="false">Detailed</button></div></div>',
'<div class="viz-live-layout"><section class="viz-code-card viz-analysis-card"><h4>Pseudocode</h4><ol class="viz-pseudocode" id="vizPseudocode"><li>Build a trace to view synchronized pseudocode.</li></ol></section><div class="viz-stage"><div class="viz-canvas-wrap"><div class="viz-canvas-label"><span>Array state</span><span id="vizArrayLength">Length: —</span></div><div class="visualizer-array" id="vizArray" aria-live="polite"><p class="viz-empty-state">Build steps to inspect the array.</p></div></div>',
'<div class="viz-playback"><div class="viz-playback-controls"><button type="button" id="vizReset" disabled>Reset</button><button type="button" id="vizPrev" disabled>← Previous</button><button type="button" id="vizNext" disabled>Next →</button><button type="button" id="vizPlay" disabled>Play</button><label class="viz-speed-control">Speed<select id="vizSpeed"><option value="auto">Automatic</option><option value="0.5">0.5×</option><option value="1">1×</option><option value="2">2×</option></select></label></div>',
'<div class="viz-progress-row"><span id="vizStep">Step 0 of 0</span><span id="vizEvent">Waiting for trace</span></div><div class="viz-progress-track" role="progressbar" id="vizProgress" aria-label="Execution progress" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"><span id="vizProgressFill"></span></div></div>',
'<div class="viz-explanation" id="vizExplanation" aria-live="polite">Choose an operation and build steps to begin.</div>',
'<details class="viz-prediction-panel" id="vizPredictionPanel"><summary>Pause and predict the next step</summary><div class="viz-prediction-body"><p id="vizPredictionPrompt">Build a trace, then predict what changes before moving forward.</p><fieldset id="vizPredictionChoices"><legend>What will happen next?</legend><label><input type="radio" name="vizPrediction" value="array-change"> The array contents change</label><label><input type="radio" name="vizPrediction" value="comparison"> A comparison or condition is checked</label><label><input type="radio" name="vizPrediction" value="control-step"> An index, value, or control variable is read or updated</label><label><input type="radio" name="vizPrediction" value="finish"> The algorithm finishes</label></fieldset><button type="button" class="workspace-action workspace-action-primary" id="vizPredictionCheck" disabled>Check prediction</button><p id="vizPredictionFeedback" role="status" aria-live="polite" hidden></p></div></details></div></div>',
'<div class="viz-analysis-grid"><details class="viz-analysis-card viz-inspector" id="vizInspector" open><summary>Execution state</summary><div id="vizInspectorBody"><p class="viz-muted">Variables and counters appear here.</p></div></details></div>',
'<details class="viz-analysis-card viz-java-panel" id="vizJavaPanel"><summary>Java reference · synchronized with execution</summary><div class="viz-java-toolbar"><span id="vizJavaLineStatus" role="status" aria-live="polite">Build steps to highlight the corresponding Java line.</span><button type="button" class="subtle-button" id="vizCopyJava">Copy Java code</button></div><ol class="viz-java-code" id="vizJavaCode"></ol><p class="viz-muted">This is a reference implementation, not an arbitrary Java execution sandbox. Highlighting follows the deterministic Array trace.</p></details>',
'<details class="viz-history-panel"><summary>Execution history <span id="vizHistoryCount">0 steps</span></summary><ol id="vizHistory" class="viz-history-list"></ol></details>',
'<section class="viz-completion" id="vizCompletion" hidden aria-live="polite"><div class="eyebrow">Execution complete</div><h3>Final result</h3><div id="vizResult"></div><div class="viz-completion-actions"><button type="button" class="subtle-button" id="vizReplay">Replay</button><button type="button" class="workspace-action" id="vizAnother">Try another example</button></div></section></section>'
].join("");
const $=id=>root.querySelector("#"+id);
const examples={
traverse:{values:"12, 7, 19, 4, 15",argument:"",value:""},
access:{values:"12, 7, 19, 4, 15",argument:"2",value:""},
update:{values:"12, 7, 19, 4, 15",argument:"2",value:"99"},
insert:{values:"12, 7, 19, 4, 15",argument:"2",value:"99"},
delete:{values:"12, 7, 19, 4, 15",argument:"2",value:""},
linearSearch:{values:"12, 7, 19, 4, 15",argument:"19",value:""},
binarySearch:{values:"4, 7, 12, 15, 19",argument:"15",value:""}
};
const titles={traverse:"Traverse",access:"Access by index",update:"Update value",insert:"Insert at index",delete:"Delete at index",linearSearch:"Linear search",binarySearch:"Binary search"};
const descriptions={
traverse:"Read each element from index 0 to the final index.",
access:"Provide the index whose value you want to read.",
update:"Choose an existing index and the replacement value.",
insert:"Choose an index from 0 through the current length and a value to insert.",
delete:"Choose an existing index. Following elements will shift left.",
linearSearch:"Enter a target. The first matching index is returned.",
binarySearch:"Enter a target in an ascending array. The visualizer never sorts silently."
};
let operation="traverse",trace=null,history=null,cursor=0,timer=null,detailMode="standard",inspectorManual=false,builtInputs=null,predictionChoice="",predictionFeedback=null;
try{const savedDetail=window.localStorage.getItem("grandLineDSA.visualizer.detailMode.v1");if(savedDetail==="standard"||savedDetail==="detailed")detailMode=savedDetail;}catch(error){}
const SPEED_KEY="grandLineDSA.visualizer.speed.v1";
const INSPECTOR_KEY="grandLineDSA.visualizer.inspector.v1";
const JAVA_PANEL_KEY="grandLineDSA.visualizer.javaPanel.v1";
try{const savedSpeed=window.localStorage.getItem(SPEED_KEY);if(["auto","0.5","1","2"].includes(savedSpeed))$("vizSpeed").value=savedSpeed;
const savedInspector=window.localStorage.getItem(INSPECTOR_KEY);if(savedInspector==="open"||savedInspector==="closed"){inspectorManual=true;$("vizInspector").open=savedInspector==="open";}
const savedJavaPanel=window.localStorage.getItem(JAVA_PANEL_KEY);if(savedJavaPanel==="open"||savedJavaPanel==="closed")$("vizJavaPanel").open=savedJavaPanel==="open";}catch(error){}
function currentInputs(){return{values:$("vizValues").value,argument:$("vizArgument").value,value:$("vizValue").value};}
function saveSession(persist,render){
if(!window.GrandLineExperiments)return;
const step=trace&&trace.steps[cursor];
window.GrandLineExperiments.updateActive({
operation:operation,
inputs:currentInputs(),
builtInputs:builtInputs,
cursor:cursor,
stepId:step&&step.id||null,
detailMode:detailMode,
speed:$("vizSpeed").value,
inspectorOpen:$("vizInspector").open,
status:timer!==null?"active":trace&&cursor===trace.steps.length-1?"completed":"paused"
},{persist:persist!==false,render:render!==false});
}
function stop(persist){
const wasPlaying=timer!==null;
if(timer!==null)window.clearInterval(timer);
timer=null;$("vizPlay").textContent="Play";
if(wasPlaying&&persist!==false)saveSession(true);
}
function values(){
const raw=$("vizValues").value;if(!raw.trim())return[];
const parts=raw.split(",");
if(parts.some(part=>!/^[-+]?\d+$/.test(part.trim())))return null;
const parsed=parts.map(part=>Number(part.trim()));
return parsed.every(Number.isSafeInteger)?parsed:null;
}
function sorted(list){if(!Array.isArray(list))return false;for(let i=0;i<list.length;i++){if(!Number.isSafeInteger(list[i]))return false;if(i>0&&list[i-1]>list[i])return false;}return true;}
function updateInputs(){
const search=operation==="linearSearch"||operation==="binarySearch",hasValue=operation==="update"||operation==="insert";
$("vizArgumentField").hidden=operation==="traverse";$("vizValueField").hidden=!hasValue;
$("vizArgumentLabel").textContent=search?"Target value":"Index";
$("vizValueLabel").textContent=operation==="insert"?"Value to insert":"New value";
$("vizOperationTitle").textContent=titles[operation];
root.querySelectorAll("[data-operation]").forEach(button=>{const active=button.dataset.operation===operation;button.classList.toggle("is-selected",active);button.setAttribute("aria-pressed",String(active));});
const unsorted=operation==="binarySearch"&&!sorted(values());
$("vizSort").hidden=!unsorted;
$("vizInputNote").textContent=unsorted?"Binary search requires ascending order. Sort explicitly or edit the input; Build Steps will not reorder it.":descriptions[operation];
if(!trace)renderJava(null);
}
function choose(next){
if(next===operation)return;
stop();
const item=examples[next];
if(window.GrandLineExperiments){
const started=window.GrandLineExperiments.switchOperation({operation:next,inputs:item});
if(!started)updateInputs();
return;
}
operation=next;$("vizExamplePreset").value="default";$("vizValues").value=item.values;$("vizArgument").value=item.argument;$("vizValue").value=item.value;$("vizError").textContent="";builtInputs=null;trace=null;history=null;renderJava(null);updateInputs();
}
function applyPreset(preset){
const search=operation==="linearSearch"||operation==="binarySearch";
const samples={duplicates:"5, 2, 5, 5, 9",sorted:"1, 3, 5, 7, 9",single:"42",empty:""};
if(preset==="default"){restore();return;}
$("vizValues").value=samples[preset];
if(search)$("vizArgument").value=preset==="duplicates"?"5":preset==="sorted"?"7":preset==="single"?"42":"42";
else $("vizArgument").value=preset==="empty"?"0":preset==="single"?"0":"2";
if(operation==="insert"||operation==="update")$("vizValue").value="99";
$("vizError").textContent="";
updateInputs();
}
function restore(){$("vizExamplePreset").value="default";const item=examples[operation];$("vizValues").value=item.values;$("vizArgument").value=item.argument;$("vizValue").value=item.value;$("vizError").textContent="";updateInputs();saveSession(true);}
function renderArray(state,step){
const canvas=$("vizArray");canvas.innerHTML="";$("vizArrayLength").textContent="Length: "+state.length;
if(!state.length){const empty=document.createElement("p");empty.className="viz-empty-state";empty.textContent="The array is empty.";canvas.append(empty);return;}
let active=null;const v=step&&step.variables||{};
if(Number.isInteger(v.index))active=v.index;else if(Number.isInteger(v.mid))active=v.mid;else if(Number.isInteger(v.to))active=v.to;else if(Number.isInteger(v.from))active=v.from;
state.forEach((value,index)=>{const cell=document.createElement("div");cell.className="visualizer-cell"+(active===index?" active":"");cell.setAttribute("aria-label","Index "+index+", value "+value+(active===index?", current focus":""));const val=document.createElement("div");val.className="visualizer-cell-value";val.textContent=String(value);const idx=document.createElement("div");idx.className="visualizer-cell-index";idx.textContent="index "+index;const status=document.createElement("span");status.className="visualizer-cell-status";status.textContent=active===index?"Current focus":"";cell.append(val,idx,status);canvas.append(cell);});
}
function renderPseudocode(step){
const list=$("vizPseudocode");list.innerHTML="";
trace.pseudocode.forEach((line,index)=>{const item=document.createElement("li");item.textContent=line;if(step&&step.pseudocodeLine===index){item.className="is-active";item.setAttribute("aria-current","step");}list.append(item);});
}
function renderJava(step){
const reference=window.ArrayJavaReference.get(operation),list=$("vizJavaCode");list.innerHTML="";
reference.lines.forEach((line,index)=>{
const item=document.createElement("li"),number=document.createElement("span"),code=document.createElement("code");
number.className="viz-java-line-number";number.textContent=String(index+1);code.textContent=line;
if(step&&step.javaLine===index+1){item.className="is-active";item.setAttribute("aria-current","step");}
item.append(number,code);list.append(item);
});
$("vizJavaLineStatus").textContent=step&&step.javaLine?"Current Java line: "+step.javaLine:"No Java line selected";
}
function renderInspector(step){
const body=$("vizInspectorBody");body.innerHTML="";if(!step){body.textContent="Variables and counters appear here.";return;}
const vars=step.variables||{},keys=Object.keys(vars).filter(key=>detailMode==="detailed"||vars[key]!==null&&vars[key]!==undefined);
if(keys.length){const heading=document.createElement("h5");heading.textContent="Variables";body.append(heading);const grid=document.createElement("dl");grid.className="viz-inspector-grid";keys.forEach(key=>{const dt=document.createElement("dt");dt.textContent=key;const dd=document.createElement("dd");dd.textContent=Array.isArray(vars[key])?"["+vars[key].join(", ")+"]":String(vars[key]);grid.append(dt,dd);});body.append(grid);}
const counters=document.createElement("div");counters.className="viz-counter-grid";
[["Operations",step.counters.operations],["Comparisons",step.counters.comparisons],["Total",step.counters.total]].forEach(pair=>{const item=document.createElement("div"),strong=document.createElement("strong"),label=document.createElement("span");strong.textContent=String(pair[1]);label.textContent=pair[0];item.append(strong,label);counters.append(item);});body.append(counters);
}
function renderHistory(){
const list=$("vizHistory");list.innerHTML="";$("vizHistoryCount").textContent=trace.steps.length+" steps";
trace.steps.forEach((step,index)=>{const li=document.createElement("li"),button=document.createElement("button");button.type="button";button.textContent=String(index+1).padStart(2,"0")+" · "+step.eventType.replace(/-/g," ");button.setAttribute("aria-current",String(index===cursor));button.addEventListener("click",()=>{stop();cursor=index;draw();});li.append(button);list.append(li);});
}
function resultDescription(result){
if(result&&Object.prototype.hasOwnProperty.call(result,"found"))return result.found?"Target found at index "+result.index+".":"Target not found (index -1).";
if(result&&Object.prototype.hasOwnProperty.call(result,"removed"))return "Removed "+result.removed+" from index "+result.index+".";
if(result&&Object.prototype.hasOwnProperty.call(result,"value"))return "Value "+result.value+" at index "+result.index+".";
if(result&&Object.prototype.hasOwnProperty.call(result,"visited"))return "Visited "+result.visited+" element(s).";
return "Operation completed.";
}
function renderCompletion(){
const complete=cursor===trace.steps.length-1;$("vizCompletion").hidden=!complete;if(!complete)return;
const wrap=document.createElement("div");wrap.className="viz-result-summary";
[
"Final array: ["+trace.finalState.join(", ")+"]",
resultDescription(trace.result),
"Operations: "+trace.counters.operations+" · Comparisons: "+trace.counters.comparisons+" · Total: "+trace.counters.total,
"Time — best: "+trace.complexity.best+", average: "+trace.complexity.average+", worst: "+trace.complexity.worst+" · Auxiliary space: "+trace.complexity.space
].forEach(text=>{const p=document.createElement("p");p.textContent=text;wrap.append(p);});
$("vizResult").innerHTML="";$("vizResult").append(wrap);
}
function expectedPrediction(nextStep){
if(!nextStep||nextStep.eventType==="complete")return "finish";
if(Array.isArray(nextStep.changes)&&nextStep.changes.length)return "array-change";
if(["compare","loop-condition","condition","compare-direction","bounds"].includes(nextStep.eventType))return "comparison";
return "control-step";
}
function renderPrediction(){
const panel=$("vizPredictionPanel"),prompt=$("vizPredictionPrompt"),choices=$("vizPredictionChoices"),check=$("vizPredictionCheck"),feedback=$("vizPredictionFeedback");
const next=trace&&trace.steps[cursor+1];
const available=Boolean(next);
if(!panel||!prompt||!choices||!check||!feedback)return;
choices.disabled=!available;check.disabled=!available||!predictionChoice;
prompt.textContent=available?"Before moving to step "+(cursor+2)+", predict the next change.":"There is no next step. The current trace is complete.";
if(!available){predictionChoice="";predictionFeedback=null;}
if(predictionFeedback){feedback.hidden=false;feedback.textContent=predictionFeedback;}
else{feedback.hidden=true;feedback.textContent="";}
}
function draw(){
if(!trace)return;const step=trace.steps[cursor],state=window.ArrayExecutionHistory.reconstruct(history,cursor);
if(!inspectorManual)$("vizInspector").open=detailMode==="detailed"||!["start","complete","empty"].includes(step.eventType);
renderArray(state,step);$("vizExplanation").textContent=step.explanation;
$("vizStep").textContent="Step "+(cursor+1)+" of "+trace.steps.length;$("vizEvent").textContent=step.eventType.replace(/-/g," ");
$("vizProgress").setAttribute("aria-valuemax",String(trace.steps.length));$("vizProgress").setAttribute("aria-valuenow",String(cursor+1));
$("vizProgressFill").style.width=((cursor+1)/trace.steps.length*100)+"%";
$("vizPrev").disabled=cursor<=0;$("vizNext").disabled=cursor>=trace.steps.length-1;$("vizPlay").disabled=cursor>=trace.steps.length-1;$("vizReset").disabled=cursor===0;
renderPseudocode(step);renderJava(step);renderInspector(step);renderHistory();renderCompletion();predictionChoice="";predictionFeedback=null;renderPrediction();
document.dispatchEvent(new CustomEvent("grand-line:visualizer-step",{detail:{step:cursor+1,total:trace.steps.length,eventType:step.eventType,explanation:step.explanation,automatic:timer!==null}}));
saveSession(false,false);
}
function delay(){const speed=$("vizSpeed").value;if(speed==="auto")return trace.steps.length>32?420:trace.steps.length>18?620:850;return 850/Number(speed);}
function play(){
if(!trace||cursor>=trace.steps.length-1||timer!==null)return;$("vizPlay").textContent="Pause";saveSession(false,false);
timer=window.setInterval(()=>{if(cursor>=trace.steps.length-1){stop();draw();return;}cursor++;draw();if(cursor>=trace.steps.length-1)stop();},delay());
}
function build(){
stop();$("vizError").textContent="";
try{const next=window.ArrayExecutionEngine.build({values:$("vizValues").value,operation:operation,argument:$("vizArgument").value,value:$("vizValue").value});trace=next;history=window.ArrayExecutionHistory.buildHistory(trace.steps,8);builtInputs=currentInputs();cursor=0;inspectorManual=false;draw();saveSession(true);}
catch(error){$("vizError").textContent=error.message;updateInputs();}
}
root.querySelectorAll("[data-operation]").forEach(button=>button.addEventListener("click",()=>choose(button.dataset.operation)));
root.querySelectorAll("[data-detail]").forEach(button=>button.addEventListener("click",()=>{detailMode=button.dataset.detail;try{window.localStorage.setItem("grandLineDSA.visualizer.detailMode.v1",detailMode);}catch(error){}document.dispatchEvent(new CustomEvent("grand-line:playback-detail-changed",{detail:{detailMode:detailMode}}));inspectorManual=false;root.querySelectorAll("[data-detail]").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));$("vizInspector").open=true;if(trace)draw();saveSession(true);}));
$("vizInspector").querySelector("summary").addEventListener("click",()=>{inspectorManual=true;});
$("vizInspector").addEventListener("toggle",()=>{if(inspectorManual){try{window.localStorage.setItem(INSPECTOR_KEY,$("vizInspector").open?"open":"closed");}catch(error){}saveSession(true);}});
$("vizJavaPanel").addEventListener("toggle",()=>{try{window.localStorage.setItem(JAVA_PANEL_KEY,$("vizJavaPanel").open?"open":"closed");}catch(error){}});
$("vizPredictionChoices").addEventListener("change",event=>{if(event.target.name==="vizPrediction"){predictionChoice=event.target.value;predictionFeedback=null;renderPrediction();}});
$("vizPredictionCheck").addEventListener("click",()=>{
const next=trace&&trace.steps[cursor+1];
if(!next||!predictionChoice)return;
const correct=predictionChoice===expectedPrediction(next);
predictionFeedback=(correct?"Correct. ":"Not quite. ")+next.explanation;
renderPrediction();
});
$("vizCopyJava").addEventListener("click",()=>{const reference=window.ArrayJavaReference.get(operation);if(!navigator.clipboard||!navigator.clipboard.writeText){$("vizJavaLineStatus").textContent="Clipboard access is unavailable in this browser context.";return;}navigator.clipboard.writeText(reference.code).then(()=>{$("vizJavaLineStatus").textContent="Java reference copied.";}).catch(()=>$("vizJavaLineStatus").textContent="Could not copy Java reference. Select the code to copy it manually.");});
$("vizValues").addEventListener("input",()=>{updateInputs();saveSession(true);});$("vizArgument").addEventListener("input",()=>saveSession(true));$("vizValue").addEventListener("input",()=>saveSession(true));$("vizExamplePreset").addEventListener("change",()=>{applyPreset($("vizExamplePreset").value);saveSession(true);});$("vizBuild").addEventListener("click",build);$("vizRestore").addEventListener("click",restore);
$("vizSort").addEventListener("click",()=>{const current=values();if(!current||current.length>window.ArrayExecutionEngine.MAX_ARRAY_SIZE){$("vizError").textContent="Correct the array values before sorting; use at most 20 valid integers.";return;}const sortedValues=current.slice().sort((a,b)=>a-b);$("vizValues").value=sortedValues.join(",");$("vizError").textContent="";updateInputs();saveSession(true);});
$("vizReset").addEventListener("click",()=>{stop();cursor=0;draw();saveSession(true);});
$("vizPrev").addEventListener("click",()=>{stop();cursor=Math.max(0,cursor-1);draw();saveSession(true);});
$("vizNext").addEventListener("click",()=>{stop();cursor=Math.min(trace.steps.length-1,cursor+1);draw();saveSession(true);});
$("vizPlay").addEventListener("click",()=>{if(timer!==null){stop();return;}play();});
$("vizSpeed").addEventListener("change",()=>{try{window.localStorage.setItem(SPEED_KEY,$("vizSpeed").value);}catch(error){}document.dispatchEvent(new CustomEvent("grand-line:playback-speed-changed",{detail:{speed:$("vizSpeed").value}}));if(timer!==null){stop();play();}saveSession(true);});
$("vizReplay").addEventListener("click",()=>{stop();cursor=0;draw();saveSession(true);play();});
$("vizAnother").addEventListener("click",()=>{stop();trace=null;history=null;builtInputs=null;cursor=0;$("vizArray").innerHTML='<p class="viz-empty-state">Build steps to inspect the array.</p>';$("vizArrayLength").textContent="Length: —";$("vizExplanation").textContent="Choose an operation and build steps to begin.";$("vizPseudocode").innerHTML="<li>Build a trace to view synchronized pseudocode.</li>";renderJava(null);$("vizInspectorBody").textContent="Variables and counters appear here.";$("vizHistory").innerHTML="";$("vizHistoryCount").textContent="0 steps";$("vizCompletion").hidden=true;$("vizStep").textContent="Step 0 of 0";$("vizEvent").textContent="Waiting for trace";$("vizProgressFill").style.width="0%";["vizPrev","vizNext","vizPlay","vizReset"].forEach(id=>$(id).disabled=true);$("vizProgress").setAttribute("aria-valuemax","0");$("vizProgress").setAttribute("aria-valuenow","0");saveSession(true);});
function clearExecution(){
stop(false);trace=null;history=null;builtInputs=null;cursor=0;
$("vizArray").innerHTML='<p class="viz-empty-state">Build steps to inspect the array.</p>';$("vizArrayLength").textContent="Length: —";
$("vizExplanation").textContent="Choose an operation and build steps to begin.";$("vizPseudocode").innerHTML="<li>Build a trace to view synchronized pseudocode.</li>";renderJava(null);
$("vizInspectorBody").textContent="Variables and counters appear here.";$("vizHistory").innerHTML="";$("vizHistoryCount").textContent="0 steps";
$("vizCompletion").hidden=true;$("vizStep").textContent="Step 0 of 0";$("vizEvent").textContent="Waiting for trace";
$("vizProgressFill").style.width="0%";["vizPrev","vizNext","vizPlay","vizReset"].forEach(id=>$(id).disabled=true);
$("vizProgress").setAttribute("aria-valuemax","0");$("vizProgress").setAttribute("aria-valuenow","0");
}
function restoreSession(session){
if(!session)return;
stop(false);operation=session.operation;detailMode=session.detailMode||"standard";
root.querySelectorAll("[data-detail]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.detail===detailMode)));
$("vizSpeed").value=["auto","0.5","1","2"].includes(session.speed)?session.speed:"auto";
inspectorManual=true;$("vizInspector").open=session.inspectorOpen!==false;
$("vizExamplePreset").value="default";
$("vizValues").value=session.inputs.values;$("vizArgument").value=session.inputs.argument;$("vizValue").value=session.inputs.value;
$("vizError").textContent="";updateInputs();
builtInputs=session.builtInputs||null;trace=null;history=null;cursor=0;
if(builtInputs){
try{
const savedInputs=currentInputs();
$("vizValues").value=builtInputs.values;$("vizArgument").value=builtInputs.argument;$("vizValue").value=builtInputs.value;
trace=window.ArrayExecutionEngine.build({values:builtInputs.values,operation:operation,argument:builtInputs.argument,value:builtInputs.value});
history=window.ArrayExecutionHistory.buildHistory(trace.steps,8);
const byId=session.stepId?trace.steps.findIndex(step=>step.id===session.stepId):-1;
cursor=byId>=0?byId:Math.max(0,Math.min(session.cursor,trace.steps.length-1));
$("vizValues").value=savedInputs.values;$("vizArgument").value=savedInputs.argument;$("vizValue").value=savedInputs.value;
updateInputs();draw();saveSession(false,false);
}catch(error){trace=null;history=null;builtInputs=null;$("vizError").textContent="The saved execution could not be rebuilt: "+error.message;}
}else clearExecution();
if(window.GrandLineExperiments)window.GrandLineExperiments.renderSessionSwitcher();
}
window.addEventListener("grand-line:restore-experiment",event=>restoreSession(event.detail));
window.addEventListener("grand-line:experiment-closed",clearExecution);
renderJava(null);
if(window.GrandLineExperiments){
const initial=window.GrandLineExperiments.ensureActive({operation:"traverse",inputs:examples.traverse});
restoreSession(initial);
window.GrandLineExperiments.renderSessionSwitcher();
}else updateInputs();
})();
