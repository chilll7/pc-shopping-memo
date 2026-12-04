
const glossary = [

  // PC性能

  [
    /CPU|プロセッサ/i,
    "CPU（中央処理装置）",
    "ゲーム内のキャラクター、敵、物理演算などを処理するパーツ。性能が低いと、敵や建築物が多い場面でFPSが低下しやすい。Ryzen 7 9700Xはゲームにも適した高性能CPU。"
  ],
  [
    /VRAM|ビデオメモリ/i,
    "VRAM",
    "GPU専用のメモリ。高画質のテクスチャや高解像度の映像を保存する。容量が不足するとカクつきや画質低下が発生する。12GBは多くのゲームで使いやすい容量。"
  ],
  [
    /GPU|グラフィックボード/i,
    "GPU",
    "ゲームの映像を描画するパーツ。性能が高いほど高画質や高FPSを狙いやすい。RTX 5070はフルHDやWQHDでのゲームに適した性能を持つ。"
  ],
  [
    /RAM|メモリ/i,
    "メモリ",
    "ゲームやアプリが作業するための机のようなもの。容量が少ないとカクつきや読み込みの遅れが発生する。16GBは一般的、32GBは重量級ゲームにもおすすめ。"
  ],
  [
    /SSD|ストレージ/i,
    "ストレージ",
    "ゲームやデータを保存する場所。SSDはHDDより読み込みが速い。容量が大きいほど多くのゲームを保存できる。"
  ],
  [
    /性能ランク|性能区分|性能帯|PC性能|性能目安/i,
    "PCの性能区分",
    "PC全体のおおまかな性能を表す区分。周辺機器との相性判定に使用する。実際のFPSはゲームや画質設定によって異なる。"
  ],

  // ゲーム設定

  [
    /FPS|フレームレート/i,
    "FPS",
    "1秒間にPCが描画する映像の枚数。60FPSは一般的、120FPS以上はより滑らか。数値が低いと動きがカクついて見える。"
  ],
  [
    /描画負荷|ゲーム負荷|重さ区分|負荷/i,
    "ゲームの負荷",
    "ゲームがPCに要求する処理能力。ARK Survival Ascendedのような重量級ゲームは、高性能なPCでも画質設定の調整が必要になることがある。"
  ],
  [
    /優先|プレイスタイル/i,
    "プレイスタイル",
    "FPS優先は映像の滑らかさを重視する設定。画質優先は映像の美しさを重視する設定。バランス型はその中間。"
  ],
  [
    /ジャンル/i,
    "ゲームジャンル",
    "ゲームの種類。対戦シューティングでは応答速度や操作性、RPGや探索ゲームでは画質や没入感も重要になる。"
  ],

  // モニター

  [
    /リフレッシュレート|Hz/i,
    "リフレッシュレート（Hz）",
    "1秒間にモニターが画面を更新する回数。60Hzより144Hz、180Hzの方が滑らかに表示できる。ただしPC側のFPSも必要。144〜180Hzは幅広いゲームで使いやすい。"
  ],
  [
    /応答速度|応答時間|GtG|MPRT/i,
    "応答速度（ms）",
    "画面の色が切り替わる速さ。数値が小さいほど残像を抑えやすい。1〜5ms程度がゲーム用の目安だが、測定方式によって数値が異なる。"
  ],
  [
    /解像度/i,
    "解像度",
    "画面を構成する画素の数。フルHDは1920×1080、WQHDは2560×1440、4Kは3840×2160。高解像度ほど映像は細かくなるがGPUへの負荷も増える。"
  ],
  [
    /パネル|IPS|OLED|VA方式|TN方式/i,
    "パネル方式",
    "IPSは色や視野角のバランスが良い。VAは黒の表現が得意。TNは高速応答が得意な製品が多い。OLEDは黒の表現と応答速度に優れるが焼き付きなどに注意。"
  ],
  [
    /VRR|FreeSync|G-SYNC/i,
    "VRR",
    "PCのFPSに合わせてモニターの更新頻度を変える機能。映像のズレやカクつきを軽減する。FreeSyncやG-SYNCなどがある。"
  ],
  [
    /HDR/i,
    "HDR",
    "映像の明るい部分と暗い部分をより豊かに表現する機能。対応していても実際の画質はモニターの輝度や性能によって異なる。"
  ],
  [
    /インチ|画面サイズ/i,
    "画面サイズ",
    "モニターの対角線の長さ。24インチは画面全体を把握しやすく、27インチは作業やゲームのバランスが良い。32インチは迫力があるが設置スペースが必要。"
  ],
  [
    /輝度|nit|cd\/m/i,
    "輝度",
    "画面の明るさ。数値が高いほど明るい部屋でも見やすい。暗い部屋では明るすぎると目が疲れやすい。"
  ],

  // マウス

  [
    /ポーリング|Polling/i,
    "ポーリングレート",
    "マウスなどが1秒間にPCへ操作情報を送る回数。1000Hzなら約1ms間隔。高いほど細かく情報を送れるが、CPU負荷やバッテリー消費が増える場合もある。"
  ],
  [
    /DPI|CPI/i,
    "DPI",
    "マウスを動かしたときのカーソルの移動量に関係する数値。高いほど少ない移動で大きく動く。高ければ高性能というわけではない。"
  ],
  [
    /センサー/i,
    "センサー",
    "マウスの動きを読み取る部品。精度が低いと素早い操作で意図しない動きが発生することがある。"
  ],
  [
    /重量|重さ/i,
    "重量",
    "製品自体の重さ。マウスは軽いほど素早く動かしやすい。ヘッドセットは軽いほど長時間使用時の首への負担を抑えやすい。"
  ],
  [
    /ボタン数|サイドボタン/i,
    "ボタン数",
    "マウスなどに搭載されている操作ボタンの数。多いほどゲーム内の操作やショートカットを割り当てやすい。"
  ],
  [
    /持ち方|グリップ/i,
    "マウスの持ち方",
    "かぶせ持ち、つかみ持ち、つまみ持ちなどがある。手の大きさや持ち方に合う形状を選ぶと操作しやすい。"
  ],

  // キーボード

  [
    /ラピッドトリガー|Rapid Trigger/i,
    "ラピッドトリガー",
    "キーを戻した距離に応じて入力を解除できる機能。細かい移動操作や素早い方向転換がしやすくなる。"
  ],
  [
    /アクチュエーション|作動点/i,
    "アクチュエーションポイント",
    "キーをどこまで押すと入力されるかを示す数値。浅いほど素早く反応するが、誤入力が増える場合もある。"
  ],
  [
    /同時押し|ロールオーバー|NKRO/i,
    "Nキーロールオーバー",
    "複数のキーを同時に押しても正しく認識できる機能。移動しながらジャンプや別の操作を行うゲームで重要。"
  ],
  [
    /スイッチ|キー方式|軸|磁気式/i,
    "キースイッチ",
    "キー入力を検知する仕組み。赤軸は軽く滑らか、茶軸は押した感触があり、青軸はクリック音が特徴。磁気式は入力位置を調整できる製品が多い。"
  ],
  [
    /配列|JIS|ANSI/i,
    "キー配列",
    "日本語配列（JIS）と英語配列（US）などがある。記号やEnterキーの配置が異なるため、普段使っている配列に合わせると使いやすい。"
  ],
  [
    /テンキー|キーボードサイズ/i,
    "キーボードのサイズ",
    "フルサイズはテンキー付き。TKLはテンキーなし。60％や65％はさらに小型で、マウスを動かすスペースを確保しやすい。"
  ],

  // ヘッドセット

  [
    /定位|方向感/i,
    "定位",
    "音がどの方向から聞こえるかを把握する性能。足音や敵の位置を判断するゲームで重要。"
  ],
  [
    /サラウンド|7\.1ch/i,
    "サラウンド",
    "音を立体的に感じさせる仕組み。臨場感を高められるが、ゲームによっては通常のステレオの方が位置を把握しやすい場合もある。"
  ],
  [
    /マイク/i,
    "マイク",
    "自分の声を相手に伝える機能。音質だけでなく、周囲の雑音を拾いにくいか、ミュート操作がしやすいかも重要。"
  ],
  [
    /側圧/i,
    "側圧",
    "ヘッドセットが頭を挟む力。強すぎると長時間使用で疲れやすく、弱すぎるとズレやすい。"
  ],
  [
    /ドライバー径/i,
    "ドライバー径",
    "音を鳴らす部品の大きさ。大きいほど低音を出しやすい傾向があるが、音質は大きさだけでは決まらない。"
  ],
  [
    /バッテリー|連続使用|駆動時間/i,
    "バッテリー持続時間",
    "充電せずに使用できる時間。長いほど充電頻度が減る。LEDの点灯などによって実際の使用時間は変わる。"
  ],

  // マウスパッド

  [
    /滑り|滑走|コントロール/i,
    "滑りやすさ",
    "スピードタイプはマウスを軽く動かしやすい。コントロールタイプは狙った位置で止めやすい。ゲームや好みに合わせて選ぶ。"
  ],
  [
    /素材|材質/i,
    "素材",
    "布製は扱いやすく、樹脂製やガラス製は滑りが良い傾向がある。硬さや手触り、マウスソールとの相性も異なる。"
  ],
  [
    /パッド.*厚|厚さ/i,
    "厚さ",
    "厚いマウスパッドは机の凹凸を吸収しやすい。薄いものは机との段差が少ない。"
  ],
  [
    /幅|奥行|サイズ/i,
    "サイズ",
    "製品の大きさ。マウスパッドは広いほど大きくマウスを動かせる。机や他の周辺機器との兼ね合いも確認する。"
  ],

  // スピーカー

  [
    /出力|ワット|W数|\(W\)|（W）/i,
    "出力（W）",
    "スピーカーなどの出力を表す数値。大きいほど大きな音を出せる傾向があるが、音質は出力だけでは決まらない。"
  ],
  [
    /チャンネル|2\.0ch|2\.1ch|ch構成/i,
    "チャンネル構成",
    "2.0chは左右のスピーカー。2.1chは左右のスピーカーに低音専用のサブウーファーを追加した構成。"
  ],

  // モニターアーム

  [
    /VESA/i,
    "VESA規格",
    "モニター背面の取り付けネジ穴の間隔。75×75mmや100×100mmが一般的。モニターとアームの規格が一致する必要がある。"
  ],
  [
    /耐荷重/i,
    "耐荷重",
    "モニターアームが支えられる重量。モニター本体の重量がアームの対応重量範囲内に収まる必要がある。"
  ],
  [
    /机厚|机の厚|天板|デスク厚/i,
    "対応する机の厚さ",
    "モニターアームを固定できる机の厚さ。机の厚さだけでなく、材質や強度、取り付けスペースも確認する。"
  ],
  [
    /クランプ|グロメット|固定方式/i,
    "固定方式",
    "クランプ式は机の端を挟んで固定する。グロメット式は机の穴を利用して固定する。"
  ],

  // USBハブ

  [
    /Gbps|転送速度|USB速度|USB規格/i,
    "USB転送速度",
    "データを転送できる速度。USB 2.0は最大480Mbps、USB 5Gbpsや10Gbpsはより高速。外付けSSDなどでは重要だが、マウスやキーボードでは高速規格は必須ではない。"
  ],
  [
    /ポート数|端子数/i,
    "ポート数",
    "接続できる機器の数。現在使用する機器に加え、将来の追加分も考えて選ぶと便利。"
  ],
  [
    /給電|電源方式|バスパワー|セルフパワー/i,
    "電源方式",
    "バスパワーはPCから電力を受け取る方式。セルフパワーは別の電源から電力を供給する方式。消費電力が大きい機器を複数接続する場合はセルフパワーが適している。"
  ],

  // 共通項目

  [
    /接続方式|無線|有線|Bluetooth/i,
    "接続方式",
    "有線は安定性が高く充電不要。2.4GHz無線は低遅延の製品が多い。Bluetoothは便利だがゲームでは遅延が気になる場合がある。"
  ],
  [
    /端子|HDMI|DisplayPort|USB-C|USB-A/i,
    "接続端子",
    "機器を接続するための差し込み口。HDMIやDisplayPortは映像用、USB-AやUSB-Cは周辺機器などに使用する。端子の形だけでなく対応規格も確認する。"
  ],
  [
    /遅延|レイテンシ/i,
    "遅延",
    "操作してから反応するまでの時間。小さいほど操作と画面や音のズレを抑えやすい。"
  ],
  [
    /価格|金額/i,
    "価格",
    "商品の購入予定金額。税込価格で登録すると予算管理がしやすい。"
  ],
  [
    /商品名|製品名|型番/i,
    "商品名・型番",
    "メーカー名や正式な型番を入力すると、似た製品との取り違えを防ぎやすい。"
  ],
  [
    /URL|リンク/i,
    "商品URL",
    "商品の販売ページやメーカー公式ページのURL。後から価格や仕様を確認する際に便利。"
  ],
  [
    /備考|メモ/i,
    "メモ",
    "店頭で感じた使いやすさ、気になった点、購入予定のお店などを自由に記録できる。"
  ],
  [
    /スペック|仕様/i,
    "スペック",
    "製品の性能や仕様。商品ページやパッケージに記載されている数値などを入力する。"
  ]

];

