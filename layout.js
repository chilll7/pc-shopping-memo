
document.head.insertAdjacentHTML("beforeend", `
<style>
*{box-sizing:border-box}
body{margin:0;background:#f4f3ef;color:#292929;font:16px/1.65 -apple-system,BlinkMacSystemFont,sans-serif}
header,main{max-width:850px;margin:auto;padding:16px}
h1{font-size:25px;line-height:1.4}
h2{font-size:19px}
small,.hint{font-size:12px;color:#777}
section,article{background:white;border:1px solid #e5e1d9;border-radius:14px;padding:16px;margin:12px 0;scroll-margin-top:75px}
nav{display:flex;gap:7px;overflow:auto;position:sticky;top:0;background:#f4f3ef;padding:10px 0;z-index:5}
nav a{white-space:nowrap;background:white;border:1px solid #ddd;border-radius:25px;padding:7px 12px;text-decoration:none;color:#333;font-size:13px}
input,select,textarea{width:100%;padding:11px;border:1px solid #d8d5ce;border-radius:9px;background:white;font:inherit;font-size:16px}
textarea{min-height:85px}
label{display:block;font-size:13px;color:#666;margin:7px 0}
button{font:inherit;padding:9px 12px;border:1px solid #ccc;background:white;border-radius:9px;margin:4px 3px 4px 0;cursor:pointer;touch-action:manipulation}
button.primary{background:#47564a;color:white}
button.danger{color:#a44545}
button.done{background:#e2ebdf;color:#47564a}
button:disabled{opacity:.45}
.grid{display:grid;gap:8px}
.item{border-bottom:1px solid #e5e1d9;padding:12px 0;overflow-wrap:anywhere}
.result{background:#f2f5f0;border-radius:8px;padding:10px;margin:8px 0;font-size:13px;white-space:pre-line}
.price{color:#47564a;font-weight:bold;font-size:20px}
.check{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #eee}
.check input{width:24px;height:24px;accent-color:#47564a}
progress{width:100%;accent-color:#47564a}
.scroll{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:13px}
td,th{border-bottom:1px solid #ddd;padding:9px;text-align:left;min-width:100px;vertical-align:top}
details{margin:10px 0}
summary{cursor:pointer;font-weight:bold}
[hidden]{display:none!important}
@media(min-width:650px){.grid{grid-template-columns:1fr 1fr}}
</style>
`);

document.getElementById("app").innerHTML = `
<header>
<small>MY PC SETUP NOTE / VER.2</small>
<h1>ゲーミングPCまわりの<br>買い物メモ</h1>
<p id="status" class="hint">読み込み中...</p>
<div id="loginArea" hidden>
<button id="login" class="primary">Googleでログイン</button>
</div>
<div id="adminTools" hidden>
<select id="rooms"></select>
<button id="logout">ログアウト</button>
</div>
<button id="create" class="primary" hidden>買い物メモを作成</button>
<div id="summary" class="result"></div>
</header>

<main id="main" hidden>
<nav>
<a href="#settings">PC・ゲーム</a>
<a href="#compare">商品比較</a>
<a href="#checklist">チェック</a>
<a href="#budget">予算</a>
<a href="#notes">自由メモ</a>
<a href="#devices">性能目安</a>
<a id="historyLink" href="#history" hidden>履歴</a>
</nav>

<section id="settings">
<small>MY PC SPEC</small>
<h2>使用中のPC</h2>
<div id="pcFields" class="grid"></div>
<button id="savePC" class="primary" data-edit>PC設定を保存</button>
<hr>
<h2>プレイするゲーム</h2>
<div id="gameList"></div>
<h3>登録済みタイトルから追加</h3>
<select id="preset"></select>
<button id="addPreset" data-edit>追加</button>
<details>
<summary>ゲームの手動追加・編集</summary>
<div id="gameFields" class="grid"></div>
<button id="saveGame" class="primary" data-edit>ゲームを保存</button>
<button id="cancelGame">入力をクリア</button>
</details>
</section>

<section id="compare">
<small>DEVICE CHECK</small>
<h2>候補商品の比較メモ</h2>
<p class="hint">最大4件まで登録できます。</p>
<div id="itemFields" class="grid"></div>
<div id="specFields" class="grid"></div>
<h3>リアルタイム性能判定</h3>
<div id="preview"></div>
<p class="hint">判定は用途別の目安です。実測FPSや動作を保証するものではありません。</p>
<button id="saveItem" class="primary" data-edit>候補に追加</button>
<button id="cancelItem">入力をクリア</button>
<div id="items"></div>
<h3>横並び比較</h3>
<div id="comparison" class="scroll"></div>
</section>

<section id="checklist">
<small>CHECKLIST</small>
<h2>店頭チェックリスト</h2>
<progress id="progress" max="8" value="0"></progress>
<p id="progressText" class="hint"></p>
<div id="checks"></div>
<button id="resetChecks" data-edit>チェックをリセット</button>
</section>

<section id="budget">
<small>BUDGET</small>
<h2>予算メモ</h2>
<div class="grid">
<label>予算（円）
<input id="budgetLimit" type="number" min="0">
</label>
<label>購入予定額（円）
<input id="plannedCost" type="number" min="0">
</label>
</div>
<h3 id="budgetResult">差額：—</h3>
<button id="saveBudget" class="primary" data-edit>保存</button>
<button id="useTotal" data-edit>候補の合計を反映</button>
<button id="clearBudget" data-edit>クリア</button>
</section>

<section id="notes">
<small>FREE NOTE</small>
<h2>自由メモ</h2>
<textarea id="noteInput" maxlength="500" placeholder="気になったことなど"></textarea>
<button id="addNote" class="primary" data-edit>メモを保存</button>
<div id="noteList"></div>
</section>

<section id="devices">
<small>DEVICE GUIDE</small>
<h2>デバイス別の性能目安</h2>
<div id="dynamicGuide" class="result"></div>
<input id="search" placeholder="デバイス・用語を検索">
<div id="deviceCards"></div>
</section>

<section>
<h2>買う順番の目安</h2>
<p>① モニター</p>
<p>② マウス・マウスパッド</p>
<p>③ キーボード</p>
<p>④ ヘッドセット</p>
<p>⑤ その他の周辺機器</p>
</section>

<section id="history" hidden>
<h2>更新履歴</h2>
<p class="hint">最新200件を表示</p>
<input id="historySearch" placeholder="履歴を検索">
<select id="historyCategory"></select>
<input id="historyDate" type="date">
<button id="deleteAll" class="danger" data-edit>全履歴を削除</button>
<div id="historyList"></div>
</section>
</main>
`;
