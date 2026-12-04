
export const names=[
"モニター","マウス","キーボード",
"ヘッドセット","マウスパッド",
"スピーカー","モニターアーム","USBハブ"
];

export const genres=[
"サバイバル","対戦FPS・TPS",
"オープンワールド","アクション",
"RPG","MMORPG","ホラー","レース",
"シミュレーション","音楽ゲーム","VR","その他"
];

export const presets=[
["ARK: Survival Ascended",0,"重い",120],
["ARK: Survival Evolved",0,"普通",144],
["Minecraft",0,"不明",144],
["Apex Legends",1,"普通",180],
["Fortnite",1,"普通",180],
["Overwatch 2",1,"普通",180],
["モンハンワイルズ",3,"重い",120],
["モンハンワールド",3,"普通",120],
["原神",2,"普通",60],
["崩壊：スターレイル",4,"普通",60],
["FF14",5,"普通",120],
["GTA V",2,"普通",120],
["ELDEN RING",3,"普通",60],
["Dead by Daylight",6,"普通",120],
["VRChat",10,"不明",0],
["VALORANT",1,"軽い",240]
].map((x,i)=>({
id:"preset"+i,
name:x[0],
genre:genres[x[1]],
load:x[2],
fps:String(x[3]||""),
priority:"FPS優先"
}));

export const pcDefault={
cpu:"Ryzen 7 9700X",
gpu:"RTX 5070",
ram:"32",
vram:"12",
tier:"中上位",
ports:"",
monitorWeight:"",
vesa:"",
desk:"",
usbSpeed:""
};

export const pcDefs=[
["cpu","CPU"],
["gpu","GPU"],
["ram","メモリ GB","number"],
["vram","VRAM GB","number"],
["tier","GPU性能の目安",
["入門","中級","中上位","上位","不明"]],
["ports","接続端子（カンマ区切り）","text",
"例：HDMI,DisplayPort,USB-A,USB-C,3.5mm,Bluetooth"],
["monitorWeight","モニター重量 kg","number"],
["vesa","モニターVESA",["75×75","100×100","非対応"]],
["desk","机の厚さ mm","number"],
["usbSpeed","PC側USB速度 Gbps","number"]
];

export const gameDefs=[
["name","ゲーム名"],
["genre","ジャンル",genres],
["load","PCへの負荷",["軽い","普通","重い","不明"]],
["priority","プレイスタイル",
["FPS優先","バランス重視","画質優先"]],
["fps","目標FPS","number","実測値ではなく希望値"]
];

export const itemDefs=[
["name","商品名"],
["price","価格（円）","number"],
["type","デバイス",names],
["spec","主なスペック・補足"],
["memo","メモ"],
["url","商品URL","url"]
];

const conn=[
"USB-A","USB-C","Bluetooth",
"2.4GHz無線","3.5mm","HDMI","DisplayPort"
];

export const specs={
"モニター":[
["resolution","解像度",["フルHD","WQHD","4K"]],
["hz","リフレッシュレート Hz","number","1秒間の画面更新回数"],
["ms","応答速度 ms","number","公称値。測定方法にも注意"],
["panel","パネル",["IPS","VA","TN","OLED"]],
["port","接続端子",["HDMI","DisplayPort","USB-C"]],
["vrr","VRR",["あり","なし"]]
],
"マウス":[
["weight","重量 g","number"],
["dpi","DPI","number","マウスの移動感度"],
["poll","ポーリングレート Hz","number"],
["port","接続方式",conn],
["buttons","ボタン数","number"]
],
"キーボード":[
["switch","キー方式",["メカニカル","磁気式","メンブレン"]],
["roll","同時押し",["対応","非対応"]],
["rapid","ラピッドトリガー",["あり","なし"]],
["port","接続方式",conn]
],
"ヘッドセット":[
["port","接続方式",conn],
["weight","重量 g","number"],
["battery","電池持ち 時間","number"],
["position","音の定位",["良い","普通","不明"]]
],
"マウスパッド":[
["width","横幅 mm","number"],
["depth","奥行 mm","number"],
["material","素材",["布","ガラス","その他"]],
["thickness","厚さ mm","number"]
],
"スピーカー":[
["port","接続端子",conn],
["watts","出力 W","number"],
["channels","構成",["2.0ch","2.1ch","その他"]]
],
"モニターアーム":[
["min","最低耐荷重 kg","number"],
["max","最大耐荷重 kg","number"],
["vesa","VESA",["75×75","100×100","両対応"]],
["deskMin","机の最小厚 mm","number"],
["deskMax","机の最大厚 mm","number"]
],
"USBハブ":[
["port","PC側接続端子",["USB-A","USB-C"]],
["speed","転送速度 Gbps","number"],
["count","ポート数","number"],
["power","電源方式",["バスパワー","セルフパワー"]]
]
};

