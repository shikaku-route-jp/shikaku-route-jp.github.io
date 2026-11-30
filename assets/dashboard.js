(() => {
"use strict";
const $ = id => document.getElementById(id);
const SAVED_KEY = "qualification-route:diagnosis-saved:v1";
const SELECTED_KEY = "qualification-route:comparison-selected:v1";
const catalog = window.QualificationStudyCatalog || [];
const todayKey = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const dateLabel = value => { const d=new Date(value); return Number.isNaN(d.getTime())?String(value||""):d.toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric"}); };
const esc = value => String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const readJSON = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const readSaved = () => {const x=readJSON(SAVED_KEY,[]);return Array.isArray(x)?x.filter(v=>v&&Array.isArray(v.candidates)):[]};
const writeSaved = list => {try{localStorage.setItem(SAVED_KEY,JSON.stringify(list.slice(0,20)));return true}catch{return false}};

function encodeShareToken(value){
 const binary=unescape(encodeURIComponent(JSON.stringify(value)));
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let output="";
 for(let i=0;i<binary.length;i+=3){
  const a=binary.charCodeAt(i),hasB=i+1<binary.length,hasC=i+2<binary.length;
  const b=hasB?binary.charCodeAt(i+1):0,c=hasC?binary.charCodeAt(i+2):0;
  output+=alphabet[a>>2]+alphabet[((a&3)<<4)|(b>>4)]+(hasB?alphabet[((b&15)<<2)|(c>>6)]:"=")+(hasC?alphabet[c&63]:"=");
 }
 return output.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeShareToken(token){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let input=String(token||"").replace(/-/g,"+").replace(/_/g,"/");
 while(input.length%4)input+="=";
 let binary="";
 for(let i=0;i<input.length;i+=4){
  const a=alphabet.indexOf(input[i]),b=alphabet.indexOf(input[i+1]),c=input[i+2]==="="?0:alphabet.indexOf(input[i+2]),d=input[i+3]==="="?0:alphabet.indexOf(input[i+3]);
  if(a<0||b<0||c<0||d<0)throw new Error("Invalid share token");
  binary+=String.fromCharCode((a<<2)|(b>>4));
  if(input[i+2]!=="=")binary+=String.fromCharCode(((b&15)<<4)|(c>>2));
  if(input[i+3]!=="=")binary+=String.fromCharCode(((c&3)<<6)|d);
 }
 const encoded=Array.from(binary,ch=>"%"+ch.charCodeAt(0).toString(16).padStart(2,"0")).join("");
 return JSON.parse(decodeURIComponent(encoded));
}
function compactShareData(value){
 return {v:1,t:String(value.summary||"共有された資格診断結果"),c:(value.candidates||[]).slice(0,5).map(c=>[String(c.name||""),Number.isFinite(c.score)?c.score:null,Number.isFinite(c.months)?c.months:null,String(c.desc||"")])};
}

const sharedFromURL = () => {
 try{
  const params=new URLSearchParams(location.search),token=params.get("s");
  if(token){const compact=decodeShareToken(token);if(compact&&compact.v===1&&Array.isArray(compact.c))return {summary:compact.t||"共有された資格診断結果",candidates:compact.c.map(c=>({name:c[0],score:c[1],months:c[2],desc:c[3]||""}))};}
  const raw=params.get("shared");if(!raw)return null;
  let value;try{value=JSON.parse(raw)}catch{value=JSON.parse(decodeURIComponent(raw))}
  return value&&Array.isArray(value.candidates)?value:null;
 }catch{return null}
};
function saveResult(result){const list=readSaved();const entry={id:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),savedAt:new Date().toISOString(),candidates:result.candidates.slice(0,5),summary:result.summary||""};list.unshift(entry);return writeSaved(list)}
function renderShared(){const value=sharedFromURL();if(!value)return; $("sharedResult").hidden=false;$("sharedResultBody").innerHTML="<p>"+esc(value.summary||"共有された資格診断結果")+"</p><ul>"+value.candidates.map(c=>"<li><strong>"+esc(c.name)+"</strong>"+(Number.isFinite(c.score)?" — 適合度 "+esc(c.score)+"点":"")+"</li>").join("")+"</ul>";$("saveSharedResult").onclick=()=>{const ok=saveResult(value);$("sharedResultBody").insertAdjacentHTML("beforeend",'<p class="dash-note">'+(ok?"このブラウザに保存しました。":"保存できませんでした。ブラウザの空き容量を確認してください。")+"</p>");renderSaved();};}
function renderSaved(){const list=readSaved();const root=$("savedResults");if(!list.length){root.innerHTML='<div class="empty-state">まだ保存した診断結果はありません。診断結果画面の「この結果を保存」から残せます。</div>';return;}root.innerHTML=list.map((item,i)=>'<article class="saved-card"><div><h3>'+esc(dateLabel(item.savedAt))+" · "+esc(item.summary||"診断結果")+'</h3><p>'+item.candidates.map(c=>esc(c.name)).join(" ／ ")+'</p></div><div class="saved-actions"><button class="btn" data-share="'+esc(item.id)+'" type="button">URLを共有</button><button class="btn" data-delete="'+esc(item.id)+'" type="button">削除</button></div></article>').join("");root.querySelectorAll("[data-share]").forEach(btn=>btn.onclick=async()=>{const item=list.find(x=>x.id===btn.dataset.share);if(!item)return;const url=new URL(location.href);url.search="";url.hash="";url.searchParams.set("s",encodeShareToken(compactShareData({summary:item.summary,candidates:item.candidates})));try{await navigator.clipboard.writeText(url.toString());btn.textContent="URLをコピーしました"}catch{prompt("共有URLをコピーしてください",url.toString())}});root.querySelectorAll("[data-delete]").forEach(btn=>btn.onclick=()=>{if(!confirm("この診断結果を削除しますか？"))return;writeSaved(list.filter(x=>x.id!==btn.dataset.delete));renderSaved();});}
function collectProgress(){const courses=catalog.map(course=>{const raw=readJSON("qualification-study:v1:"+course.id,{});const records=raw&&raw.records&&typeof raw.records==="object"?raw.records:{};const daily=raw&&raw.daily&&typeof raw.daily==="object"?raw.daily:{};const dailyResults=raw&&raw.dailyResults&&typeof raw.dailyResults==="object"?raw.dailyResults:{};let total=0,correct=0,seen=0;Object.values(records).forEach(r=>{if(!r||!Number.isFinite(r.attempts)||!Number.isFinite(r.correct))return;total+=r.attempts;correct+=r.correct;if(r.attempts>0)seen++;});return {...course,records,daily,dailyResults,total,correct,seen};});return courses;}
function renderProgress(){const courses=collectProgress();const today=todayKey();let todayIds=new Set(),todayCorrect=0,todayTotal=0,total=0,correct=0;courses.forEach(c=>{const ids=c.daily[today]||[];ids.forEach(id=>todayIds.add(c.id+":"+id));const results=c.dailyResults[today]||{};Object.values(results).forEach(value=>{if(typeof value==="boolean"){todayTotal++;if(value)todayCorrect++;}});total+=c.total;correct+=c.correct;});$("todayCount").textContent=todayIds.size;$("todayAccuracy").textContent=todayTotal?Math.round(todayCorrect/todayTotal*100)+"%":"—";$("totalCount").textContent=total;$("totalAccuracy").textContent=total?Math.round(correct/total*100)+"%":"—";
const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const key=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");return{key,label:["日","月","火","水","木","金","土"][d.getDay()],count:courses.reduce((sum,c)=>sum+new Set(c.daily[key]||[]).size,0)};});const max=Math.max(1,...days.map(d=>d.count));$("weekChart").innerHTML=days.map(d=>'<div class="week-day"><b>'+d.count+'</b><div class="bar-area"><div class="bar" style="height:'+Math.round(d.count/max*100)+'%"></div></div><small>'+d.label+'</small></div>').join("");
$("courseProgress").innerHTML=courses.map(c=>'<article class="course-item"><header><span>'+esc(c.qualification)+'</span><span>'+c.seen+" / "+c.count+"問</span></header><progress max="'+c.count+'" value="'+Math.min(c.count,c.seen)+'" aria-label="'+esc(c.qualification)+'の学習進捗"></progress><p>回答 '+c.total+"回 · 正答率 "+(c.total?Math.round(c.correct/c.total*100)+"%":"—")+" · 苦手 "+Object.values(c.records).filter(r=>r&&r.review).length+"問</p></article>").join("");if(!courses.some(c=>c.total>0))$("progressNote").textContent="まだ学習記録がありません。学習コースで1問解くと、ここから記録されます。";}
const guideData=fetch("data/qualification-guides.json").then(r=>r.ok?r.json():{}).catch(()=>({}));
function renderComparison(){const picker=$("qualificationPicker");const selected=readJSON(SELECTED_KEY,[]);let names=Array.isArray(selected)?selected.filter(n=>typeof n==="string").slice(0,4):[];guideData.then(guides=>{const all=Object.keys(guides).sort((a,b)=>a.localeCompare(b,"ja"));picker.innerHTML='<option value="">資格を選択</option>'+all.map(n=>'<option value="'+esc(n)+'">'+esc(n)+'</option>').join("");const paint=()=>{try{localStorage.setItem(SELECTED_KEY,JSON.stringify(names))}catch{};$("selectedQualifications").innerHTML=names.map(n=>'<span class="qual-chip">'+esc(n)+' <button type="button" data-remove="'+esc(n)+'" aria-label="'+esc(n)+'を比較から外す">外す</button></span>').join("");$("selectedQualifications").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{names=names.filter(n=>n!==b.dataset.remove);paint();});const list=names.map(n=>({name:n,...(guides[n]||{})}));if(list.length<2){$("customComparison").innerHTML='<div class="empty-state">比較する資格を2つ以上追加してください。</div>';return;}const detail=(label,value)=>value?'<div class="comparison-detail"><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>':"";const cards=list.map(item=>{const source=typeof item.source_url==="string"&&/^https:\/\//i.test(item.source_url)?'<a href="'+esc(item.source_url)+'" target="_blank" rel="noopener noreferrer">公式情報を確認 ↗</a>':'<span>公式確認先は未登録</span>';return '<article class="comparison-card"><h3>'+esc(item.name)+'</h3><dl>'+detail("向いている場面",item.fit)+detail("受験資格",item.eligibility)+detail("費用の目安",item.fee)+detail("学習の進め方",item.plan)+detail("注意点",item.caution)+'<div class="comparison-detail"><dt>確認先</dt><dd>'+source+(item.source_verified?'<small>確認日：'+esc(item.source_verified)+'</small>':"")+"</dd></div></dl></article>"}).join("");$("customComparison").innerHTML='<p class="comparison-hint">資格ごとに項目をまとめています。スマートフォンでも縦に読み比べられます。</p><div class="comparison-cards">'+cards+"</div>";};$("addQualification").onclick=()=>{const name=picker.value;if(!name){$("compareStatus").textContent="追加する資格を選んでください。";return;}if(names.includes(name)){$("compareStatus").textContent="その資格はすでに比較に入っています。";return;}if(names.length>=4){$("compareStatus").textContent="一度に比べられる資格は4つまでです。";return;}names.push(name);picker.value="";$("compareStatus").textContent="比較対象を追加しました。";paint();};paint();});}
function exportData(){const output={exportedAt:new Date().toISOString(),diagnosis:readSaved(),study:collectProgress().map(c=>({id:c.id,qualification:c.qualification,records:c.records,daily:c.daily}))};const blob=new Blob([JSON.stringify(output,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="qualification-route-records.json";a.click();URL.revokeObjectURL(url);}
$("exportData").addEventListener("click",exportData);$("clearSaved").addEventListener("click",()=>{if(!confirm("保存した診断結果をすべて削除しますか？この操作は取り消せません。"))return;localStorage.removeItem(SAVED_KEY);renderSaved();$("dataStatus").textContent="保存した診断結果を削除しました。学習記録は削除していません。";});
renderShared();renderSaved();renderProgress();renderComparison();
window.QualificationRouteDashboard={saveResult};
})();