const form = document.getElementById("form");
const input = form.querySelector("input");
const clear = document.getElementById("clear");
const parent = document.getElementById("parent");
let count = 0;

clear.addEventListener("click", (event) => {
  event.preventDefault();
  input.value = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs[0];
    if (activeTab.url !== "chrome://newtab/") {
      chrome.scripting.executeScript({
        target: { tabId: activeTab.id },
        func: (newTitle) => {
          if (newTitle === "") {
            document.title = "_";
          } else {
            document.title = newTitle;
          }
        },
        args: [input.value],
      });
    } else {
      if (count < 1) {
        const errMsg = document.createElement("p");
        errMsg.innerText =
          "Sorry, we can't edit 'New Tab' titles... Blame Google.";
        parent.appendChild(errMsg);
        setTimeout(() => {
          parent.removeChild(errMsg);
          count--;
        }, 3000);
        count++;
      }
    }
  });
});
