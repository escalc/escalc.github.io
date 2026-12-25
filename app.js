"use strict";
const $=id=>document.getElementById(id), calc=new Calc();
const langs=[["ja-JP","日本語"],["en-US","English"],["de-DE","Deutsch"],["fr-FR","Français"],["es-PE","Español"],["pt-BR","Português"],["ko-KR","한국어"],["zh-TW","中文（繁體）"]];
const terms={
 ja:["たす","ひく","かける","わる","わ","パーセント","てん","クリア","マイナス","ひとつ消去","の べきじょう","ルート","かっこ ひらく","かっこ とじる","エラー","メモリーに記憶","メモリー呼び出し","メモリー消去"],
 en:["plus","minus","times","divided by","equals","percent","point","clear","negative","delete","to the power of","square root","open parenthesis","close parenthesis","error","memory stored","memory recalled","memory cleared"],
 de:["plus","minus","mal","geteilt durch","ist gleich","Prozent","Komma","löschen","minus","löschen","hoch","Quadratwurzel","Klammer auf","Klammer zu","Fehler","Speicher gesetzt","Speicher abrufen","Speicher löschen"],
 fr:["plus","moins","fois","divisé par","égale","pour cent","virgule","effacer","moins","effacer","puissance","racine carrée","parenthèse ouvrante","parenthèse fermante","erreur","mémorisé","rappel mémoire","effacer la mémoire"],
 es:["más","menos","por","dividido entre","igual a","por ciento","coma","borrar","menos","borrar","elevado a","raíz cuadrada","abre paréntesis","cierra paréntesis","error","memoria guardada","recuperar memoria","borrar memoria"],
 it:["più","meno","per","diviso","uguale","per cento","virgola","cancella","meno","cancella","elevato a","radice quadrata","parentesi aperta","parentesi chiusa","errore","memorizzato","richiama memoria","cancella memoria"],
 pt:["mais","menos","vezes","dividido por","igual a","por cento","vírgula","limpar","menos","apagar","elevado a","raiz quadrada","abre parêntese","fecha parêntese","erro","memorizado","recuperar memória","limpar memória"],
 hi:["जोड़","घटाना","गुणा","भाग","बराबर","प्रतिशत","दशमलव","साफ","ऋण","मिटाएँ","की घात","वर्गमूल","कोष्ठक खोलें","कोष्ठक बंद करें","त्रुटि","मेमोरी में सहेजा","मेमोरी वापस","मेमोरी साफ"],
 ko:["더하기","빼기","곱하기","나누기","은","퍼센트","점","지우기","마이너스","삭제","의 거듭제곱","제곱근","괄호 열기","괄호 닫기","오류","메모리 저장","메모리 불러오기","메모리 지우기"],
 zh:["加","減","乘","除以","等於","百分比","點","清除","負","刪除","的次方","平方根","左括號","右括號","錯誤","記憶儲存","讀取記憶","清除記憶"]
};
const texts={ja:["電卓","単位","履歴（タップ：読む／長押し：編集）","読み上げ","音声が利用できません","入力した値を基準に全単位を更新","進数","ASCII","電卓へ戻す"],en:["Calculator","Units","History (tap: speak / hold: edit)","Speech","Voice unavailable","Edit any value to update all units","Bases","ASCII","Send to calculator"],de:["Rechner","Einheiten","Verlauf (tippen: vorlesen / halten: bearbeiten)","Sprache","Sprachausgabe nicht verfügbar","Alle Einheiten werden aktualisiert","Zahlensysteme","ASCII","Zum Rechner"],fr:["Calculatrice","Unités","Historique (appui long : modifier)","Voix","Voix indisponible","Modifier une valeur pour convertir","Bases","ASCII","Vers la calculatrice"],es:["Calculadora","Unidades","Historial (mantener: editar)","Voz","Voz no disponible","Editar cualquier valor","Bases","ASCII","A la calculadora"],it:["Calcolatrice","Unità","Cronologia (tieni premuto: modifica)","Voce","Voce non disponibile","Modifica un valore","Basi","ASCII","Alla calcolatrice"],pt:["Calculadora","Unidades","Histórico (segurar: editar)","Voz","Voz indisponível","Edite qualquer valor","Bases","ASCII","Para a calculadora"],hi:["कैलकुलेटर","इकाई","इतिहास (देर तक दबाएँ: संपादित करें)","आवाज़","आवाज़ उपलब्ध नहीं","किसी भी मान को बदलें","संख्या आधार","ASCII","कैलकुलेटर में"],ko:["계산기","단위","기록 (길게 눌러 편집)","음성","음성 사용 불가","값을 입력하면 모든 단위 갱신","진법","ASCII","계산기로"],zh:["計算機","單位","歷史（點按朗讀／長按編輯）","語音","語音無法使用","輸入任意數值以更新所有單位","進位","ASCII","送至計算機"]};
const english={length:"Length",volume:"Volume",torque:"Torque",spring:"Spring rate",power:"Power",kinematic:"Kinematic viscosity",dynamic:"Dynamic viscosity",speed:"Speed",area:"Area",angle:"Angle",pressure:"Pressure",concentration:"Gas concentration",force:"Force",flow:"Volumetric flow",temperature:"Temperature",mass:"Mass"};
const notes={length:"Japanese shaku and sun use the kanejaku standard.",volume:"US and UK liquid units are distinct.",pressure:"Same pressure reference only; does not convert gauge to absolute pressure. Water-column units are conventional.",concentration:"Gas volume / mole fractions, not mass concentration.",force:"kgf and lbf are force, not mass.",flow:"Same gas temperature and pressure; no conversion to standard flow.",temperature:"Temperature scale conversion.",mass:"Mass, not force."};
function supportedLanguage(value){const base=String(value||"").toLowerCase().split(/[-_]/)[0];return langs.find(([id])=>id.split("-")[0]===base)?.[0]||null}
function initialLanguage(saved,browserLanguages){return supportedLanguage(saved)||browserLanguages.map(supportedLanguage).find(Boolean)||"en-US"}
let lang=initialLanguage(localStorage.getItem("escalc-lang"),[...(navigator.languages||[]),navigator.language]);
if(!langs.some(x=>x[0]===lang))lang="en-US";
let muted=localStorage.getItem("escalc-muted")==="1",retro=localStorage.getItem("escalc-retro")!=="0",mode="calculator",group="length",radixValue="0",unitSource=0,unitValue="1",asciiCode=65;
const locale=()=>lang.split("-")[0], t=()=>texts[locale()]||texts.en, words=()=>terms[locale()]||terms.en;
const keyNames=["+","−","×","÷","=","%","." ,"C","±","DEL","^","√","(",")","error","store","recall","MC"];
function cue(k){const i=keyNames.indexOf(k);return i<0?k:words()[i]}
const regionalVoiceTags={
 es:["es-PE","es-BO","es-EC","es-CO","es-CL","es-AR","es-419","es-MX","es-PY","es-UY","es-VE","es-ES","es-US"],
 pt:["pt-BR","pt-PT"],en:["en-US","en-GB","en-AU","en-CA","en-IE"],fr:["fr-FR","fr-CA","fr-BE","fr-CH"],de:["de-DE","de-AT","de-CH"],ja:["ja-JP"],ko:["ko-KR"],zh:["zh-TW","zh-CN","zh-HK"]
};
function normalizeVoiceTag(tag){return String(tag||"").replaceAll("_","-").toLowerCase()}
function voiceId(voice){return JSON.stringify([normalizeVoiceTag(voice.lang),voice.voiceURI||"",voice.name||""])}
let voicePrefs={};
try{const saved=JSON.parse(localStorage.getItem("escalc-voice-prefs-v1")||"{}");if(saved&&typeof saved==="object"&&!Array.isArray(saved))voicePrefs=saved}catch{}
function chosenVoiceId(){return typeof voicePrefs[locale()]==="string"?voicePrefs[locale()]:"auto"}
function matchingVoices(all){const base=locale();return [...new Map(all.filter(v=>normalizeVoiceTag(v.lang).split("-")[0]===base).map(v=>[voiceId(v),v])).values()]}
function autoVoice(all,preferred,language,priority){
 const normalized=tag=>normalizeVoiceTag(tag);
 const same=all.filter(v=>normalized(v.lang).split("-")[0]===language);
 const exact=[...preferred.filter(p=>normalized(p).split("-")[0]===language),...priority];
 for(const tag of exact){const matched=same.filter(v=>normalized(v.lang)===normalized(tag));if(matched.length)return matched.find(v=>v.default)||matched[0]}
 return same.find(v=>v.default)||same[0]||null;
}
function getActualVoice(all){
 const choices=matchingVoices(all),selected=chosenVoiceId();
 if(selected!=="auto")return choices.find(v=>voiceId(v)===selected)||null;
 return autoVoice(choices,[...(navigator.languages||[]),navigator.language],locale(),regionalVoiceTags[locale()]||[lang]);
}
function canonicalVoiceTag(tag){
 const value=String(tag||"").replaceAll("_","-");
 try{return Intl.getCanonicalLocales(value)[0]||value}catch{return value}
}
function voiceRegionName(tag){
 const normalized=canonicalVoiceTag(tag);
 try{const reg=new Intl.Locale(normalized).region;return reg?new Intl.DisplayNames([lang],{type:"region"}).of(reg):normalized}catch{return normalized}
}
function voiceLabel(v,list){
 const tag=normalizeVoiceTag(v.lang),group=list.filter(x=>normalizeVoiceTag(x.lang)===tag).sort((x,y)=>voiceId(x).localeCompare(voiceId(y),"en"));
 const index=group.findIndex(x=>voiceId(x)===voiceId(v));
 // OS-provided voice names can be in the device language, not the display language.
 return voiceRegionName(v.lang)+" ("+canonicalVoiceTag(v.lang)+")"+(group.length>1?" · "+(index+1):"");
}
function refreshVoiceSettings(){
 const select=$("voice-choice"),all=window.speechSynthesis?.getVoices()||[],list=matchingVoices(all),pref=chosenVoiceId();
 select.replaceChildren();
 const add=(value,label,disabled=false)=>{const o=document.createElement("option");o.value=value;o.textContent=label;o.disabled=disabled;select.append(o)};
 add("auto",tr("自動","Automatic"));
 const priorities=regionalVoiceTags[locale()]||[lang];
 const tags=[...new Set([...priorities,...list.map(v=>v.lang)].map(normalizeVoiceTag))];
 // Keep available voices at the top so the user does not scroll past unusable countries.
 for(const tag of tags){
  const voices=list.filter(v=>normalizeVoiceTag(v.lang)===tag);
  for(const v of voices)add(voiceId(v),voiceLabel(v,list));
 }
 for(const tag of tags)if(!list.some(v=>normalizeVoiceTag(v.lang)===tag)){
  add("unavailable:"+tag,voiceRegionName(tag)+" ("+canonicalVoiceTag(tag)+") — "+tr("利用不可","Unavailable"),true);
 }
 if(pref!=="auto"&&!list.some(v=>voiceId(v)===pref)){let tag="";try{tag=JSON.parse(pref)[0]||""}catch{}add(pref,(tag?voiceRegionName(tag)+" ("+canonicalVoiceTag(tag)+") — ":"")+tr("選択した音声は利用できません","Selected voice unavailable"),true)}
 select.value=pref;
 const actual=getActualVoice(all);
 $("voice-current").textContent=actual?tr("実際の音声","Actual voice")+": "+voiceLabel(actual,list):pref!=="auto"?tr("選択した音声は利用できません","Selected voice unavailable"):tr("対応する音声がありません","No matching voice available");
 $("voice-test").disabled=!actual;
 $("voice-title").textContent=tr("音声","Voice");
 $("voice-settings").textContent=tr("音声","Voice");
 $("voice-region-label").textContent=tr("音声地域","Voice region");
 $("voice-test").textContent=tr("試聴","Test voice");
 $("voice-hint").textContent=tr("このブラウザが報告する音声だけを選択できます。","Only voices reported by this browser can be selected.");
 $("voice-close").setAttribute("aria-label",tr("閉じる","Close"));
}
function openVoiceSettings(){refreshVoiceSettings();const dlg=$("voice-dialog");if(!dlg.open)dlg.showModal()}
function speech(text,preview=false){
 if((muted&&!preview)||!text)return;
 if(!("speechSynthesis" in window)){ $("voice-status").textContent=t()[4];return}
 const synth=window.speechSynthesis,voices=synth.getVoices(),v=getActualVoice(voices);
 if(!v&&(voices.length||chosenVoiceId()!=="auto")){$("voice-status").textContent=t()[4];return}
 const u=new SpeechSynthesisUtterance(text);
 u.lang=v?canonicalVoiceTag(v.lang):lang;if(v)u.voice=v;u.rate=1;
 u.onerror=e=>{if(!["interrupted","canceled"].includes(e.error))$("voice-status").textContent=t()[4]};
 synth.cancel();synth.speak(u);$("voice-status").textContent=""
}
function numeral(s){if(s==="Error")return cue("error");if(s.includes("E")){return s.replace("E"," "+cue("×")+" 10 "+cue("^")+" ")}const bits=s.split(".");return (bits[0]||"0")+(bits.length>1?" "+cue(".")+" "+bits[1].split("").join(" "):"")}
function fmt(s){if(s==="Error")return cue("error");return s.replaceAll(".",new Intl.NumberFormat(lang).formatToParts(1.2).find(p=>p.type==="decimal")?.value||".")}
function readHistory(item){const tokens=item.expression.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?|[+−×÷^√()\-]/g)||[];speech(tokens.map(x=>x==="-"?cue("±"):keyNames.includes(x)?cue(x):numeral(x)).join(" ")+" "+cue("=")+" "+numeral(item.result))}
for(const [id,label] of langs){const o=document.createElement("option");o.value=id;o.lang=id;o.translate=false;o.textContent=label;$("lang").append(o)}$("lang").value=lang;
function selectDisplayLanguage(id){
 if(!langs.some(([tag])=>tag===id))return;
 lang=id;$("lang").value=id;localStorage.setItem("escalc-lang",lang);
 const dialog=$("language-dialog");if(dialog.open)dialog.close();
 localize();openVoiceSettings();speech(langs.find(([tag])=>tag===id)?.[1]||"");
}
function updateLanguageMenu(){
 $("language-current").textContent=langs.find(([id])=>id===lang)?.[1]||"English";
 $("language-menu").setAttribute("aria-label",tr("言語","Language")+": "+$("language-current").textContent);
 $("language-title").textContent=tr("言語","Language");
 $("language-close").setAttribute("aria-label",tr("閉じる","Close"));
}
function openLanguageMenu(){
 updateLanguageMenu();
 const list=$("language-options"),dlg=$("language-dialog");list.replaceChildren();
 let active;
 for(const [tag,label] of langs){
  const b=document.createElement("button");b.type="button";b.className="language-option"+(tag===lang?" active":"");b.lang=tag;b.translate=false;
  b.setAttribute("aria-pressed",String(tag===lang));
  const name=document.createElement("span");name.textContent=label;b.append(name);
  if(tag===lang){const mark=document.createElement("span");mark.textContent="✓";mark.setAttribute("aria-hidden","true");b.append(mark);active=b}
  b.onclick=()=>selectDisplayLanguage(tag);list.append(b);
 }
 $("language-menu").setAttribute("aria-expanded","true");if(!dlg.open)dlg.showModal();active?.focus();
}
$("lang").onchange=()=>selectDisplayLanguage($("lang").value);
$("language-menu").onclick=openLanguageMenu;
$("language-dialog").addEventListener("close",()=>$("language-menu").setAttribute("aria-expanded","false"));
$("voice-settings").onclick=openVoiceSettings;
$("voice-choice").onchange=()=>{const choice=$("voice-choice").value;if(choice!=="auto"&&!matchingVoices(window.speechSynthesis?.getVoices()||[]).some(v=>voiceId(v)===choice))return;voicePrefs[locale()]=choice;try{localStorage.setItem("escalc-voice-prefs-v1",JSON.stringify(voicePrefs))}catch{}refreshVoiceSettings();const actual=getActualVoice(window.speechSynthesis?.getVoices()||[]);if(actual)speech(voiceRegionName(actual.lang))};
$("voice-test").onclick=()=>speech(numeral("1234.56"),true);
window.speechSynthesis?.addEventListener?.("voiceschanged",refreshVoiceSettings);
$("mute").onclick=()=>{muted=!muted;localStorage.setItem("escalc-muted",muted?"1":"0");if(muted&&window.speechSynthesis)speechSynthesis.cancel();localize()};
$("style").onclick=()=>{retro=!retro;localStorage.setItem("escalc-retro",retro?"1":"0");render();speech({ja:"かたつむり",fr:"escargot",de:"Schnecke",es:"caracol",it:"lumaca",pt:"caracol",ko:"달팽이",zh:"蝸牛",hi:"घोंघा"}[locale()]||"snail")};

