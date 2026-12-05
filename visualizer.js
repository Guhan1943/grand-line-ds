(function(){
"use strict";
const root = document.getElementById("dsaVisualizer");
if (!root) return;
root.innerHTML = `
  <div class="panel-heading"><div><h2>Array Visualizer</h2><p>Change the input, choose an operation, and inspect the array one step at a time.</p></div><span class="eyebrow">Interactive lab · 01</span></div>
  <div class="visualizer-toolbar">
    <div class="visualizer-field"><label for="vizValues">Array values (comma-separated)</label><input id="vizValues" value="12, 7, 19, 4, 15" maxlength="160"></div>
    <div class="visualizer-field"><label for="vizOperation">Operation</label><select id="vizOperation"><option value="traverse">Traverse</option><option value="access">Access by index</option><option value="update">Update value</option><option value="search">Linear search</option><option value="insert">Insert at index</option><option value="delete">Delete at index</option></select></div>
    <div class="visualizer-field"><label for="vizArgument" id="vizArgumentLabel">Target / index</label><input id="vizArgument" type="number" value="2"></div>
    <div class="visualizer-field" id="vizValueField" hidden><label for="vizValue">New value</label><input id="vizValue" type="number" value="99"></div>
    <button type="button" class="subtle-button" id="vizBuild">Build steps</button>
  </div>
  <div class="visualizer-error" id="vizError" role="alert"></div>
  <div class="visualizer-array" id="vizArray" aria-live="polite"></div>
  <div class="visualizer-actions">
    <button type="button" id="vizReset">Reset</button><button type="button" id="vizPrev">← Previous</button><button type="button" id="vizNext">Next →</button><button type="button" id="vizPlay">Play</button>
  </div>
  <div class="visualizer-explanation" id="vizExplanation" aria-live="polite">Build steps to begin the visualization.</div>
  <div class="visualizer-meta"><span id="vizStep">Step 0 of 0</span><span id="vizComplexity">Time: — · Auxiliary space: —</span></div>
`;
const $ = id => root.querySelector("#" + id);
let steps = [], cursor = 0, playTimer = null;
const complexity = {
 traverse:["O(n)","O(1)"], access:["O(1)","O(1)"], update:["O(1)","O(1)"],
 search:["O(n)","O(1)"], insert:["O(n)","O(n)"], delete:["O(n)","O(n)"]
};
const labels = {traverse:"Index",access:"Index",update:"Index",search:"Value",insert:"Index",delete:"Index"};
$("vizOperation").addEventListener("change",()=>{const op=$("vizOperation").value;$("vizArgumentLabel").textContent=labels[op];$("vizValueField").hidden=op!=="update"&&op!=="insert";});
function stop(){if(playTimer!==null){clearInterval(playTimer);playTimer=null;} $("vizPlay").textContent="Play";}
function draw(){
 const step=steps[cursor];
 $("vizArray").innerHTML="";
 if(step){
  step.array.forEach((value,index)=>{
   const cell=document.createElement("div");cell.className="visualizer-cell"+(step.active===index?" active":"");
   const val=document.createElement("div");val.className="visualizer-cell-value";val.textContent=value;
   const idx=document.createElement("div");idx.className="visualizer-cell-index";idx.textContent="index "+index;
   cell.append(val,idx);$("vizArray").append(cell);
  });
  $("vizExplanation").textContent=step.message;
  $("vizStep").textContent="Step "+(cursor+1)+" of "+steps.length;
 }else{$("vizExplanation").textContent="Build steps to begin the visualization.";$("vizStep").textContent="Step 0 of 0";}
 $("vizPrev").disabled=cursor<=0;$("vizNext").disabled=!steps.length||cursor>=steps.length-1;
 $("vizReset").disabled=!steps.length;
}
function add(array,active,message){steps.push({array:array.slice(),active,message});}
function build(){
 stop();$("vizError").textContent="";
 let values=$("vizValues").value.split(",").map(x=>x.trim()).filter(Boolean);
 if(!values.length||values.length>20||values.some(x=>!/^[-+]?\d+$/.test(x))){$("vizError").textContent="Enter between 1 and 20 integer values, separated by commas.";return;}
 let array=values.map(Number), op=$("vizOperation").value, arg=Number($("vizArgument").value);
 if(!Number.isInteger(arg)){ $("vizError").textContent="Enter a whole-number argument.";return;}
 steps=[];cursor=0;add(array,-1,"Starting array. Each box represents one element; the label below it is its index.");
 if(op==="traverse"){array.forEach((v,i)=>add(array,i,"Visit index "+i+" and read value "+v+"."));}
 if(op==="access"||op==="update"||op==="insert"||op==="delete"){
  const max=op==="insert"?array.length:array.length-1;
  if(arg<0||arg>max){$("vizError").textContent="Index must be between 0 and "+max+" for this operation.";steps=[];draw();return;}
  if(op==="access")add(array,arg,"Access index "+arg+". Array access reads this position directly.");
  if(op==="update"){add(array,arg,"Locate index "+arg+". Replace "+array[arg]+" with the supplied new value.");const replacement=Number($("vizValue").value);if(!Number.isInteger(replacement)){$("vizError").textContent="Enter a valid integer in New value.";steps=[];draw();return;}array[arg]=replacement;add(array,arg,"Updated index "+arg+". The array now stores "+replacement+" at this position.");}
  if(op==="insert"){const value=Number($("vizValue").value);if(!Number.isInteger(value)){$("vizError").textContent="Enter a valid integer in New value.";steps=[];draw();return;}for(let i=array.length-1;i>=arg;i--)add(array,i,"Shift value "+array[i]+" one position right to make room.");array.splice(arg,0,value);add(array,arg,"Insert "+value+" at index "+arg+". Elements at and after this index move right.");}
  if(op==="delete"){add(array,arg,"Select index "+arg+" (value "+array[arg]+") for deletion.");array.splice(arg,1);add(array,Math.min(arg,array.length-1),"Delete the selected value. Remaining elements shift left.");}
 }
 if(op==="search"){let found=false;array.forEach((v,i)=>{if(!found){add(array,i,"Compare "+v+" with target "+arg+".");if(v===arg){found=true;add(array,i,"Target found at index "+i+".");}}});if(!found)add(array,-1,"Target "+arg+" was not found after checking every element.");}
 $("vizComplexity").textContent="Time: "+complexity[op][0]+" · Auxiliary space: "+complexity[op][1];
 draw();
}
$("vizBuild").addEventListener("click",build);
$("vizReset").addEventListener("click",()=>{stop();cursor=0;draw();});
$("vizPrev").addEventListener("click",()=>{stop();cursor=Math.max(0,cursor-1);draw();});
$("vizNext").addEventListener("click",()=>{stop();cursor=Math.min(steps.length-1,cursor+1);draw();});
$("vizPlay").addEventListener("click",()=>{if(playTimer!==null){stop();return;}if(!steps.length||cursor>=steps.length-1)return;$("vizPlay").textContent="Pause";playTimer=setInterval(()=>{if(cursor>=steps.length-1){stop();return;}cursor++;draw();},850);});
draw();
})();