
import {initializeApp} from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
getFirestore,doc,collection,onSnapshot,
runTransaction,serverTimestamp,getDocFromServer,
query,orderBy,limit,deleteDoc,getDocsFromServer,writeBatch
} from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
getAuth,GoogleAuthProvider,signInWithPopup,
onAuthStateChanged,signOut
} from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
names,presets,pcDefault,pcDefs,gameDefs,
itemDefs,specs,guides,evaluate
} from "./games.js";

const app=initializeApp({
apiKey:"AIzaSyDM8ttDzsuXNML1T0qTtRBUjFn9vu6vtco",
authDomain:"pc-shopping-memo.firebaseapp.com",
projectId:"pc-shopping-memo",
storageBucket:"pc-shopping-memo.firebasestorage.app",
messagingSenderId:"1083185514325",
appId:"1:1083185514325:web:7c00585da0982d1d3051dc"
});

const db=getFirestore(app);
const auth=getAuth(app);
const ADMIN=location.pathname.endsWith("/admin.html");
const UID="5LgJcZER17YrkHIp3sgbbChy82s2";

const $=id=>document.getElementById(id);
const clone=x=>JSON.parse(JSON.stringify(x));

const id=(n=16)=>Array.from(
crypto.getRandomValues(new Uint8Array(n)),
v=>v.toString(16).padStart(2,"0")
).join("");

const getLocal=k=>{
try{return localStorage.getItem(k)}catch{return null}
};

const setLocal=(k,v)=>{
try{localStorage.setItem(k,v)}catch{}
};

const browser=getLocal("pcmemo_browser")||id(6);
setLocal("pcmemo_browser",browser);

function defaults(){
return {
checks:{},purchased:[],items:[],comments:[],
budgetLimit:"",plannedCost:"",
pc:{...pcDefault},
games:[presets[0]],mainGame:presets[0].id
};
}

function norm(d={}){
return {
...defaults(),...d,
pc:{...pcDefault,...d.pc},
games:Array.isArray(d.games)?d.games:[presets[0]],
items:Array.isArray(d.items)?d.items:[],
comments:Array.isArray(d.comments)?d.comments:[],
checks:d.checks||{},
purchased:Array.isArray(d.purchased)?d.purchased:[]
};
}

let state=defaults(),base=defaults();
let ref,stop,stopH,stopRooms;
let ready=false,processing=false,queue=[];
let logs=[],editItem="",editGame="";
let pcDirty=false,budgetDirty=false,saveError=false;

function el(tag,text,cls){
const e=document.createElement(tag);
if(text!==undefined)e.textContent=text;
if(cls)e.className=cls;
return e;
}

function btn(text,fn,cls){
const b=el("button",text,cls);
b.dataset.edit="";
b.onclick=fn;
return b;
}

function money(n){
return Number(n||0).toLocaleString("ja-JP")+"円";
}

function sum(){
return state.items.reduce((a,b)=>a+(Number(b.price)||0),0);
}

function status(t){
$("status").textContent=t;
}

function controls(){
document.querySelectorAll("[data-edit]").forEach(e=>{
e.disabled=!ready;
});
$("rooms").disabled=processing;
$("logout").disabled=processing;
}

function fields(root,defs,vals={}){
root.replaceChildren();

for(const [key,label,opts,help] of defs){
const l=el("label",label);
const e=el(Array.isArray(opts)?"select":"input");

e.dataset.key=key;

if(Array.isArray(opts)){
for(const v of ["",...opts]){
const o=el("option",v||"不明・未設定");
o.value=v;
e.append(o);
}
}else{
e.type=opts||"text";
e.maxLength=300;
if(e.type==="number"){
e.min=0;
e.step="any";
}
}

e.value=vals?.[key]??"";
l.append(e);
if(help)l.append(el("small",help));
root.append(l);
}
}

function values(root){
return Object.fromEntries(
[...root.querySelectorAll("[data-key]")]
.map(e=>[e.dataset.key,e.value.trim()])
);
}

