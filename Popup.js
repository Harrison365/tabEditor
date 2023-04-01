document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const input = form.querySelector("input");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];

      chrome.scripting.executeScript({
        target: { tabId: activeTab.id },
        func: (newTitle) => {
          document.title = newTitle;
        },
        args: [input.value],
      });
    });
  });
});