let historySignature="", selectedHistory=null, expressionDrag=null, suppressExpressionClick=false;
function moveCaret(index){
 const next=Math.max(0,Math.min(calc.input.length,index));
 if(next===calc.caret)return;
 calc.caret=next;displayExpression();renderTools();
}

const desktopPointer=window.matchMedia("(hover: hover) and (pointer: fine)");
let desktopScale=1;
function desktopFitFor(width,height,compact=false){
 const inset=compact?0:14;
 const scale=Math.max(.1,Math.min(1,(width-inset)/390,(height-inset)/780));
 return {scale,width:390,height:780};
}
let compactResizeTimer=0,compactLastHeight=-1;
function isCompactMode(){return location.hash==="#compact"}
function isCompactWindow(){return isCompactMode()&&!!window.opener&&!window.opener.closed&&!window.matchMedia("(display-mode: standalone)").matches}
function compactWidthForHeight(height){return Math.round(Math.max(1,Math.min(780,height))/2)}
function syncCompactWindow(){
 // A browser-created tab or installed PWA is not under our window-size control.
 if(!isCompactWindow()||!document.body.classList.contains("desktop-layout"))return;
 const height=window.innerHeight;
 if(height===compactLastHeight)return;
 compactLastHeight=height;
 clearTimeout(compactResizeTimer);
 compactResizeTimer=setTimeout(()=>{
  if(!isCompactWindow()||document.fullscreenElement)return;
  if(window.outerWidth>=screen.availWidth-2&&window.outerHeight>=screen.availHeight-2)return;
  const target=compactWidthForHeight(window.innerHeight);
  if(Math.abs(window.innerWidth-target)<=1)return;
  // Attempt only once for each height; the browser may clamp the minimum width.
  const chrome=Math.max(0,window.outerWidth-window.innerWidth);
  try{window.resizeTo(target+chrome,window.outerHeight)}catch{}
 },180);
}
function getWindowState(){
 return {calc:{...calc.snapshot(),history:calc.history,undo:calc.undo},lang,muted,retro,mode,group,radixValue,unitSource,unitValue,asciiCode,voicePrefs};
}
function applyWindowState(state){
 if(!state||!state.calc)return false;
 const s=JSON.parse(JSON.stringify(state));
 Object.assign(calc,s.calc);
 if(langs.some(([id])=>id===s.lang)){lang=s.lang;$("lang").value=lang;}
 muted=!!s.muted;retro=!!s.retro;if(s.voicePrefs&&typeof s.voicePrefs==="object")voicePrefs=s.voicePrefs;
 group=s.group;radixValue=s.radixValue;unitSource=s.unitSource;unitValue=s.unitValue;asciiCode=s.asciiCode;
 selectedHistory=null;historySignature="";
 selectMode(["calculator","units","bike","apparel","animals"].includes(s.mode)?s.mode:"calculator");
 localize();return true;
}
window.escalcWindowState={get:getWindowState,apply:applyWindowState};
function returnToNormal(){
 try{
  const parent=window.opener;
  if(parent&&!parent.closed&&parent.location.origin===location.origin&&parent.escalcWindowState?.apply(getWindowState())){
   parent.focus();window.close();return;
  }
 }catch{}
 // The browser may open a standalone app instead of a script-owned popup.
 // Keep the active calculation intact when the original window cannot be restored.
 const url=new URL(location.href);url.hash="";
 history.replaceState(history.state,"",url.href);
 fitDesktop();render();
}
function openCompact(){
 // Preserve the existing calculator's aspect ratio and its displayed size.
 const fit=desktopFitFor(window.innerWidth,window.innerHeight,isCompactWindow());
 const width=Math.round(fit.width*fit.scale);
 const height=Math.round(fit.height*fit.scale);
 const url=new URL(location.href);url.hash="compact";
 const popup=window.open(url.href,"escalc-compact","popup=yes,width="+width+",height="+height+",resizable=yes,scrollbars=yes");
 $("compact-status").textContent=popup?"":(tr("小窓がブロックされました。ブラウザのポップアップ設定を確認してください。","Popup blocked. Check browser settings."));
 if(popup){if($("about").open)$("about").close();popup.focus()}
 else if(!$("about").open)window.alert($("compact-status").textContent);
}
function updateCompactButton(){
 const pc=document.body.classList.contains("desktop-layout");
 const button=$("quick"),compact=isCompactMode();button.hidden=!pc;
 button.textContent=compact?tr("通常窓","Normal"):tr("小窓","Compact");
 button.title=compact?tr("元の通常ウィンドウへ戻す","Return to normal window"):tr("電卓サイズの小窓で開く","Open calculator-sized window");
 button.setAttribute("aria-label",button.title);
}
function fitDesktop(){
 const mobile=navigator.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 const pc=!mobile&&(desktopPointer.matches||/Windows NT|Macintosh|X11|CrOS|Linux x86/i.test(navigator.userAgent));
 document.body.classList.toggle("desktop-layout",pc);
 document.body.classList.toggle("desktop-transform",pc&&!(window.CSS?.supports?.("zoom","1")));
 const compact=pc&&isCompactMode();

 const fit=pc?desktopFitFor(window.innerWidth,window.innerHeight,compact):{scale:1,width:390,height:780};
 desktopScale=fit.scale;
 document.body.classList.toggle("desktop-compact",compact);
 document.body.style.setProperty("--desktop-scale",String(desktopScale));
 document.body.style.setProperty("--desktop-width",fit.width+"px");
 document.body.style.setProperty("--desktop-height",fit.height+"px");
 $("compact-controls").hidden=!pc||compact;
 updateCompactButton();
}
function displayExpression(){
 const expr=$("expression"),line=document.createElement("span");
 line.className="expression-line";
 let caret;
 for(let i=0;i<=calc.input.length;i++){
  if(i===calc.caret){caret=document.createElement("span");caret.className="caret";caret.setAttribute("aria-hidden","true");line.append(caret)}
  if(i<calc.input.length){const n=document.createElement("span");n.className="character";n.dataset.index=String(i);n.textContent=fmt(calc.input[i]);line.append(n)}
 }
 expr.replaceChildren(line);
 if(caret&&expr.clientWidth){
  const viewport=expr.getBoundingClientRect(),c=caret.getBoundingClientRect();
  const scale=desktopScale||1,margin=4*scale;
  if(c.left<viewport.left+margin)expr.scrollLeft-=(viewport.left+margin-c.left)/scale;
  else if(c.right>viewport.right-margin)expr.scrollLeft+=(c.right-viewport.right+margin)/scale;
 }
}
const expr=$("expression");
expr.addEventListener("pointerdown",e=>{
 if(!e.isPrimary||e.button!==0)return;
 suppressExpressionClick=false;expressionDrag={id:e.pointerId,x:e.clientX,y:e.clientY,carry:0,dragged:false,vertical:false};
});
expr.addEventListener("pointermove",e=>{
 const d=expressionDrag;if(!d||d.id!==e.pointerId||d.vertical)return;
 const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(!d.dragged){if(Math.abs(dy)>10*desktopScale&&Math.abs(dy)>Math.abs(dx)){d.vertical=true;suppressExpressionClick=true;return}if(Math.abs(dx)<7*desktopScale)return;d.dragged=true;suppressExpressionClick=true;try{expr.setPointerCapture(e.pointerId)}catch{}}
 d.carry+=dx;d.x=e.clientX;
 const step=12*desktopScale,steps=Math.trunc(d.carry/step);if(steps){d.carry-=steps*step;moveCaret(calc.caret+steps)}
});
function endExpressionDrag(e){if(expressionDrag?.id===e.pointerId)expressionDrag=null}
expr.addEventListener("pointerup",endExpressionDrag);expr.addEventListener("pointercancel",endExpressionDrag);
expr.addEventListener("click",e=>{
 if(suppressExpressionClick){suppressExpressionClick=false;return}
 const n=e.target.closest?.(".character");if(n){const r=n.getBoundingClientRect();moveCaret(Number(n.dataset.index)+(e.clientX>r.left+r.width/2?1:0))}
 else if(e.target===expr||e.target.classList.contains("expression-line"))moveCaret(calc.input.length);
});
function updateHistorySelection(){
 for(const b of $("history").querySelectorAll(".history-item")){
  if(calc.history[Number(b.dataset.index)]===selectedHistory)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current");
 }
}
function recallHistory(item){
 selectedHistory=item;calc.recall(item);calc.update();render();
}
function bindHistory(b,item){
 let press=null,suppress=false;
 function cancel(){if(press){clearTimeout(press.timer);press=null;suppress=true}}
 b.addEventListener("pointerdown",e=>{
  if(!e.isPrimary||e.button!==0)return;
  cancel();suppress=false;press={id:e.pointerId,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{press=null;suppress=true;recallHistory(item)},500)};
 });
 b.addEventListener("pointermove",e=>{if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10*desktopScale)cancel()});
 b.addEventListener("pointercancel",cancel);b.addEventListener("pointerleave",cancel);
 b.addEventListener("pointerup",e=>{if(press?.id===e.pointerId){clearTimeout(press.timer);press=null}});
 b.addEventListener("contextmenu",e=>e.preventDefault());
 b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){suppress=false;e.stopPropagation();if(e.shiftKey){e.preventDefault();recallHistory(item)}}});
 b.addEventListener("click",e=>{if(suppress){suppress=false;return}readHistory(item)});
}
function renderHistory(){
 const h=$("history"),sig=JSON.stringify([lang,calc.history]);
 if(sig===historySignature){updateHistorySelection();return}
 const oldTop=h.scrollTop,atBottom=h.scrollHeight-h.clientHeight-oldTop<12;
 const oldLast=h.lastElementChild?.dataset.signature;
 historySignature=sig;h.replaceChildren();
 calc.history.forEach((item,i)=>{
  const row=document.createElement("div");row.className="history-row";row.dataset.signature=JSON.stringify(item);
  const b=document.createElement("button");b.type="button";b.className="history-item";b.dataset.index=String(i);
  const a=document.createElement("span");a.className="history-formula";a.textContent=fmt(item.expression);
  const r=document.createElement("span");r.className="history-result";r.textContent="= "+fmt(item.result);
  b.append(a,r);bindHistory(b,item);row.append(b);h.append(row);
 });
 if(atBottom||!oldLast||oldLast!==h.lastElementChild?.dataset.signature)h.scrollTop=h.scrollHeight;else h.scrollTop=oldTop;
 updateHistorySelection();
}
function renderTools(){
 $("undo").disabled=!calc.undo.length;$("left").disabled=calc.caret===0;$("right").disabled=calc.caret===calc.input.length;
}
function render(){
 displayExpression();const v=$("value");v.textContent=fmt(calc.display);v.classList.toggle("retro",retro);
 v.style.fontSize=Math.min(64,Math.floor((v.clientHeight||64)*.9),Math.max(25,Math.floor((v.clientWidth||320)/Math.max(calc.display.length,5)*1.47)))+"px";
 if(!retroValue(v,fmt(calc.display)))v.setAttribute("aria-label",fmt(calc.display));
 const memory=$("memory");memory.hidden=calc.memory===null;$("calculator").style.setProperty("--memory-space",calc.memory===null?"0px":"20px");memory.textContent=calc.memory===null?"":"M  "+fmt(calc.memory);
 renderTools();renderHistory();
}
function press(k){
 const c=calc.key(k);
 if(c==="result"||k==="C")selectedHistory=null;
 render();
 // Match Android: interrupt the previous utterance and read the full current
 // number on each digit. The final key therefore speaks the completed number.
 if(c==="result")speech(cue("=")+" "+numeral(calc.display));
 else if(c==="error")speech(cue("error"));
 else if(/^\d$/.test(k))speech(numeral(calc.display));
 else if(c==="recall")speech(cue(c)+" "+numeral(calc.display));
 else if(c)speech(cue(c))
}
const keys=["M","MC","(",")","C","√","DEL","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="];for(const key of keys){const b=document.createElement("button");b.type="button";b.dataset.key=key;b.textContent=key;b.className="key "+(key==="="?"equals":/[+−×÷]/.test(key)?"operator":"M MC ( ) C √ DEL ±".split(" ").includes(key)?"utility":"number");b.onclick=()=>press(key);$("keys").append(b)}
for(const [id,k] of [["undo","UNDO"],["power","^"],["left","◀"],["right","▶"]])$(id).onclick=()=>press(k);
$("value").onclick=()=>speech(numeral(calc.display));window.addEventListener("resize",()=>{fitDesktop();render();syncCompactWindow()});desktopPointer.addEventListener?.("change",()=>{fitDesktop();render()});
document.addEventListener("keydown",e=>{if(mode!=="calculator"||["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if($("about").open||$("voice-dialog").open||$("language-dialog").open)return;if(["language-menu","voice-settings","about-button","mute"].includes(document.activeElement?.id)&&["Enter"," "].includes(e.key))return;const r={Enter:"=",Backspace:"DEL",Delete:"C",Escape:"C","*":"×","/":"÷","-":"−","ArrowLeft":"◀","ArrowRight":"▶",",":".",p:"%",z:"UNDO"}[e.key]||e.key;if(keys.includes(r)||["^","%","UNDO","◀","▶"].includes(r)){e.preventDefault();press(r)}});
function selectMode(m){mode=m;document.body.classList.toggle("calculator-mode",m==="calculator");for(const [id,tab] of [["calculator","calc-tab"],["units","units-tab"],["bike","bike-tab"],["apparel","apparel-tab"],["animals","animals-tab"]]){$(id).hidden=m!==id;$(tab).classList.toggle("active",m===id);$(tab).setAttribute("aria-selected",String(m===id))}updateCompactButton();if(m==="units")renderUnits();else if(m==="bike")renderBike();else if(m==="apparel")renderApparel();else if(m==="animals")renderAnimals();else render()}
$("calc-tab").onclick=()=>{selectMode("calculator");speech($("calc-tab").textContent)};$("units-tab").onclick=()=>{selectMode("units");speech($("units-tab").textContent)};$("bike-tab").onclick=()=>{selectMode("bike");speech($("bike-tab").textContent)};$("apparel-tab").onclick=()=>{selectMode("apparel");speech($("apparel-tab").textContent)};$("animals-tab").onclick=()=>{selectMode("animals");speech($("animals-tab").textContent)};$("quick").onclick=()=>isCompactMode()?returnToNormal():openCompact();
function labelGroup(g){return locale()==="ja"?g.title:groupText(g.id,english[g.id]||g.title)}
function field(label,value,fn,voice=true){
 const row=document.createElement("label");row.className="unit-row";
 const input=document.createElement("input");input.type="text";input.inputMode="decimal";input.value=value;input.autocomplete="off";
 input.addEventListener("input",()=>fn(input));
 const readUnit=()=>unitWords[locale()]?.[label]||unitWords.en?.[label]||label;
 const valueRead=()=>voice?speakFieldValue(input.value):speakFieldValue(input.value,label==="BIN"||label==="HEX");
 bindInputSpeech(input,()=>voice?(input.value?spokenQuantity(input.value,label):readUnit()):[label,valueRead()].filter(Boolean).join(". "),valueRead);
 const title=document.createElement("span");title.textContent=label;row.append(title,input);$("fields").append(row);return input
}
function fillPhysical(g){const refs=[];const refresh=(source,input)=>{unitSource=source;unitValue=input.value;try{const raw=input.value.trim().replace(",",".");if(!raw||!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?$/.test(raw)||raw.length>80)throw Error();const from=g.units[source];const base=Dec.from(raw).add(Dec.from(from[2]),16).mul(Dec.from(from[1]),16);g.units.forEach((unit,i)=>{if(i!==source)refs[i].value=base.div(Dec.from(unit[1]),16).sub(Dec.from(unit[2]),16).round(10).format(15)})}catch{refs.forEach((r,i)=>{if(i!==source)r.value=""})}};g.units.forEach((u,i)=>refs.push(field(u[0],i===unitSource?unitValue:"",input=>refresh(i,input))));refresh(unitSource,refs[unitSource]);$("unit-note").textContent=tr(g.note,notes[g.id]||"")}
function parseRadix(raw,base){let s=raw.replace(/[\s_]/g,"").toUpperCase(),neg=s.startsWith("-");if(neg||s.startsWith("+"))s=s.slice(1);if(base===2&&s.startsWith("0B")||base===16&&s.startsWith("0X"))s=s.slice(2);const pattern={2:/^[01]+$/,10:/^\d+$/,16:/^[0-9A-F]+$/}[base];if(s.length>520||!pattern.test(s))throw Error();const v=BigInt((base===2?"0b":base===16?"0x":"")+s);if(v>(1n<<256n)-1n)throw Error();return neg?-v:v}
function fillRadix(){let refs=[];const bases=[2,10,16],labels=["BIN","DEC","HEX"];const refresh=(i,x)=>{try{const v=parseRadix(x.value,bases[i]);radixValue=v.toString();refs.forEach((r,j)=>{if(j!==i)r.value=v.toString(bases[j]).toUpperCase()})}catch{radixValue="";refs.forEach((r,j)=>{if(j!==i)r.value=""})}};refs=bases.map((b,i)=>field(labels[i],radixValue?BigInt(radixValue).toString(b).toUpperCase():"",x=>refresh(i,x),false));const b=document.createElement("button");b.className="send";b.textContent=t()[8];b.onclick=()=>{if(/^-?\d{1,11}$/.test(radixValue)){calc.push();calc.reset();calc.input=radixValue;calc.caret=radixValue.length;calc.display=radixValue;selectMode("calculator");speech(numeral(calc.display))}else $("unit-note").textContent=tr("電卓に戻せるのは11桁以内の整数です。","Calculator accepts up to 11 digits.")};$("fields").append(b);$("unit-note").textContent=tr("符号付き整数・256ビット。2の補数表現ではありません。","Signed integer, 256-bit magnitude; not two’s complement.")}
const asciiNames=["NUL","SOH","STX","ETX","EOT","ENQ","ACK","BEL","BS","HT","LF","VT","FF","CR","SO","SI","DLE","DC1","DC2","DC3","DC4","NAK","SYN","ETB","CAN","EM","SUB","ESC","FS","GS","RS","US"];
function asciiChar(n){return n<32?asciiNames[n]:n===32?"SPACE":n===127?"DEL":String.fromCharCode(n)}
function fillAscii(){const refs=[];function values(){return [asciiChar(asciiCode),asciiCode.toString(2).padStart(8,"0"),String(asciiCode),asciiCode.toString(16).toUpperCase().padStart(2,"0")]}function refresh(i,x){try{let n;if(i===0){const a=x.value;n=a.length===1?a.charCodeAt(0):a.toUpperCase()==="SPACE"?32:a.toUpperCase()==="DEL"?127:asciiNames.indexOf(a.toUpperCase())}else n=Number(parseRadix(x.value,[0,2,10,16][i]));if(!Number.isInteger(n)||n<0||n>127)throw Error();asciiCode=n;const v=values();refs.forEach((r,j)=>{if(j!==i)r.value=v[j]})}catch{refs.forEach((r,j)=>{if(j!==i)r.value=""})}}["ASCII","BIN","DEC","HEX"].forEach((l,i)=>refs.push(field(l,values()[i],x=>refresh(i,x),false)));$("unit-note").textContent="ASCII 0–127"}
function renderUnits(){const gsel=$("group");gsel.replaceChildren();for(const [id,title] of [...groups.map(g=>[g.id,labelGroup(g)]),["radix",t()[6]],["ascii",t()[7]],["currency",groupText("currency",tr("通貨","Currency"))]]){const option=document.createElement("option");option.value=id;option.textContent=title;gsel.append(option)}gsel.value=group;$("fields").replaceChildren();if(group==="radix")fillRadix();else if(group==="ascii")fillAscii();else if(group==="currency")fillCurrency();else fillPhysical(groups.find(g=>g.id===group)||groups[0])}
const announceUnitGroup=bindTapSpeech($("group"),()=>$("group").selectedOptions[0]?.textContent||"");$("group").onchange=()=>{announceUnitGroup();group=$("group").value;unitSource=0;unitValue="1";renderUnits()};
for(const id of ["unit-hint","unit-note"]){const n=$(id);n.onclick=()=>speech(n.textContent)}
function localize(){document.documentElement.lang=lang;updateLanguageMenu();updateCompactButton();refreshVoiceSettings();$("calc-tab").textContent=t()[0];$("units-tab").textContent=t()[1];const tabs=tabTranslations[locale()]||tabTranslations.en;["bike-tab","apparel-tab","animals-tab"].forEach((id,i)=>$(id).textContent=tabs[i]);$("history-label").textContent=t()[2];expr.setAttribute("aria-label",tr("数式：左右スワイプでカーソル移動","Expression: swipe left or right to move cursor"));$("mute").textContent=muted?"🔇":"🔊";$("mute").title=muted?(tr("読み上げをオン","Enable speech")):(tr("読み上げをオフ","Mute speech"));$("mute").setAttribute("aria-label",$("mute").title);$("mute").setAttribute("aria-pressed",String(!muted));$("about-button").setAttribute("aria-label",tr("EsCalcについて","About EsCalc"));$("about-close").setAttribute("aria-label",tr("閉じる","Close"));$("compact-open").textContent=tr("電卓サイズの小窓で開く","Open calculator-sized window");$("unit-hint").textContent=t()[5];document.querySelector('[data-key="."]').textContent=fmt(".");if(mode==="units")renderUnits();else if(mode==="bike")renderBike();else if(mode==="apparel")renderApparel();else if(mode==="animals")renderAnimals();render()}
$("about-button").onclick=()=>{$("compact-status").textContent="";$("about").showModal()};$("compact-open").onclick=openCompact;
fitDesktop();syncCompactWindow();
localize();
if(isCompactMode()){
 try{if(window.opener&&!window.opener.closed&&window.opener.location.origin===location.origin)applyWindowState(window.opener.escalcWindowState?.get())}catch{}
}
