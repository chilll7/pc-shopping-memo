
async function start() {

  let file = "";

  try {

    file = "layout.js";
    await import("./layout.js");

    file = "games.js";
    await import("./games.js");

    file = "storage.js";
    await import("./storage.js");

    file = "checklist.js";
    await import("./checklist.js?v=4");

    file = "help.js";
    await import("./help.js?v=5");

  } catch (error) {

    const root = document.getElementById("app");

    root.textContent =
      file + " の読み込みに失敗しました。\n\n" +
      error.message;

    root.style.whiteSpace = "pre-wrap";
    root.style.padding = "20px";
    root.style.color = "#a44545";

    console.error(error);

  }

}

await start();
