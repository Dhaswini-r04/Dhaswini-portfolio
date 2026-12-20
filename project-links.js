const projectLinks = {
  skillsync: {
    github: "https://github.com/Dhaswini-r04/SkillSync_MERN_Project",
    live: ""
  },

  "guvi-shop": {
    github: "https://github.com/Dhaswini-r04/GUVI_Shop_FullStack_Project",
    live: ""
  },

  orbit: {
    github: "https://github.com/Dhaswini-r04/Social_Media_Application_Orbit",
    live: ""
  }
};

document.querySelectorAll(".repo-link, .live-link").forEach(link => {
  const project = projectLinks[link.dataset.project];
  const url = link.classList.contains("repo-link")
    ? project?.github
    : project?.live;

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Live demo coming soon!");
    });
  }
});