function result(root,it){
root.replaceChildren();

let games=[...state.games].sort((a,b)=>
Number(b.id===state.mainGame)-Number(a.id===state.mainGame));

if(!games.length){
games=[{name:"一般用途",genre:"その他",load:"不明",fps:""}];
}

for(const g of games){
const b=el("div",undefined,"result");
b.append(
el("b",g.name+(g.id===state.mainGame?" ★ メイン":"")),
el("div",evaluate(it,g,state.pc))
);
root.append(b);
}
}

function draft(){
return {
...values($("itemFields")),
detail:values($("specFields"))
};
}

function preview(){
result($("preview"),draft());
}

function resetItem(it={}){
editItem=it.id||"";
fields($("itemFields"),itemDefs,it);
fields($("specFields"),specs[it.type]||[],it.detail);

$("saveItem").textContent=editItem?"変更を保存":"候補に追加";

$("itemFields").querySelector("[data-key=type]").onchange=()=>{
fields($("specFields"),specs[draft().type]||[]);
preview();
};

preview();
}

function resetGame(g={priority:"FPS優先",load:"不明"}){
editGame=g.id||"";
fields($("gameFields"),gameDefs,g);
}

function changes(a,b){
const out=[];

const add=(category,action,before,after)=>{
if(JSON.stringify(before)!==JSON.stringify(after)){
out.push({
category,action,
before:JSON.stringify(before)??"なし",
after:JSON.stringify(after)??"なし"
});
}
};

for(const n of names){
add("チェックリスト",n,!!a.checks[n],!!b.checks[n]);
add("購入状況",n,a.purchased.includes(n),b.purchased.includes(n));
}

for(const [k,c] of [
["budgetLimit","予算"],["plannedCost","予算"],
["pc","PC設定"],["games","ゲーム設定"],
["mainGame","ゲーム設定"]
])add(c,k,a[k],b[k]);

for(const [k,c] of [
["items","商品比較"],["comments","コメント"]
]){
for(const x of a[k]){
const y=b[k].find(y=>y.id===x.id);
add(c,(y?"編集 ":"削除 ")+(x.name||""),x,y||null);
}
for(const x of b[k]){
if(!a[k].some(y=>y.id===x.id)){
add(c,"追加 "+(x.name||""),null,x);
}
}
}

return out;
}

function rebuild(){
state=clone(base);
for(const j of queue){
try{
const next=clone(state);
j.fn(next);
state=next;
}catch{}
}
}

function mutate(fn){
if(!ready)return Promise.resolve(false);

const next=clone(state);

try{fn(next)}
catch(e){
alert(e.message);
return Promise.resolve(false);
}

state=next;
saveError=false;

return new Promise(resolve=>{
queue.push({fn,resolve});
render();
drain();
});
}

async function drain(){

if(processing||!queue.length)return;

processing=true;
controls();
status("保存中...");

while(queue.length){

const job=queue[0];

try{
const saved=await runTransaction(db,async tx=>{
const snap=await tx.get(ref);
if(!snap.exists())throw Error("メモが見つかりません");

const before=norm(snap.data());
const next=clone(before);
job.fn(next);

const history=changes(before,next);

if(history.length){
tx.set(ref,{
...next,
updatedAt:serverTimestamp()
},{merge:true});

for(const h of history){
tx.set(doc(collection(ref,"history")),{
...h,
actor:ADMIN?"管理者":"利用者 ["+browser+"]",
createdAt:serverTimestamp()
});
}
}

return next;
});

base=norm(saved);
queue.shift();
job.resolve(true);

}catch(e){
queue.shift();
saveError=true;
job.resolve(false);
alert("保存できませんでした："+e.message);
}

rebuild();
render();
}

try{
const snap=await getDocFromServer(ref);
if(snap.exists())base=norm(snap.data());
}catch{
saveError=true;
}

rebuild();
processing=false;
render();

if(queue.length){
drain();
}else{
status(saveError?"保存・同期状況を確認してください":"保存済み");
}
}

