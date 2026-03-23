function applyHeartBadge() {
  document.querySelectorAll("i.feather.icon-user.task-icon2").forEach(icon => {
    icon.classList.add("heart-badge");
  });
}

function getDuyuruListesi() {
  const ul = document.querySelector("ul.task-list");
  if (!ul) return null;
  try {
    return ul.__vueParentComponent?.proxy?.DuyuruListesi || null;
  } catch(e) { return null; }
}

function addDersAdi() {
  const taskList = document.querySelector("ul.task-list");
  if (!taskList) return;

  const duyuruListesi = getDuyuruListesi();
  if (!duyuruListesi || !duyuruListesi.length) return;

  const listItems = taskList.querySelectorAll(":scope > li");
  listItems.forEach((li, index) => {
    if (li.querySelector(":scope > .ders-adi-badge")) return;

    const item = duyuruListesi[index];
    if (!item) return;

    const h6 = document.createElement("h6");
    h6.className = "ders-adi-badge";
    h6.style.cssText = "font-weight:600;color:#D34F9B;font-size:12px;margin-bottom:2px;";
    h6.textContent = item.dersAdi || "Ders Adı Yok";

    // Sadece li'nin direkt child'ı olan ilk h6'dan önce ekle
    const firstH6 = li.querySelector(":scope > h6");
    if (firstH6) li.insertBefore(h6, firstH6);
    else li.insertBefore(h6, li.firstChild);
  });
}

const observer = new MutationObserver(() => {
  applyHeartBadge();
  addDersAdi();
});
observer.observe(document.body, { childList: true, subtree: true });

applyHeartBadge();

const interval = setInterval(() => {
  const liste = getDuyuruListesi();
  if (liste && liste.length) {
    addDersAdi();
    clearInterval(interval);
  }
}, 500);
