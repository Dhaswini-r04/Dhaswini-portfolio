// Add your real GitHub repository and deployed website URLs here after publishing.
const projectLinks = {
  skillsync: { github: "", live: "" },
  "guvi-shop": { github: "", live: "" },
  orbit: { github: "", live: "" }
};

document.querySelectorAll(".repo-link, .live-link").forEach(link => {
  const project = projectLinks[link.dataset.project];
  const url = link.classList.contains("repo-link") ? project?.github : project?.live;
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your published project URL in project-links.js to activate this link.");
    });
  }
});