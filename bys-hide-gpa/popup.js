const toggleInput = document.getElementById("toggleInput");
const statusEl = document.getElementById("statusEl");

chrome.storage.local.get("gpaHidden", ({ gpaHidden }) => {
  // İlk kurulumda gpaHidden undefined gelir, default olarak gizli say
  toggleInput.checked = gpaHidden !== false;
});

toggleInput.addEventListener("change", () => {
  chrome.storage.local.set({ gpaHidden: toggleInput.checked }, () => {
    statusEl.textContent = toggleInput.checked ? "Grafik gizlendi." : "Grafik gösterildi.";
    setTimeout(() => (statusEl.textContent = ""), 2000);
  });
});