function render(){

if(!pcDirty){
fields($("pcFields"),pcDefs,state.pc);
}

$("summary").textContent=
state.pc.cpu+" / "+state.pc.gpu+
" / メモリ"+state.pc.ram+"GB"+
" ｜ 購入済み "+state.purchased.length+"/8"+
" ｜ 候補合計 "+money(sum());

const gl=$("gameList");
gl.replaceChildren();

for(const g of state.games){

const b=el("div",undefined,"item");

b.append(
el("b",g.name+(g.id===state.mainGame?" ★ メイン":"")),
el("div",g.genre+" / "+g.load+" / "+g.priority+
" / 目標 "+(g.fps||"未設定")+" FPS","hint"),
btn("メインにする",()=>mutate(s=>s.mainGame=g.id)),
btn("編集",()=>{
resetGame(g);
$("gameFields").closest("details").open=true;
$("gameFields").scrollIntoView();
}),
btn("削除",()=>{
if(confirm("ゲームを削除しますか？")){
mutate(s=>{
s.games=s.games.filter(x=>x.id!==g.id);
if(s.mainGame===g.id)s.mainGame=s.games[0]?.id||"";
});
}
},"danger")
);

gl.append(b);
}

const p=$("preset"),prev=p.value;
p.replaceChildren();

for(const g of presets.filter(g=>
!state.games.some(x=>x.id===g.id))){
const o=el("option",g.name);
o.value=g.id;
p.append(o);
}

if([...p.options].some(o=>o.value===prev))p.value=prev;

renderItems();

for(const e of document.querySelectorAll("[data-check]")){
e.checked=!!state.checks[e.dataset.check];
}

for(const b of document.querySelectorAll("[data-device]")){
const done=state.purchased.includes(b.dataset.device);
b.textContent=done?"購入済み ✓":"購入済みにする";
b.classList.toggle("done",done);
}

const n=names.filter(x=>state.checks[x]).length;
$("progress").value=n;
$("progressText").textContent=n+" / 8 完了";

if(!budgetDirty){
$("budgetLimit").value=state.budgetLimit;
$("plannedCost").value=state.plannedCost;
}

budget();
renderNotes();

$("dynamicGuide").textContent=state.games.map(g=>
g.name+"：目標 "+(g.fps||"未設定")+" FPS / "+g.priority
).join("\n");

preview();
controls();
}

function renderItems(){

const list=$("items");
list.replaceChildren();

for(const it of state.items){

const b=el("div",undefined,"item");

b.append(
el("b",it.name),
el("div",money(it.price),"price"),
el("div",it.type||"種類未設定"),
el("div",it.spec||""),
el("div",it.memo||"")
);

try{
const u=new URL(it.url);
if(["https:","http:"].includes(u.protocol)){
const a=el("a","商品ページを開く");
a.href=u.href;
a.target="_blank";
a.rel="noopener noreferrer";
b.append(a);
}
}catch{}

const r=el("div");
result(r,it);

b.append(
r,
btn("編集",()=>{
resetItem(it);
$("compare").scrollIntoView();
}),
btn("削除",()=>{
if(confirm("候補を削除しますか？")){
mutate(s=>s.items=s.items.filter(x=>x.id!==it.id));
}
},"danger")
);

list.append(b);
}

const table=el("table");

const rows=[
["商品",x=>x.name],
["価格",x=>money(x.price)],
["種類",x=>x.type||"未設定"],
["スペック",x=>[
x.spec,
...Object.entries(x.detail||{})
.filter(([k,v])=>v)
.map(([k,v])=>
((specs[x.type]||[]).find(d=>d[0]===k)?.[1]||k)+": "+v)
].filter(Boolean).join(" / ")]
];

for(const g of state.games){
rows.push([g.name,x=>evaluate(x,g,state.pc).split("\n")[0]]);
}

for(const [label,fn] of rows){
const tr=el("tr");
tr.append(el("th",label));
for(const it of state.items)tr.append(el("td",fn(it)));
table.append(tr);
}

$("comparison").replaceChildren(table);
}

