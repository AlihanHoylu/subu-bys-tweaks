const urlInput = document.getElementById("urlInput");
const preview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");
const customPanel = document.getElementById("customPanel");
const statusEl = document.getElementById("statusEl");

function getSelectedMode() {
  return document.querySelector('input[name="mode"]:checked').value;
}

function updatePreview() {
  const mode = getSelectedMode();
  customPanel.classList.toggle("visible", mode === "custom");

  if (mode === "remove") {
    preview.classList.add("hidden");
    placeholder.style.display = "flex";
  } else if (mode === "custom") {
    const url = urlInput.value.trim();
    placeholder.style.display = "none";
    preview.classList.remove("hidden");
    preview.src = url || "";
  } else {
    placeholder.style.display = "none";
    preview.classList.remove("hidden");
    preview.src = "";  // varsayılan — gerçek src bilinmiyor
  }
}

document.querySelectorAll('input[name="mode"]').forEach((radio) => {
  radio.addEventListener("change", updatePreview);
});
urlInput.addEventListener("input", updatePreview);

// Kayıtlı ayarları yükle
chrome.storage.local.get(["photoUrl", "photoMode"], ({ photoUrl, photoMode }) => {
  const mode = photoMode || "default";
  const radio = document.querySelector(`input[name="mode"][value="${mode}"]`);
  if (radio) radio.checked = true;
  if (photoUrl) urlInput.value = photoUrl;
  updatePreview();
  if (mode === "custom" && photoUrl) preview.src = photoUrl;
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const mode = getSelectedMode();
  const url = mode === "custom" ? urlInput.value.trim() : null;
  chrome.storage.local.set({ photoMode: mode, photoUrl: url }, () => {
    statusEl.textContent = "Kaydedildi!";
    setTimeout(() => (statusEl.textContent = ""), 2000);
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  chrome.storage.local.remove(["photoMode", "photoUrl"], () => {
    document.querySelector('input[name="mode"][value="default"]').checked = true;
    urlInput.value = "";
    updatePreview();
    statusEl.textContent = "Varsayılana sıfırlandı.";
    setTimeout(() => (statusEl.textContent = ""), 2000);
  });
});
