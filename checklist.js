
const checkDetails = {
  "モニター":
    "サイズ・解像度・Hz・応答速度・端子・VRR",
  "マウス":
    "重さ・握りやすさ・接続方式・ボタン配置",
  "キーボード":
    "サイズ・キー方式・配列・打鍵感",
  "ヘッドセット":
    "重さ・側圧・接続方式・マイク",
  "マウスパッド":
    "サイズ・素材・滑りやすさ・厚さ",
  "スピーカー":
    "音質・接続端子・電源・音量調整",
  "モニターアーム":
    "耐荷重・VESA・机への取り付け",
  "USBハブ":
    "ポート数・転送速度・電源方式"
};

document.head.insertAdjacentHTML("beforeend", `
<style>

#checklist .check {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 76px;
  padding: 14px 12px;
  margin: 7px 0;
  border: 1px solid #e5e1d9;
  border-radius: 11px;
  background: #fff;
  color: #292929;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background .1s, border-color .1s;
}

#checklist .check:has(input:checked) {
  background: #edf3e9;
  border-color: #a8bba3;
}

#checklist .check input {
  width: 26px;
  height: 26px;
  min-width: 26px;
  flex-shrink: 0;
  margin: 0;
  padding: 0;
  accent-color: #47564a;
  cursor: pointer;
}

#checklist .check span {
  flex: 1;
  display: grid;
  gap: 4px;
  font-size: 15px;
  line-height: 1.5;
}

#checklist .check strong {
  font-size: 15px;
  font-weight: 650;
}

#checklist .check small {
  font-size: 12px;
  color: #777;
  font-weight: normal;
}

#checklist .check:has(input:checked) strong {
  color: #47564a;
}

#checklist .check:has(input:checked) strong::after {
  content: "  ✓";
  color: #51815b;
}

#checklist progress {
  display: block;
  width: 100%;
  height: 9px;
  border: none;
  border-radius: 20px;
  overflow: hidden;
  background: #eceae4;
  accent-color: #47564a;
  appearance: none;
  -webkit-appearance: none;
}

#checklist progress::-webkit-progress-bar {
  background: #eceae4;
  border-radius: 20px;
}

#checklist progress::-webkit-progress-value {
  background: #47564a;
  border-radius: 20px;
  transition: width .12s;
}

#checklist progress::-moz-progress-bar {
  background: #47564a;
  border-radius: 20px;
}

#progressText {
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  color: #47564a;
  margin: 8px 0 12px;
}

#resetChecks {
  width: 100%;
  margin-top: 12px;
  padding: 12px;
  font-size: 14px;
}

</style>
`);

function improveChecklist() {

  const rows = document.querySelectorAll(
    "#checklist .check"
  );

  rows.forEach(row => {

    const input = row.querySelector("input");
    const span = row.querySelector("span");

    if (!input || !span) return;

    const name = input.dataset.check;

    const title = document.createElement("strong");
    title.textContent = name;

    const detail = document.createElement("small");
    detail.textContent = checkDetails[name] || "";

    span.replaceChildren(title, detail);

  });

}

improveChecklist();

const checks = document.getElementById("checks");

if (checks) {

  checks.addEventListener("change", event => {

    if (!event.target.matches("[data-check]")) return;

    const all = [
      ...checks.querySelectorAll("[data-check]")
    ];

    const count = all.filter(
      input => input.checked
    ).length;

    const progress = document.getElementById("progress");
    const text = document.getElementById("progressText");

    if (progress) {
      progress.max = all.length;
      progress.value = count;
    }

    if (text) {
      text.textContent =
        count + " / " + all.length + " 完了";
    }

  }, true);

}
