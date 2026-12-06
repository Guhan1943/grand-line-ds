(function () {
"use strict";
const root=document.getElementById("dsaVisualizer");
if(!root)return;
const stylesheet=document.createElement("link");
stylesheet.rel="stylesheet";
stylesheet.href="./array-visualizer.css";
document.head.append(stylesheet);
const files=["java-reference.js","execution-engine.js","execution-history.js","array-visualizer.js"];
let index=0;
function loadNext(){
if(index>=files.length)return;
const script=document.createElement("script");
script.src="./"+files[index++];
script.async=false;
script.onload=loadNext;
script.onerror=function(){
root.textContent="The Array visualizer could not load its execution modules. Refresh the page and try again.";
};
document.body.append(script);
}
loadNext();
})();