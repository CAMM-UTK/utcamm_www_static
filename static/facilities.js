/* The offline directory uses the facility descriptions and PI names already on the page. */
(() => {
  const page = document.querySelector(".camm-facilities-page");
  if (!page) return;

  const input = page.querySelector("#camm-facility-search");
  const status = page.querySelector("#camm-facility-search-count");
  if (!input || !status) return;

  const normalize = text => text.trim().replace(/\s+/g, " ").toLowerCase();
  const groups = Array.from(page.querySelectorAll(".camm-facility-section"), section => {
    const heading = section.querySelector("h2");
    const category = heading ? normalize(heading.textContent) : "";
    const items = Array.from(section.querySelectorAll(".camm-facility-search-item"), element => ({
      element,
      text: normalize(element.textContent),
    }));
    return {section, category, items};
  });
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  if (!total) return;

  function filterDirectory() {
    const query = normalize(input.value);
    let matches = 0;
    for (const {section, category, items} of groups) {
      let groupMatches = 0;
      for (const {element, text} of items) {
        const show = category.includes(query) || text.includes(query);
        element.hidden = !show;
        if (show) groupMatches += 1;
      }
      section.hidden = groupMatches === 0;
      matches += groupMatches;
    }
    if (!query) {
      status.textContent = `Showing all ${total} facilities and strategic capabilities.`;
    } else if (!matches) {
      status.textContent = "No matches. Try an instrument, facility, or investigator name.";
    } else {
      status.textContent = `Showing ${matches} of ${total} facilities and strategic capabilities.`;
    }
  }

  // Category links also appear in the new navigation. Make hidden targets
  // visible before the browser performs its native in-page scroll.
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || !input.value || !link.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const target = document.getElementById(link.hash.slice(1));
    if (target && target.closest("[hidden]")) {
      input.value = "";
      filterDirectory();
    }
  });

  input.addEventListener("input", filterDirectory);
  input.removeAttribute("title");
  input.setAttribute("aria-describedby", status.id);
  input.disabled = false;
  filterDirectory();
})();