const keyTerms = {
  cpu: "CPU",
  gpu: "GPU",
  ram: "メモリ",
  vram: "VRAM",
  tier: "性能区分",
  ports: "接続端子",
  monitorWeight: "重量",
  vesa: "VESA",
  desk: "机厚",
  usbSpeed: "転送速度",
  fps: "FPS",
  load: "描画負荷",
  priority: "プレイスタイル",
  genre: "ジャンル",
  hz: "リフレッシュレート",
  refresh: "リフレッシュレート",
  response: "応答速度",
  resolution: "解像度",
  panel: "パネル",
  vrr: "VRR",
  dpi: "DPI",
  polling: "ポーリングレート",
  weight: "重量",
  connection: "接続方式",
  rapid: "ラピッドトリガー",
  rollover: "同時押し",
  switch: "キースイッチ",
  layout: "配列",
  material: "素材",
  width: "幅",
  thickness: "厚さ",
  power: "電源方式",
  speed: "転送速度",
  url: "URL",
  price: "価格",
  spec: "スペック",
  memo: "メモ"
};

document.head.insertAdjacentHTML("beforeend", `
<style>

.term-help-button {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 25px !important;
  height: 25px !important;
  min-width: 25px !important;
  padding: 0 !important;
  margin: 0 0 0 7px !important;
  border: 1px solid #b6c1b2 !important;
  border-radius: 50% !important;
  background: #edf3e9 !important;
  color: #47564a !important;
  font-size: 14px !important;
  font-weight: bold;
  line-height: 1;
  vertical-align: middle;
  cursor: pointer;
  box-shadow: none !important;
  touch-action: manipulation;
}

.term-help-button[aria-expanded="true"] {
  background: #47564a !important;
  color: white !important;
}

.term-help-panel {
  display: block;
  box-sizing: border-box;
  width: 100%;
  padding: 12px;
  margin: 7px 0 10px;
  border: 1px solid #d6e0d1;
  border-radius: 9px;
  background: #edf3e9;
  color: #39463a;
  font-size: 13px;
  line-height: 1.8;
  text-align: left;
  font-weight: normal;
}

.term-help-panel[hidden] {
  display: none !important;
}

.term-help-panel strong {
  display: block;
  margin-bottom: 5px;
  font-size: 13px;
  color: #47564a;
}

</style>
`);

