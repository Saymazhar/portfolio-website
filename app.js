const portfolio = window.portfolioContent || {};
document.documentElement.classList.add("js-motion");
document.title = `${portfolio.name || "Mazhar"} — ${portfolio.title || "AI/ML Engineer"}`;
document.getElementById("year").textContent = new Date().getFullYear();

const experienceList = document.getElementById("experience-list");
experienceList.innerHTML = (portfolio.experience || []).map((job, index) => `
  <article class="timeline-item ${index === 0 ? "current-role" : ""}">
    <div class="timeline-rail"><span class="timeline-dot"></span><span class="timeline-line"></span></div>
    <div class="timeline-content">
      <div class="timeline-top"><div><p class="timeline-date">${escapeHTML(job.period)}${index === 0 ? ' <span class="current-pill">CURRENT</span>' : ""}</p><h3>${escapeHTML(job.company)}</h3><p class="job-location">${escapeHTML(job.location)}</p></div><span class="company-mark">${escapeHTML(job.mark)}</span></div>
      <div class="role-line"><strong>${escapeHTML(job.role)}</strong><span>${escapeHTML(job.short)}</span></div>
      <div class="experience-projects">${(job.projects || []).map((project, projectIndex) => `<article class="experience-project"><div class="experience-project-title"><span>${String(projectIndex + 1).padStart(2, "0")}</span><h4>${escapeHTML(project.name)}</h4></div><p class="experience-problem"><strong>Problem:</strong> ${escapeHTML(project.problem)}</p><p class="experience-solution"><strong>What I built:</strong> ${escapeHTML(project.solution)}</p><div class="experience-tags">${(project.stack || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div></article>`).join("")}</div>
    </div>
  </article>`).join("");

document.getElementById("education-list").innerHTML = (portfolio.education || []).map((education) => `
  <article class="education-card"><div class="education-top"><span class="education-mark">${escapeHTML(education.mark)}</span><span class="education-period">${escapeHTML(education.period)}</span></div><p class="education-short">${escapeHTML(education.short)}</p><h3>${escapeHTML(education.institution)}</h3><p class="education-degree">${escapeHTML(education.degree)}</p><div class="education-score"><span>${escapeHTML(education.scoreLabel)}</span><strong>${escapeHTML(education.score)}</strong></div></article>`).join("");

document.getElementById("skills-list").innerHTML = (portfolio.skills || []).map((group) => `
  <article class="skill-card"><div class="skill-card-head"><span class="skill-category-icon">${escapeHTML(group.icon)}</span><h3>${escapeHTML(group.title)}</h3></div><div class="skill-card-body"><div class="skill-tags">${(group.items || []).map((skill) => `<span>${escapeHTML(skill)}</span>`).join("")}</div><div class="skill-illustration"><img src="${safeImage(group.image)}" alt="${escapeHTML(group.title)} illustration" loading="lazy"></div></div></article>`).join("");

renderProjects("personal-project-list", "personal-project-count", portfolio.personalProjects || [], "PERSONAL BUILDS");

document.querySelectorAll(".skill-card, .education-card, .timeline-item").forEach((node, index) => {
  node.classList.add("reveal");
  node.style.setProperty("--reveal-index", Math.min(index % 6, 5));
});
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function safeExternal(value) { return /^https:\/\//i.test(String(value || "")) ? escapeHTML(value) : "#projects"; }
function safeImage(value) { return /^assets\/[a-z0-9-]+\.svg$/i.test(String(value || "")) ? escapeHTML(value) : "assets/youtube-genai.svg"; }
function slug(value) { return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function renderProjects(listId, countId, projects, label) {
  if (countId) document.getElementById(countId).textContent = `${String(projects.length).padStart(2, "0")} ${label}`;
  document.getElementById(listId).innerHTML = projects.map((project, index) => `
    <article class="project-card reveal" style="--reveal-index:${Math.min(index % 4, 3)}"><div class="project-visual"><img src="${safeImage(project.image)}" alt="${escapeHTML(project.imageAlt || project.name)}" loading="lazy"><span class="visual-index">${escapeHTML(project.number)}</span></div><div class="project-info"><div class="project-meta"><span>${escapeHTML(project.category)}</span><span>${escapeHTML(project.number)} / ${String(projects.length).padStart(2, "0")}</span></div><h3>${escapeHTML(project.name)}</h3><div class="project-problem"><span>THE PROBLEM</span><strong>${escapeHTML(project.problem || "")}</strong></div><p>${escapeHTML(project.description)}</p><div class="project-tags">${(project.stack || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>${project.link ? `<a class="project-link" href="${safeExternal(project.link)}" target="_blank" rel="noreferrer">${escapeHTML(project.linkLabel || "VIEW PROJECT")} <span aria-hidden="true">↗</span></a>` : ""}</div></article>`).join("");
}
