function findGpaWidget() {
  for (const h5 of document.querySelectorAll("h5")) {
    if (h5.textContent.includes("Yarıyıla Göre Genel Not Ortalaması")) {
      const container = h5.closest(".col-xl-6");
      if (container) return container;
    }
  }
  return null;
}

function findAnnouncementCol() {
  // Duyuru listesi col-xl-8
  const ul = document.querySelector("ul.task-list");
  return ul ? ul.closest(".col-xl-8, .col-lg-7") : null;
}

function findGraduationCol() {
  // Mezuniyet kartı col-xl-4
  const a = document.querySelector("a[href='/MezunDurumBilgisi/Index']");
  return a ? a.closest(".col-xl-4, .col-lg-5") : null;
}

function findCreditCol() {
  // Kredi grafiği — Toplam Kredi Sayıları başlığından bul
  for (const h5 of document.querySelectorAll("h5")) {
    if (h5.textContent.includes("Toplam Kredi Sayıları")) {
      return h5.closest(".col-xl-6");
    }
  }
  return null;
}

function injectStyle() {
  let styleEl = document.getElementById("bys-gpa-style");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "bys-gpa-style";
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `
    .bys-full-width {
      flex: 0 0 100% !important;
      max-width: 100% !important;
      order: 0 !important;
    }
    .bys-half-width {
      flex: 0 0 50% !important;
      max-width: 50% !important;
      order: 1 !important;
    }
    .bys-row-wrap {
      flex-wrap: wrap !important;
      display: flex !important;
    }
  `;
}

function applyVisibility(hidden) {
  const gpaEl = findGpaWidget();
  if (!gpaEl) return false;

  gpaEl.style.setProperty("display", hidden ? "none" : "", "important");

  const announcementCol = findAnnouncementCol();
  const graduationCol = findGraduationCol();
  const creditCol = findCreditCol();

  if (hidden) {
    injectStyle();

    // Duyuru alanını tam genişliğe al, kendi row'undan çıkar
    if (announcementCol) {
      announcementCol.classList.add("bys-full-width");
    }

    // Mezuniyet ve kredi kolonlarını yarı genişliğe al ve aynı row'a taşı
    if (graduationCol) graduationCol.classList.add("bys-half-width");
    if (creditCol) creditCol.classList.add("bys-half-width");

    // Mezuniyet ve krediyi içeren row'ları wrap yap
    if (graduationCol) {
      const row = graduationCol.closest(".row");
      if (row) row.classList.add("bys-row-wrap");
    }
    if (creditCol) {
      const row = creditCol.closest(".row");
      if (row) row.classList.add("bys-row-wrap");

      // Krediyi mezuniyetle aynı row'a taşı
      const graduationRow = graduationCol?.closest(".row");
      if (graduationRow && row !== graduationRow) {
        graduationRow.appendChild(creditCol);
      }
    }
  } else {
    // Sıfırla
    if (announcementCol) announcementCol.classList.remove("bys-full-width");
    if (graduationCol) graduationCol.classList.remove("bys-half-width");
    if (creditCol) creditCol.classList.remove("bys-half-width");
  }

  return true;
}

function waitAndApply(hidden) {
  if (applyVisibility(hidden)) return;

  const observer = new MutationObserver(() => {
    if (applyVisibility(hidden)) observer.disconnect();
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });
}

chrome.storage.local.get("gpaHidden", ({ gpaHidden }) => {
  waitAndApply(gpaHidden !== false);
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.gpaHidden) {
    applyVisibility(!!changes.gpaHidden.newValue);
  }
});