const targetIds = [
  "pcFields",
  "gameFields",
  "itemFields",
  "specFields"
];

const openTerms = new Set();

function findTerm(text) {
  return glossary.find(term => term[0].test(text));
}

function addHelp(label, rootId, index) {

  if (label.querySelector(".term-help-button")) {
    return;
  }

  const control = label.querySelector(
    "input, select, textarea"
  );

  const labelText = label.textContent.trim();

  const key = control?.dataset.key || "";

  const term =
    findTerm(keyTerms[key] || "") ||
    findTerm(labelText);

  if (!term) return;

  const helpId =
    rootId + "-" + (key || index);

  const button = document.createElement("button");

  button.type = "button";
  button.className = "term-help-button";
  button.textContent = "?";

  button.setAttribute(
    "aria-label",
    term[1] + "の説明"
  );

  const panel = document.createElement("div");

  panel.className = "term-help-panel";
  panel.hidden = !openTerms.has(helpId);

  button.setAttribute(
    "aria-expanded",
    String(!panel.hidden)
  );

  const title = document.createElement("strong");
  title.textContent = term[1];

  const detail = document.createElement("div");
  detail.textContent = term[2];

  panel.append(title, detail);

  button.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

    panel.hidden = !panel.hidden;

    button.setAttribute(
      "aria-expanded",
      String(!panel.hidden)
    );

    if (panel.hidden) {
      openTerms.delete(helpId);
    } else {
      openTerms.add(helpId);
    }

  });

  if (control && control.parentNode === label) {

    label.insertBefore(button, control);
    label.insertBefore(panel, control);

  } else {

    label.appendChild(button);
    label.insertAdjacentElement("afterend", panel);

  }

}

function refreshHelp() {

  targetIds.forEach(id => {

    const root = document.getElementById(id);

    if (!root) return;

    root.querySelectorAll("label").forEach(
      (label, index) => {
        addHelp(label, id, index);
      }
    );

  });

}

let scheduled = false;

const observer = new MutationObserver(() => {

  if (scheduled) return;

  scheduled = true;

  requestAnimationFrame(() => {

    scheduled = false;
    refreshHelp();

  });

});

targetIds.forEach(id => {

  const root = document.getElementById(id);

  if (!root) return;

  observer.observe(root, {
    childList: true,
    subtree: true
  });

});

refreshHelp();