export const guides=[
["モニター","27インチ・WQHD・180Hz前後",
"Hz：画面の更新回数。高いほど滑らか。",
"応答速度：画素の色が切り替わる速さ。",
"解像度：画面の細かさ。高いほどGPU負荷も増える。",
"IPS：色や視野角に優れる。",
"OLED：黒の表現に優れるが焼き付きに注意。",
"VRR：画面更新とFPSを同期する機能。"],
["マウス","60〜70g・1000Hzを基準に",
"DPI：マウスの移動感度。",
"ポーリングレート：PCへの情報送信頻度。",
"2.4GHz無線：専用レシーバーを使用する接続方式。"],
["キーボード","75%・TKL・メカニカル",
"磁気式：キーの押し込み量を検知する方式。",
"ラピッドトリガー：入力解除を素早く行える機能。",
"TKL：テンキーのないサイズ。",
"NKRO：複数キーの同時押しに対応する機能。"],
["ヘッドセット","300g以下・有線または専用無線",
"定位：音がどこから聞こえるかの分かりやすさ。",
"側圧：頭を締め付ける力。",
"7.1ch：立体的な音を表現する仕組み。"],
["マウスパッド","900×400mm前後・布製",
"コントロール系：マウスを止めやすい。",
"スピード系：滑り出しが軽い。",
"机の寸法も確認すること。"],
["スピーカー","10〜20W程度・2.0ch",
"W：出力の目安。大きいほど高音質とは限らない。",
"2.1ch：低音用スピーカーを追加した構成。"],
["モニターアーム","耐荷重・VESA・机厚を確認",
"VESA：背面の取り付け穴の間隔。",
"耐荷重：最低重量と最大重量を確認。",
"クランプ：机を挟んで固定する方式。"],
["USBハブ","4〜7ポート・5Gbpsを目安に",
"Gbps：データ転送速度の単位。",
"バスパワー：PCから電力を供給。",
"セルフパワー：別電源から電力を供給。",
"USB-C：端子形状であり速度を保証しない。"]
];