function renderNotes(){

const root=$("noteList");
root.replaceChildren();

for(const c of [...state.comments].reverse()){

const b=el("div",undefined,"item");

b.append(
el("small",new Date(c.time).toLocaleString("ja-JP")),
el("p",c.text),
btn("編集",()=>{
const t=prompt("メモを編集",c.text);
if(t?.trim()){
mutate(s=>{
const x=s.comments.find(x=>x.id===c.id);
if(x)x.text=t.trim().slice(0,500);
});
}
}),
btn("削除",()=>{
if(confirm("メモを削除しますか？")){
mutate(s=>s.comments=s.comments.filter(x=>x.id!==c.id));
}
},"danger")
);

root.append(b);
}
}

function budget(){
const a=$("budgetLimit").value;
const b=$("plannedCost").value;

$("budgetResult").textContent=a!==""&&b!==""?
(+a>=+b?"残り ":"予算オーバー ")+money(Math.abs(a-b)):
"差額：—";
}

function connect(r){

if(stop)stop();
if(stopH)stopH();

ready=false;
pcDirty=budgetDirty=false;
ref=doc(db,"rooms",r);

$("main").hidden=false;
status("読み込み中...");
controls();

stop=onSnapshot(ref,{includeMetadataChanges:true},snap=>{

if(!snap.exists()){
if(!snap.metadata.fromCache){
ready=false;
controls();
status("メモが見つかりません");
}
return;
}

if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;

ready=true;

if(!processing&&!queue.length){
base=norm(snap.data());
rebuild();
render();
status(saveError?"保存状況を確認してください":"保存済み");
}

},e=>{
ready=false;
controls();
status(e.message);
});

if(ADMIN){
$("history").hidden=false;
$("historyLink").hidden=false;

stopH=onSnapshot(
query(collection(ref,"history"),orderBy("createdAt","desc"),limit(200)),
s=>{
logs=s.docs.map(d=>({...d.data(),id:d.id}));
renderHistory();
},
e=>status(e.message)
);
}
}

function renderHistory(){

const root=$("historyList");
root.replaceChildren();

const q=$("historySearch").value.toLowerCase();
const cat=$("historyCategory").value;
const date=$("historyDate").value;

for(const h of logs){

const d=h.createdAt?.toDate?.();

const day=d?
d.getFullYear()+"-"+
String(d.getMonth()+1).padStart(2,"0")+"-"+
String(d.getDate()).padStart(2,"0"):"";

if(cat&&h.category!==cat)continue;
if(date&&date!==day)continue;
if(q&&!JSON.stringify(h).toLowerCase().includes(q))continue;

const b=el("div",undefined,"item");

b.append(
el("small",(d?.toLocaleString("ja-JP")||"")+" / "+h.category+" / "+h.actor),
el("div",h.action),
el("div","変更前："+String(h.before)),
el("div","変更後："+String(h.after)),
btn("履歴を削除",async()=>{
if(!ADMIN||auth.currentUser?.uid!==UID)return;
if(confirm("履歴を完全に削除しますか？")){
try{
await deleteDoc(doc(ref,"history",h.id));
}catch(e){alert(e.message)}
}
},"danger")
);

root.append(b);
}

controls();
}

$("pcFields").oninput=()=>pcDirty=true;

$("savePC").onclick=async()=>{
const p=values($("pcFields"));
if(await mutate(s=>s.pc=p)){
pcDirty=false;
render();
}
};

$("addPreset").onclick=()=>{
const g=presets.find(x=>x.id===$("preset").value);
if(!g)return;

mutate(s=>{
if(s.games.length>=30)throw Error("最大30件です");
if(!s.games.some(x=>x.id===g.id))s.games.push(g);
if(!s.mainGame)s.mainGame=g.id;
});
};

