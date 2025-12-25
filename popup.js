function send(action, font = null) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action, font });
  });
}


document.getElementById("bold").onclick = () => send("boldText");
document.getElementById("normal").onclick = () => send("normalText");

document.getElementById("increase").onclick = () => send("increaseFont");
document.getElementById("decrease").onclick = () => send("decreaseFont");

// FONT BUTTONS
document.getElementById("poppins").onclick = () => send("changeFont", "Poppins");
document.getElementById("comic").onclick = () => send("changeFont", "Comic Sans MS");
document.getElementById("times").onclick = () => send("changeFont", "Times New Roman");
document.getElementById("montserrat").onclick = () => send("changeFont", "Montserrat");
document.getElementById("roboto").onclick = () => send("changeFont", "Roboto");
document.getElementById("fredoka").onclick = () => send("changeFont", "Fredoka");
document.getElementById("fredo").onclick = () => send("changeFont", "Fredoka One");
document.getElementById("georgia").onclick = () => send("changeFont", "Georgia");
 