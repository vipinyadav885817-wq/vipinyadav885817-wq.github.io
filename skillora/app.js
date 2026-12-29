const roadDetails = [
  "Begin with safe computer use, system parts and operating systems. Your first wins come from knowing your tools.",
  "Practice turning information into useful work: clear documents, thoughtful spreadsheets, presentations and structured data.",
  "Learn to make things people can use. Start with web basics, add JavaScript, then choose Python or Java for your elective.",
  "Connect your skills to real systems. Learn networking, data protection, cloud concepts and ethical security with permission."
];
document.querySelectorAll(".road-card").forEach((card, index) => card.addEventListener("click", () => {
  document.querySelectorAll(".road-card").forEach(item => item.classList.remove("selected"));
  card.classList.add("selected");
  const detail = document.querySelector("#road-detail-text");
  detail.textContent = roadDetails[index];
  detail.classList.remove("fade-in"); void detail.offsetWidth; detail.classList.add("fade-in");
}));

const projectButtons = [...document.querySelectorAll(".complete-button")];
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem("skillora-projects") || "[]")); } catch {}
function updateProgress() {
  projectButtons.forEach(button => {
    const done = completed.has(button.dataset.project);
    button.classList.toggle("done", done);
    button.querySelector(".complete-button span:last-child").textContent = done ? "Completed · undo" : "Mark as complete";
  });
  document.querySelector("#completed-count").textContent = completed.size;
  document.querySelector("#overall-progress-bar").style.width = `${completed.size / projectButtons.length * 100}%`;
  try { localStorage.setItem("skillora-projects", JSON.stringify([...completed])); } catch {}
}
projectButtons.forEach(button => button.addEventListener("click", () => {
  completed.has(button.dataset.project) ? completed.delete(button.dataset.project) : completed.add(button.dataset.project);
  updateProgress();
}));
updateProgress();

const quizFeedback = document.querySelector(".quiz-feedback");
document.querySelectorAll(".quiz-options button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".quiz-options button").forEach(option => option.classList.remove("correct", "incorrect"));
  const right = button.dataset.answer === "right";
  button.classList.add(right ? "correct" : "incorrect");
  quizFeedback.textContent = right
    ? "Exactly. Passive recon uses publicly available information without directly interacting with the system. Keep your research within an approved scope."
    : "Not quite. Think about gathering public information without directly probing a system. Try another choice.";
}));

const search = document.querySelector("#resource-search");
const resourceCards = [...document.querySelectorAll(".resource-card")];
search.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  resourceCards.forEach(card => {
    const match = !query || `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  document.querySelector(".no-results").hidden = visible > 0;
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); search.focus(); }
  if (event.key === "Escape") { search.blur(); }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false");
}));

