const DEFAULT_AVATAR = "https://www.gravatar.com/avatar/?d=mp&s=200";

function applyPhoto(settings) {
  const { photoUrl, photoMode } = settings;

  document.querySelectorAll(".main-menu-header img.img-radius").forEach((img) => {
    if (photoMode === "remove") {
      img.style.setProperty("display", "none", "important");
    } else if (photoMode === "custom" && photoUrl) {
      img.style.removeProperty("display");
      img.src = photoUrl;
    } else {
      img.style.removeProperty("display");
    }
  });
}

function waitAndApply(settings) {
  const target = document.querySelector(".main-menu-header img.img-radius");
  if (target) {
    applyPhoto(settings);
    return;
  }

  const observer = new MutationObserver(() => {
    if (document.querySelector(".main-menu-header img.img-radius")) {
      applyPhoto(settings);
      observer.disconnect();
    }
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });
}

chrome.storage.local.get(["photoUrl", "photoMode"], (settings) => {
  waitAndApply(settings);
});

chrome.storage.onChanged.addListener(() => {
  chrome.storage.local.get(["photoUrl", "photoMode"], (settings) => {
    applyPhoto(settings);
  });
});
