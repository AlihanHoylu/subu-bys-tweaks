const DEFAULT_BG = "https://bys.subu.edu.tr/images/bg.png";

const urlInput = document.getElementById("urlInput");
const colorInput = document.getElementById("colorInput");
const preview = document.getElementById("preview");
const statusEl = document.getElementById("status");

let activeTab = "image";

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    activeTab = tab.dataset.tab;
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`panel-${activeTab}`).classList.add("active");
    updatePreview();
  });
});

function updatePreview() {
  if (activeTab === "color") {
    preview.style.backgroundImage = "none";
    preview.style.backgroundColor = colorInput.value;
  } else {
    preview.style.backgroundColor = "";
    preview.style.backgroundImage = `url('${urlInput.value || DEFAULT_BG}')`;
  }
}

const simplifyCheck = document.getElementById("simplifyCheck");

simplifyCheck.addEventListener("change", () => {
  chrome.storage.local.set({ simplify: simplifyCheck.checked });
});

chrome.storage.local.get(["bgUrl", "bgColor", "bgMode", "simplify"], ({ bgUrl, bgColor, bgMode, simplify }) => {
  simplifyCheck.checked = !!simplify;
  if (bgMode === "color") {
    activeTab = "color";
    document.querySelectorAll(".tab").forEach((t) =>
      t.classList.toggle("active", t.dataset.tab === "color")
    );
    document.querySelectorAll(".panel").forEach((p) =>
      p.classList.toggle("active", p.id === "panel-color")
    );
    if (bgColor) colorInput.value = bgColor;
  } else {
    urlInput.value = bgUrl || "";
  }
  updatePreview();
});

urlInput.addEventListener("input", updatePreview);
colorInput.addEventListener("input", updatePreview);

document.getElementById("saveBtn").addEventListener("click", () => {
  const data =
    activeTab === "color"
      ? { bgMode: "color", bgColor: colorInput.value, bgUrl: null }
      : { bgMode: "image", bgUrl: urlInput.value.trim() || null, bgColor: null };

  chrome.storage.local.set(data, () => {
    statusEl.textContent = "Kaydedildi!";
    setTimeout(() => (statusEl.textContent = ""), 2000);
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  chrome.storage.local.remove(["bgUrl", "bgColor", "bgMode"], () => {
    urlInput.value = "";
    colorInput.value = "#1a73e8";
    activeTab = "image";
    document.querySelectorAll(".tab").forEach((t) =>
      t.classList.toggle("active", t.dataset.tab === "image")
    );
    document.querySelectorAll(".panel").forEach((p) =>
      p.classList.toggle("active", p.id === "panel-image")
    );
    updatePreview();
    statusEl.textContent = "Varsayılana sıfırlandı.";
    setTimeout(() => (statusEl.textContent = ""), 2000);
  });
});
