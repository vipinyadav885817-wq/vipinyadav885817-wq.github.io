const query = document.querySelector("#study-search");
const modules = [...document.querySelectorAll(".module-row")];
const topics = [...document.querySelectorAll(".cyber-topic")];
const groups = [...document.querySelectorAll(".study-group")];
const count = document.querySelector("#study-result-count");
function filterStudyGuide() {
  const term = query.value.trim().toLowerCase();
  let found = 0;
  for (const item of [...modules, ...topics]) {
    const haystack = `${item.dataset.search} ${item.innerText}`.toLowerCase();
    const match = !term || haystack.includes(term);
    item.hidden = !match;
    if (match && term) found++;
  }
  for (const group of groups) {
    const hasResult = [...group.querySelectorAll(".module-row")].some(item => !item.hidden);
    group.hidden = Boolean(term) && !hasResult;
    if (term && hasResult) group.open = true;
  }
  count.textContent = term ? `${found} matching topic${found === 1 ? "" : "s"}` : "Showing all course topics";
}
query.addEventListener("input", filterStudyGuide);
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); query.focus(); }
  if (event.key === "Escape") { query.value = ""; filterStudyGuide(); query.blur(); }
});
document.querySelectorAll(".study-group").forEach(group => {
  group.addEventListener("toggle", () => {
    const icon = group.querySelector(".group-toggle");
    icon.textContent = group.open ? "−" : "+";
  });
});

