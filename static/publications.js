/* Search the citations already present in the offline publication archive. */
(() => {
  const page = document.querySelector("[data-publications]");
  if (!page) return;

  const controls = page.querySelector("[data-pub-controls]");
  const query = page.querySelector("#pub-query");
  const irg = page.querySelector("#pub-irg");
  const year = page.querySelector("#pub-year");
  const reset = page.querySelector("[data-pub-reset]");
  const status = page.querySelector("[data-pub-status]");
  const empty = page.querySelector("[data-pub-empty]");
  const initialStatus = status.textContent;

  function normalize(text) {
    return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
      .replace(/[‐‑‒–—−]/g, "-").replace(/\s+/g, " ").trim();
  }

  const allPapers = new Set();
  const groups = Array.from(page.querySelectorAll("[data-pub-group]"), group => ({
    group,
    years: Array.from(group.querySelectorAll("[data-pub-year]"), section => ({
      section,
      count: section.querySelector("[data-pub-year-count]"),
      records: Array.from(section.querySelectorAll("[data-pub-record]"), article => {
        const fields = article.querySelectorAll(".pub-record-title, .pub-citation, .pub-note");
        const doi = article.dataset.doi.toLowerCase();
        allPapers.add(doi);
        const text = Array.from(fields, node => node.textContent).join(" ");
        return { article, doi, text: normalize(doi + " " + text) };
      }),
    })),
  }));

  let previousOpen = null;

  function filter() {
    const terms = normalize(query.value).split(" ").filter(Boolean);
    const expandYears = terms.length > 0 || Boolean(year.value);
    const filtering = expandYears || Boolean(irg.value);
    if (expandYears && !previousOpen) {
      previousOpen = new Map();
      for (const group of groups) {
        for (const { section } of group.years) previousOpen.set(section, section.open);
      }
    }

    const matches = new Set();
    for (const { group, years } of groups) {
      const inGroup = !irg.value || group.dataset.pubGroup === irg.value;
      let groupCount = 0;
      for (const { section, count, records } of years) {
        const inYear = !year.value || section.dataset.pubYear === year.value;
        let yearCount = 0;
        for (const { article, doi, text } of records) {
          const show = inGroup && inYear && terms.every(term => text.includes(term));
          article.hidden = !show;
          if (show) {
            yearCount += 1;
            matches.add(doi);
          }
        }
        groupCount += yearCount;
        section.hidden = yearCount === 0;
        if (count) count.textContent = yearCount === 1 ? "1 paper" : yearCount + " papers";
        if (expandYears && yearCount) section.open = true;
        if (!expandYears && previousOpen) section.open = previousOpen.get(section);
      }
      group.hidden = groupCount === 0;
    }
    if (!expandYears) previousOpen = null;
    reset.hidden = !filtering;
    empty.hidden = matches.size > 0;
    status.textContent = filtering ? matches.size + " of " + allPapers.size + " publications" : initialStatus;
  }

  function revealYear(hash) {
    const match = /^#publications-(?:irg-\d+-)?(\d{4})$/.exec(hash);
    const target = match && document.getElementById(hash.slice(1));
    if (!target || !page.contains(target)) return;

    query.value = "";
    irg.value = "";
    if (year.value !== match[1]) year.value = "";
    filter();
    for (const group of groups) {
      for (const { section } of group.years) {
        if (section.dataset.pubYear === match[1]) section.open = true;
      }
    }
    target.scrollIntoView({ block: "start" });
  }

  query.addEventListener("input", filter);
  irg.addEventListener("change", filter);
  year.addEventListener("change", filter);
  reset.addEventListener("click", () => {
    query.value = "";
    irg.value = "";
    year.value = "";
    filter();
    query.focus({ preventScroll: true });
  });

  window.addEventListener("hashchange", () => revealYear(location.hash));
  page.addEventListener("click", event => {
    // A second visit to the same fragment does not fire hashchange.
    const link = event.target.closest("a[href]");
    if (link && link.getAttribute("href") === location.hash) revealYear(location.hash);
  });
  filter();
  controls.hidden = false;
  revealYear(location.hash);
})();
