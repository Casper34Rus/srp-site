(function () {
"use strict";
if(window.__futsferaGoalsInstalled)return;
window.__futsferaGoalsInstalled=true;
var goals={vk:"futsfera_vk_click",instructions:"futsfera_instructions_click",support:"futsfera_support_click",download:"futsfera_download_click"};
document.addEventListener("click",function(event){
 var link=event.target&&event.target.closest&&event.target.closest("a[href][data-futsfera-goal]");
 if(!link||link.getAttribute("aria-disabled")==="true")return;
 var name=link.getAttribute("data-futsfera-goal");
 if(!Object.prototype.hasOwnProperty.call(goals,name))return;
 try{if(window.__srpMetrikaStarted===true&&typeof window.ym==="function"&&window.localStorage.getItem("srp_analytics_consent_v1")==="accepted")window.ym(114132098,"reachGoal",goals[name]);}catch(error){}
});
})();