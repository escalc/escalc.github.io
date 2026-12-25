"use strict";
(() => {
 const version=document.querySelector('meta[name="escalc-version"]').content;
 const stateKey="escalc-update-state-v1",attemptKey="escalc-update-attempt-v1";
 let pending=null,checking=false,reloading=false,lastActivity=0,lastCheck=0,timer=null,registration=null,statusTimer=null;
 const status=document.getElementById("update-status");
 const msg=(ja,en)=>typeof locale==="function"&&locale()==="ja"?ja:en;
 function setStatus(s){clearTimeout(statusTimer);status.textContent=s;status.hidden=!s;if(s)statusTimer=setTimeout(()=>{status.hidden=true},5000)}
 function newer(a,b){const x=a.split(".").map(Number),y=b.split(".").map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]}return false}
 function saveState(target){
   try{const s={target,at:Date.now(),calc:{input:calc.input,caret:calc.caret,display:calc.display,memory:calc.memory,after:calc.after,error:calc.error,history:calc.history,undo:calc.undo},mode,group,radixValue,unitSource,unitValue,asciiCode,bikeId,bikeInputs,leanInputs,apparelCategory,shoeSystem,shoeInput,clothingStyle,clothingRegion,clothingIndex,waistUnit,waistInput,gloveInput,curBase,curQuote,curAmount};sessionStorage.setItem(stateKey,JSON.stringify(s));return true}catch{return false}
 }
 function restore(){
   try{const raw=sessionStorage.getItem(stateKey);if(!raw)return;const s=JSON.parse(raw);sessionStorage.removeItem(stateKey);if(!s||Date.now()-s.at>3600000||!s.calc||typeof s.calc.input!=="string")return;
   Object.assign(calc,s.calc);group=s.group;radixValue=s.radixValue;unitSource=s.unitSource;unitValue=s.unitValue;asciiCode=s.asciiCode;
   bikeId=s.bikeId;bikeInputs=s.bikeInputs;leanInputs=s.leanInputs;apparelCategory=s.apparelCategory;shoeSystem=s.shoeSystem;shoeInput=s.shoeInput;clothingStyle=s.clothingStyle;clothingRegion=s.clothingRegion;clothingIndex=s.clothingIndex;waistUnit=s.waistUnit;waistInput=s.waistInput;gloveInput=s.gloveInput;curBase=s.curBase;curQuote=s.curQuote;curAmount=s.curAmount;
   if(["calculator","units","bike","apparel","animals"].includes(s.mode))selectMode(s.mode);
   else render();
   if(s.target===version||newer(version,s.target))setStatus(msg("更新しました： "+version,"Updated: "+version));
   }catch{ /* Malformed or older state never blocks the app. */ }
 }
 function tryReload(){
   if(!pending||reloading||document.visibilityState==="hidden")return;
   const idle=Date.now()-lastActivity;if(idle<4000){clearTimeout(timer);timer=setTimeout(tryReload,4100-idle);return}
   let prior=null;try{prior=JSON.parse(sessionStorage.getItem(attemptKey)||"null")}catch{}
   if(prior?.target===pending&&prior.count>=3&&Date.now()-prior.at<300000){setStatus(msg("更新待ち：配信完了後に再確認します","Update pending: waiting for deployment"));return}
   if(prior?.target===pending&&Date.now()-prior.at<30000){clearTimeout(timer);timer=setTimeout(tryReload,31000-(Date.now()-prior.at));return}
   if(!saveState(pending)){setStatus(msg("更新あり。入力を保持できないため次回起動時に更新します","Update available. Reopen to update without losing input."));return}
   reloading=true;try{sessionStorage.setItem(attemptKey,JSON.stringify({target:pending,count:prior?.target===pending&&Date.now()-prior.at<300000?prior.count+1:1,at:Date.now()}))}catch{reloading=false;return}
   setStatus(msg("自動更新中…","Updating…"));const u=new URL(location.href);u.searchParams.set("__escalc_update",pending+"-"+Date.now());location.replace(u.href)
 }
 async function check(force=false){
   if(checking||reloading||document.visibilityState==="hidden"||!navigator.onLine)return;
   if(!force&&Date.now()-lastCheck<30000)return;
   checking=true;lastCheck=Date.now();
   try{
     if(registration)registration.update().catch(()=>{});
     const url=new URL("./version.json",location.href);url.searchParams.set("_",String(Date.now()));
     const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw Error("version");const latest=(await r.json()).version;
     if(typeof latest!=="string"||!/^\d+\.\d+\.\d+$/.test(latest))throw Error("invalid version");
     if(newer(latest,version)){pending=latest;setStatus(msg("新しいバージョン "+latest+" を検出しました","Version "+latest+" available"));tryReload()}
     else{pending=null;try{sessionStorage.removeItem(attemptKey)}catch{}}
   }catch{ /* Offline or temporarily unavailable: keep working. */ }finally{checking=false}
 }
 restore();const clean=new URL(location.href);if(clean.searchParams.has("__escalc_update")){clean.searchParams.delete("__escalc_update");history.replaceState(null,"",clean.href)}
 for(const e of ["pointerdown","keydown","input","touchstart"])document.addEventListener(e,()=>{lastActivity=Date.now();if(pending){clearTimeout(timer);timer=setTimeout(tryReload,4100)}},{passive:true,capture:true});
 if("serviceWorker" in navigator){
   navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>{registration=reg;reg.addEventListener("updatefound",()=>{const w=reg.installing;if(w)w.addEventListener("statechange",()=>{if(w.state==="activated")check(true)})});reg.update().catch(()=>{});check(true)}).catch(()=>check(true));
   navigator.serviceWorker.addEventListener("controllerchange",()=>check(true));
 }
 window.addEventListener("pageshow",()=>check(true));window.addEventListener("online",()=>check(true));document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")check(true)});
 setInterval(()=>check(),60000);check(true);
})();
