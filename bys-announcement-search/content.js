function injectSearchBar(taskList) {
  if (document.getElementById("bys-search-wrap")) return;

  const wrap = document.createElement("div");
  wrap.id = "bys-search-wrap";
  wrap.innerHTML = `
    <div id="bys-search-inner">
      <span id="bys-search-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="#999" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </span>
      <input type="text" id="bys-search-input" placeholder="Ders, hoca veya konu ara..." />
      <button id="bys-search-clear" title="Temizle">&#x2715;</button>
    </div>
    <div id="bys-search-count"></div>
  `;

  // pre-scrollable-div'in üstüne, yani card içinde scrollable alanın dışına ekle
  const scrollDiv = taskList.closest(".pre-scrollable-div");
  if (scrollDiv) {
    scrollDiv.parentNode.insertBefore(wrap, scrollDiv);
  } else {
    const cardBody = taskList.closest(".card-body");
    if (cardBody) cardBody.insertBefore(wrap, cardBody.firstChild);
    else taskList.parentNode.insertBefore(wrap, taskList);
  }

  const input = document.getElementById("bys-search-input");
  const countEl = document.getElementById("bys-search-count");
  const clearBtn = document.getElementById("bys-search-clear");

  function doFilter() {
    const query = input.value.trim().toLowerCase();
    const items = taskList.querySelectorAll(":scope > li");
    let visible = 0;

    items.forEach((li) => {
      const match = !query || li.textContent.toLowerCase().includes(query);
      li.classList.toggle("bys-hidden-item", !match);
      if (match) visible++;
    });

    clearBtn.style.display = input.value ? "flex" : "none";
    countEl.textContent = query ? `${visible} / ${items.length} duyuru` : "";
  }

  input.addEventListener("input", doFilter);

  clearBtn.addEventListener("click", () => {
    input.value = "";
    doFilter();
    input.focus();
  });
}

function tryInject() {
  const taskList = document.querySelector("ul.task-list");
  if (taskList && taskList.querySelectorAll(":scope > li").length > 0) {
    injectSearchBar(taskList);
    return true;
  }
  return false;
}

if (!tryInject()) {
  const observer = new MutationObserver(() => {
    if (tryInject()) observer.disconnect();
  });
  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });
}
