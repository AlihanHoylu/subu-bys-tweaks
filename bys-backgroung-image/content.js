const DEFAULT_BG = "https://bys.subu.edu.tr/images/bg.png";

function applyBackground(settings) {
  const { bgUrl, bgColor, bgMode } = settings;
  const el = document.querySelector(".auth-wrapper-page-img");
  if (!el) return false;

  if (bgMode === "color" && bgColor) {
    el.style.setProperty("background-image", "none", "important");
    el.style.setProperty("background-color", bgColor, "important");
  } else {
    const url = bgUrl || DEFAULT_BG;
    el.style.setProperty("background-image", `url('${url}')`, "important");
    el.style.setProperty("background-color", "", "important");
  }
  el.style.setProperty("background-size", "cover", "important");
  el.style.setProperty("background-position", "center", "important");
  el.style.setProperty("background-repeat", "no-repeat", "important");

  // caption görselini kaldır
  const caption = document.querySelector("img.loginAbsolute");
  if (caption) caption.style.setProperty("display", "none", "important");

  return true;
}

function applySimplify(enabled) {
  // Gizlenecek elementler
  const hideSelectors = [
    ".custom-control.custom-checkbox",  // Beni Hatırla
    "#subuInput",                        // @subu.edu.tr eki
    "#uyari-label",                      // Uyarı etiketi
    "#edevlet-login",                    // e-Devlet butonu
    "#gmail-login",                      // Google butonu
    ".saprator",                         // Ayraç
    "#sifremiUnuttum",                   // Şifremi Unuttum
    "#sifremiUnuttum2",                  // Şifremi Unuttum (enstitü)
  ];

  hideSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.style.setProperty("display", enabled ? "none" : "", "important");
    });
  });

  // Öğrenci Numara Sorgulama paragrafını gizle
  document.querySelectorAll(".text-muted a").forEach((a) => {
    if (a.href && a.href.includes("ogrencisorgula")) {
      const p = a.closest("p");
      if (p) p.style.setProperty("display", enabled ? "none" : "", "important");
    }
  });
}

function waitAndApply(settings) {
  const done = { bg: false, simplify: false };

  function tryApply() {
    if (!done.bg && applyBackground(settings)) done.bg = true;
    if (!done.simplify) {
      const form = document.querySelector(".auth-content");
      if (form) {
        applySimplify(!!settings.simplify);
        done.simplify = true;
      }
    }
    return done.bg && done.simplify;
  }

  if (tryApply()) return;

  const observer = new MutationObserver(() => {
    if (tryApply()) observer.disconnect();
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });
}

chrome.storage.local.get(["bgUrl", "bgColor", "bgMode", "simplify"], (settings) => {
  waitAndApply(settings);
});

chrome.storage.onChanged.addListener(() => {
  chrome.storage.local.get(["bgUrl", "bgColor", "bgMode", "simplify"], (settings) => {
    applyBackground(settings);
    applySimplify(!!settings.simplify);
  });
});