$("saveGame").onclick=async()=>{

const g=values($("gameFields"));

if(!g.name)return alert("ゲーム名を入力してください");

g.id=editGame||id();

if(await mutate(s=>{
const i=s.games.findIndex(x=>x.id===g.id);

if(i>=0){
s.games[i]=g;
}else{
if(s.games.length>=30)throw Error("最大30件です");
s.games.push(g);
}

if(!s.mainGame)s.mainGame=g.id;

}))resetGame();
};

$("cancelGame").onclick=()=>resetGame();

$("itemFields").oninput=preview;
$("specFields").oninput=preview;
$("cancelItem").onclick=()=>resetItem();

$("saveItem").onclick=async()=>{

const b=$("saveItem");
if(b.dataset.pending)return;

const it=draft();

if(!it.name)return alert("商品名を入力してください");

if(it.price!==""&&
(!Number.isFinite(+it.price)||+it.price<0||+it.price>10000000)){
return alert("価格を確認してください");
}

if(it.url){
try{
if(!["https:","http:"].includes(new URL(it.url).protocol)){
throw Error();
}
}catch{
return alert("httpまたはhttpsのURLを入力してください");
}
}

it.id=editItem||id();
it.price=Number(it.price)||0;

b.dataset.pending="1";

const ok=await mutate(s=>{
const i=s.items.findIndex(x=>x.id===it.id);

if(i>=0){
s.items[i]={...s.items[i],...it};
}else{
if(s.items.length>=4)throw Error("候補は4件までです");
s.items.push(it);
}
});

delete b.dataset.pending;
if(ok)resetItem();
};

for(const n of names){

const l=el("label",undefined,"check");
const e=el("input");

e.type="checkbox";
e.dataset.check=n;
e.dataset.edit="";

e.onchange=()=>{
const v=e.checked;
mutate(s=>s.checks[n]=v);
};

l.append(e,el("span",n));
$("checks").append(l);
}

for(const [name,target,...terms] of guides){

const card=el("article",undefined,"device-card");

const b=btn("購入済みにする",()=>{
const v=!state.purchased.includes(name);

mutate(s=>{
s.purchased=s.purchased.filter(x=>x!==name);
if(v)s.purchased.push(name);
});
});

b.dataset.device=name;

const details=el("details");
details.append(el("summary","用語・選び方の説明"));

for(const t of terms)details.append(el("p",t));

card.append(
el("h3",name),
b,
el("div",target,"result"),
details
);

$("deviceCards").append(card);
}

$("resetChecks").onclick=()=>{
if(confirm("全チェックを解除しますか？")){
mutate(s=>s.checks={});
}
};

for(const k of ["budgetLimit","plannedCost"]){
$(k).oninput=()=>{
budgetDirty=true;
budget();
};
}

$("useTotal").onclick=()=>{
$("plannedCost").value=sum();
budgetDirty=true;
budget();
};

$("saveBudget").onclick=async()=>{

const a=$("budgetLimit").value;
const b=$("plannedCost").value;

if([a,b].some(x=>x!==""&&
(!Number.isFinite(+x)||+x<0||+x>10000000))){
return alert("金額を確認してください");
}

if(await mutate(s=>{
s.budgetLimit=a;
s.plannedCost=b;
})){
budgetDirty=false;
render();
}
};

$("clearBudget").onclick=async()=>{
if(confirm("予算を消去しますか？")&&
await mutate(s=>{
s.budgetLimit="";
s.plannedCost="";
})){
budgetDirty=false;
render();
}
};

$("addNote").onclick=async()=>{

const t=$("noteInput").value.trim();
const b=$("addNote");

if(!t||b.dataset.pending)return;

b.dataset.pending="1";

const c={
id:id(),
name:"メモ",
text:t.slice(0,500),
time:Date.now()
};

if(await mutate(s=>{
s.comments=[...s.comments,c].slice(-100);
})){
if($("noteInput").value.trim()===t){
$("noteInput").value="";
}
}

delete b.dataset.pending;
};

