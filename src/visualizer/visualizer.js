(function () {
"use strict";
const root=document.getElementById("dsaVisualizer");
if(!root)return;
root.setAttribute("aria-busy","true");
const stylesheet=document.createElement("link");
stylesheet.rel="stylesheet";
stylesheet.href="./src/visualizer/array-visualizer.css";
document.head.append(stylesheet);
const files=["java-reference.js","execution-engine.js","execution-history.js","array-visualizer.js"];
let index=0;
function loadNext(){
if(index>=files.length){root.setAttribute("aria-busy","false");return;}
const script=document.createElement("script");
script.src="./src/visualizer/"+files[index++];
script.async=false;
script.onload=loadNext;
script.onerror=function(){
root.textContent="The Array visualizer could not load its execution modules. Refresh the page and try again.";
root.setAttribute("aria-busy","false");
};
document.body.append(script);
}
loadNext();
})();