export function evaluate(it,g,p){

const s=it.detail||{};
const notes=[],warn=[],bad=[],unknown=[];
const num=k=>s[k]!==""&&s[k]!=null&&
Number.isFinite(Number(s[k]))&&Number(s[k])>0
?Number(s[k]):null;

const need=(k,l)=>{
if(s[k]===""||s[k]==null)unknown.push(l);
};

const type=it.type;
const competitive=g.genre==="対戦FPS・TPS";
const fps=Number(g.fps)||0;

if(!specs[type]){
return "― 判定保留：デバイス種類を選択してください。";
}

if(s.port){
if(!p.ports){
unknown.push("PC側の接続端子");
}else if(s.port==="2.4GHz無線"){
notes.push("レシーバーのUSB端子形状を確認");
}else if(!p.ports.split(/[,、，]/)
.map(x=>x.trim().toLowerCase())
.includes(s.port.toLowerCase())){
warn.push("登録されたPC端子に"+s.port+"がありません");
}else{
notes.push("入力情報上、接続端子の形状は適合");
}
}

if(type==="モニター"){
need("resolution","解像度");
need("hz","Hz");
need("port","接続端子");

if(num("hz")&&fps){
if(num("hz")<fps){
warn.push("目標"+fps+"FPSに対して表示上限は"+s.hz+"Hz");
}else{
notes.push("目標FPSに対する表示性能は十分");
}
}

if(s.resolution==="4K"&&
(g.load==="重い"||["入門","中級"].includes(p.tier))){
warn.push("4Kは描画負荷が高い。WQHDやフルHDも検討");
}

if(s.resolution==="WQHD"){
notes.push("画質と描画負荷のバランスを取りやすい");
}

if(s.resolution==="フルHD"){
notes.push("FPSを優先しやすい解像度");
if(g.priority==="画質優先"){
notes.push("画質重視ならWQHD以上も比較");
}
}

if(competitive&&num("ms")>2){
warn.push("応答速度や残像の実測レビューを確認");
}

if(s.vrr==="あり"){
notes.push("VRRはFPS変動時に有用");
}

if(g.load==="重い"&&Number(p.ram)>0&&Number(p.ram)<32){
warn.push("重いゲームではメモリ容量も確認");
}

notes.push("実際のFPSはゲーム設定・PC性能に依存");
notes.push("最大Hzは端子規格とケーブルも確認");
}

if(type==="マウス"){
need("weight","重量");
need("poll","ポーリングレート");

if(competitive&&num("poll")&&num("poll")<1000){
warn.push("対戦用途なら1000Hzも検討");
}

if(competitive&&num("weight")>80){
warn.push("軽量モデルも比較");
}

if(g.genre==="MMORPG"&&num("buttons")&&num("buttons")<6){
notes.push("多ボタン型も検討");
}

notes.push("最大DPIより握りやすさと感度設定を重視");
}

if(type==="キーボード"){
need("roll","同時押し");

if(s.roll==="非対応"){
warn.push("複数キー操作の認識を確認");
}

if(s.rapid==="あり"&&competitive){
notes.push("素早い入力解除に有用");
}

notes.push("磁気式は必須ではない");
}

if(["マウス","キーボード","ヘッドセット","スピーカー"].includes(type)){
need("port","接続方式");

if(s.port==="Bluetooth"&&
(competitive||g.genre==="音楽ゲーム")){
warn.push("低遅延な有線・専用無線も検討");
}
}

if(type==="ヘッドセット"){
need("weight","重量");

if(num("weight")>350){
warn.push("長時間使用時の重量・側圧に注意");
}

if(s.position==="良い"){
notes.push("音の方向を把握しやすい可能性");
}
}

if(type==="マウスパッド"){
need("width","横幅");
need("depth","奥行");

if(competitive&&num("width")&&num("width")<400){
warn.push("低感度で遊ぶなら広いパッドも検討");
}

notes.push("机の空き寸法と滑りやすさを確認");
}

if(type==="スピーカー"){
need("channels","構成");
notes.push("W数だけでは音質を判断できない");

if(competitive){
notes.push("足音重視ならヘッドセットも検討");
}
}

if(type==="モニターアーム"){
for(const [k,l] of [
["min","最低耐荷重"],["max","最大耐荷重"],
["vesa","VESA"],["deskMin","最小机厚"],
["deskMax","最大机厚"]
])need(k,l);

if(!p.monitorWeight||!p.vesa||!p.desk){
unknown.push("モニター重量・VESA・机厚");
}

if(p.monitorWeight&&s.min!==""&&s.min!=null&&s.max&&
(+p.monitorWeight<+s.min||+p.monitorWeight>+s.max)){
bad.push("モニター重量が耐荷重範囲外");
}

if(p.vesa&&s.vesa&&
(p.vesa==="非対応"||(s.vesa!=="両対応"&&p.vesa!==s.vesa))){
bad.push("VESA不適合");
}

if(p.desk&&s.deskMin!==""&&s.deskMin!=null&&s.deskMax&&
(+p.desk<+s.deskMin||+p.desk>+s.deskMax)){
bad.push("机の厚さが対応範囲外");
}

notes.push("机の材質と固定方法も確認");
}

if(type==="USBハブ"){
need("speed","転送速度");
need("count","ポート数");
need("port","端子");

if(p.usbSpeed&&num("speed")>+p.usbSpeed){
warn.push("PC側の転送速度が上限になる");
}

if(!p.usbSpeed)unknown.push("PC側USB速度");

notes.push("消費電力が大きい機器はセルフパワーも検討");
}

const rank=bad.length?"× 入力規格上不適合":
warn.length?"△ 要確認":
unknown.length?"― 判定保留":
"○ 用途の目安に適合";

return [
rank,...bad,...warn,...notes,
...(unknown.length?["未確認："+unknown.join("、")]:[])
].join("\n");
}
