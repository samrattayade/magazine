const grid = document.getElementById("issueGrid");
const searchInput = document.getElementById("issueSearch");
const filterButtons = document.querySelectorAll(".filter-button");
let activeFilter = "all";

function renderIssues() {
  const term = searchInput.value.trim().toLowerCase();
  const issues = (window.MAGAZINES || []).filter(issue => {
    const matchesSearch = issue.month.toLowerCase().includes(term);
    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "available" && issue.available && issue.pdf) ||
      (activeFilter === "soon" && !(issue.available && issue.pdf));
    return matchesSearch && matchesFilter;
  });

  if (!issues.length) {
    grid.innerHTML = '<p class="empty-state">No issues match your search. Try another month.</p>';
    return;
  }

  grid.innerHTML = issues.map(issue => {
    const isReady = Boolean(issue.available && issue.pdf);
    const status = isReady ? "PDF AVAILABLE" : "COMING SOON";
    const action = isReady
      ? `<a class="issue-link" href="${escapeAttribute(issue.pdf)}" target="_blank" rel="noopener">READ PDF <span>↗</span></a>`
      : '<span class="issue-link disabled" aria-label="PDF not yet available">PDF COMING SOON</span>';
    const download = isReady
      ? `<a class="issue-arrow" href="${escapeAttribute(issue.pdf)}" download aria-label="Download ${issue.month} 2027 PDF">↓</a>`
      : '<span class="issue-arrow" aria-hidden="true">·</span>';

    return `
      <article class="issue-card">
        <div class="issue-card-top">
          <span class="issue-index">ISSUE ${issue.number} / 12</span>
          <span class="issue-status ${isReady ? "available" : ""}">${status}</span>
        </div>
        <h3 class="issue-month">${issue.month} <span>2027</span></h3>
        <p class="issue-subtitle">Ideas for a brighter tomorrow.</p>
        <div class="issue-card-bottom">${action}${download}</div>
      </article>`;
  }).join("");
}

function escapeAttribute(value) {
  return String(value).replace(/[&"'<>]/g, char => ({
    "&": "&amp;", '"': "&quot;", "'": "&#39;", "<": "&lt;", ">": "&gt;"
  }[char]));
}

searchInput.addEventListener("input", renderIssues);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    renderIssues();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderIssues();