$("search").oninput=()=>{
const q=$("search").value.toLowerCase();
for(const c of document.querySelectorAll(".device-card")){
c.hidden=!c.textContent.toLowerCase().includes(q);
}
};

for(const c of [
"","チェックリスト","購入状況",
"商品比較","予算","コメント","PC設定","ゲーム設定"
]){
const o=el("option",c||"全カテゴリ");
o.value=c;
$("historyCategory").append(o);
}

for(const k of ["historySearch","historyCategory","historyDate"]){
$(k).oninput=renderHistory;
}

$("deleteAll").onclick=async()=>{

if(!ADMIN||auth.currentUser?.uid!==UID||processing)return;

if(prompt("全履歴を削除するには「削除」と入力")!=="削除")return;

const target=ref;

try{
const s=await getDocsFromServer(collection(target,"history"));

for(let i=0;i<s.docs.length;i+=400){
const b=writeBatch(db);
s.docs.slice(i,i+400).forEach(d=>b.delete(d.ref));
await b.commit();
}

alert("取得時点の履歴を削除しました");

}catch(e){
alert("削除が中断されました："+e.message);
}
};

resetItem();
resetGame();
render();

if(ADMIN){

document.querySelector("h1").textContent="管理者ページ";
$("loginArea").hidden=false;

$("login").onclick=()=>{
signInWithPopup(auth,new GoogleAuthProvider())
.catch(e=>status(e.message));
};

$("logout").onclick=()=>{
if(!processing)signOut(auth);
};

onAuthStateChanged(auth,u=>{

if(stopRooms)stopRooms();
if(stop)stop();
if(stopH)stopH();

ready=false;

$("main").hidden=true;
$("adminTools").hidden=true;
$("loginArea").hidden=false;

if(u?.uid!==UID){
status(u?"管理者権限がありません":"ログインしてください");
if(u)signOut(auth);
return;
}

$("loginArea").hidden=true;
$("adminTools").hidden=false;

stopRooms=onSnapshot(collection(db,"rooms"),s=>{

const r=$("rooms");
const prev=r.value||getLocal("pcmemo_room");

r.replaceChildren();

for(const d of s.docs.filter(d=>/^[a-f0-9]{64}$/.test(d.id))){
const o=el("option","買い物メモ "+d.id.slice(0,8));
o.value=d.id;
r.append(o);
}

if([...r.options].some(o=>o.value===prev))r.value=prev;

if(r.value&&!processing&&(ref?.id!==r.value||!ready)){
connect(r.value);
}

},e=>status(e.message));

});

$("rooms").onchange=()=>{
if(!processing)connect($("rooms").value);
};

}else{

const r=new URLSearchParams(location.search).get("room")
||getLocal("pcmemo_room");

function openRoom(r){

const u=new URL(location.href);
u.search="";
u.searchParams.set("room",r);

history.replaceState(null,"",u);
setLocal("pcmemo_room",r);
connect(r);
}

if(/^[a-f0-9]{64}$/.test(r||"")){
openRoom(r);
}else{

$("create").hidden=false;
status("買い物メモを作成してください");

$("create").onclick=async()=>{

const r=id(32);
$("create").disabled=true;

try{
await runTransaction(db,async tx=>{
const d=doc(db,"rooms",r);
if((await tx.get(d)).exists())throw Error("ID重複");

tx.set(d,{
...defaults(),
updatedAt:serverTimestamp()
});
});

$("create").hidden=true;
openRoom(r);

}catch(e){
status(e.message);
$("create").disabled=false;
}
};
}
}

window.addEventListener("beforeunload",e=>{
if(processing||queue.length){
e.preventDefault();
e.returnValue="";
}
});
