let sizeMultiplier = 1;
let currentFont = "inherit";
let currentWeight = "400"; // normal by default

chrome.runtime.onMessage.addListener((msg) => {

  if (msg.action === "changeFont") {
    currentFont = msg.font;
    applyStyles();
  }

  if (msg.action === "increaseFont") {
    sizeMultiplier += 0.1;
    applyStyles();
  }

  if (msg.action === "decreaseFont") {
    sizeMultiplier -= 0.1;
    applyStyles();
  }

  if (msg.action === "boldText") {
    currentWeight = "700";  // bold
    applyStyles();
  }

  if (msg.action === "normalText") {
    currentWeight = "400";  // normal
    applyStyles();
  }

});

function applyStyles() {
  let style = document.getElementById("fontStyleFix");
  if (!style) {
    style = document.createElement("style");
    style.id = "fontStyleFix";
    document.head.appendChild(style);
  }

  style.innerHTML = `
    * {
      font-family: ${currentFont} !important;
      font-size: calc(1em * ${sizeMultiplier}) !important;
      font-weight: ${currentWeight} !important;
    }
  `;
}
