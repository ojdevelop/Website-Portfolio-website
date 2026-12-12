const projects = [
  {
    slug: "flight-local",
    title: "Flight Local (B2B Travel Solution)",
    category: "Web Development",
    type: "web",
    description: "A B2B travel solution for ticketing, visas, hotels and holiday packages.",
    technologies: "React · Material UI · GraphQL",
    image: "flight-local.jpg",
    detail: "A travel and tourism experience bringing ticketing, visa services, holiday plans, tours and hotel options together in one digital platform.",
    client: "Saimon Global",
    tools: "React · Material UI · GraphQL",
    url: "https://flightlocal.com/",
    screenshots: ["flight-detail.jpg"]
  },
  {
    slug: "ai-lab-granada",
    title: "AI Lab Initiative",
    category: "Web Development",
    type: "web",
    description: "A digital presence for a technology and artificial intelligence initiative.",
    image: "ai-lab.jpg",
    detail: "A digital home for an initiative bringing together talent, advanced technology and startup participation across health, industry and education.",
    url: "https://tamalsen.dev/project/ai-lab-granada/"
  },
  {
    slug: "tryotel-cross-platform-travel-app",
    title: "Tryotel – Cross-Platform Travel App",
    category: "Mobile App",
    type: "mobile",
    description: "A cross-platform travel app designed to make booking and travel easier.",
    technologies: "Flutter · BLoC · Clean architecture",
    image: "tryotel-app.jpg",
    detail: "A cross-platform mobile travel experience designed to make searching and booking easier for travelers.",
    client: "Saimon Global",
    tools: "Flutter · BLoC · Clean architecture",
    url: "https://tryo.tel/app",
    screenshots: ["tryotel-app-detail.jpg"]
  },
  {
    slug: "khora-urban-thinkers",
    title: "Khora – Urban Thinkers Consulting Firm",
    category: "Web Development",
    type: "web",
    description: "A website for a creative consultancy working on sustainable urban challenges.",
    image: "khora.jpg",
    detail: "A people-centered digital presence for a consultancy working across urban planning, environment, technology and sustainable city solutions.",
    url: "https://khoraurbanthinkers.es/en/home-en/",
    screenshots: ["khora-detail.jpg"]
  },
  {
    slug: "tapy",
    title: "Tapy – Download. Connect. Unlock.",
    category: "Web Development",
    type: "web",
    description: "A digital platform connecting customers and businesses through customized Taps.",
    image: "tapy.jpg",
    detail: "A customer-engagement platform built around customized taps and marketing promotions.",
    url: "https://tapy.co/"
  },
  {
    slug: "walkerip",
    title: "Walker IP Pty Ltd",
    category: "Web Development",
    type: "web",
    description: "A website for an innovative intellectual property firm.",
    image: "walkerip.jpg",
    detail: "A polished web presence for an intellectual property firm focused on long-term client success and strategic thinking.",
    client: "Neon Collective",
    credits: "Design: Neon Collective",
    url: "https://www.walkerip.com/"
  },
  {
    slug: "tryotel-web-b2c",
    title: "Tryotel Web (B2C)",
    category: "Web Development",
    type: "web",
    description: "A travel booking web experience for cross-platform users.",
    image: "tryotel-web.jpg",
    detail: "A consumer-facing travel web experience designed to make flight discovery and booking easier.",
    client: "Saimon Global",
    url: "https://dev.tryotel.com/",
    screenshots: ["tryotel-web-detail.jpg"]
  },
  {
    slug: "kananaskis-nordic-spa-website",
    title: "Nordic Spa Website",
    category: "Web Development",
    type: "web",
    description: "A website for a nature-inspired wellness and Nordic spa experience.",
    image: "kananaskis.jpg",
    detail: "An atmospheric website introducing a restorative wellness destination and its treatments.",
    client: "Beks Marketing",
    url: "https://knordicspa.com/"
  },
  {
    slug: "a-higher-thought",
    title: "A Higher Thought",
    category: "Web Development",
    type: "web",
    description: "A platform for sharing short, uplifting and inspirational videos.",
    image: "higher-thought.jpg",
    detail: "A platform for sharing short inspirational videos and bringing more appreciation, love and hope to the global conversation.",
    url: "https://tamalsen.dev/project/a-higher-thought/",
    screenshots: ["higher-detail.jpg"]
  }
];

const portfolioPath = "assets/portfolio/";
const homeView = document.querySelector("#home-view");
const detailView = document.querySelector("#detail-view");
const footer = document.querySelector(".site-footer");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

function projectLink(project) {
  return `?project=${encodeURIComponent(project.slug)}`;
}

function renderCards(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.type === filter);
  document.querySelector("#project-grid").innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card">
      <a class="project-image" href="${projectLink(project)}" aria-label="View ${project.title} project details">
        <img src="${portfolioPath}${project.image}" alt="${project.title} project preview" loading="lazy">
        <span class="image-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="project-meta"><span>${project.category}</span><span>${String(projects.indexOf(project) + 1).padStart(2, "0")}</span></div>
      <h3><a href="${projectLink(project)}">${project.title}</a></h3>
      <p>${project.description}</p>
      ${project.technologies ? `<p class="project-details">${project.technologies}</p>` : ""}
      <a class="text-link" href="${projectLink(project)}">View project <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
}

function projectMeta(project) {
  const items = [
    project.client && ["CLIENT", project.client],
    project.tools && ["TOOLS & TECHNOLOGIES", project.tools],
    project.credits && ["CREDITS", project.credits],
    ["STATUS", "OjdevTech concept reference"]
  ].filter(Boolean);

  return items.map(([label, value]) => `
    <div><span>${label}</span><strong>${value}</strong></div>
  `).join("");
}

function showProject(project) {
  const index = projects.indexOf(project);
  const nextProject = projects[(index + 1) % projects.length];
  const screenshots = (project.screenshots || []).map((image, number) => `
    <img class="detail-screenshot" src="${portfolioPath}${image}" alt="${project.title} project screenshot" loading="lazy">
  `).join("");

  homeView.hidden = true;
  footer.hidden = true;
  detailView.hidden = false;
  detailView.innerHTML = `
    <div class="detail-wrap">
      <a class="detail-back" href="#work" data-home-anchor="work"><span aria-hidden="true">←</span> Back to work</a>
      <header class="detail-heading">
        <p class="detail-category">${project.category} <span>/ OJDEVTECH REFERENCE</span></p>
        <h1>${project.title}.</h1>
        <p class="breadcrumb"><a href="#home" data-home-anchor="home">Home</a> / Portfolio / ${project.title}</p>
      </header>
      <section class="detail-overview">
        <div>
          <p class="detail-label">THE PROJECT</p>
          <p>${project.detail}</p>
          <p class="detail-source">A curated visual reference from the OjdevTech archive. Explore the project design below.</p>
          <a class="button" href="${project.url}" target="_blank" rel="noreferrer">Open Project <span aria-hidden="true">↗</span></a>
        </div>
        <div class="detail-meta">${projectMeta(project)}</div>
      </section>
      <img class="detail-cover" src="${portfolioPath}${project.image}" alt="${project.title} project cover">
      ${screenshots}
      <section class="next-project">
        <div><span>NEXT PROJECT</span><h2>${nextProject.title}</h2></div>
        <a href="${projectLink(nextProject)}" aria-label="View next project: ${nextProject.title}">↗</a>
      </section>
      <footer class="detail-footer">
        <a class="wordmark" href="#home" data-home-anchor="home">OjdevTech<span>._</span></a>
        <p>© 2026 OjdevTech. Built with care.</p>
        <a class="back-top" href="#work" data-home-anchor="work">ALL PROJECTS <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  `;
  document.title = `${project.title} — OjdevTech`;
  window.scrollTo(0, 0);
}

function showHome(anchor = "") {
  homeView.hidden = false;
  detailView.hidden = true;
  footer.hidden = false;
  document.title = "OjdevTech — Digital Products, Websites & Apps";
  if (location.search) {
    history.pushState({}, "", `${location.pathname}${anchor ? `#${anchor}` : ""}`);
  } else if (anchor) {
    history.pushState({}, "", `#${anchor}`);
  }
  closeMenu();
  if (anchor) {
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" }));
  } else {
    window.scrollTo(0, 0);
  }
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  mainNav.classList.remove("open");
}

renderCards();
document.querySelectorAll(".filter-bar button").forEach(button => {
  button.addEventListener("click", () => {
    const activeButton = document.querySelector(".filter-bar button.active");
    activeButton?.classList.remove("active");
    activeButton?.setAttribute("aria-pressed", "false");
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderCards(button.dataset.filter);
  });
});

document.addEventListener("click", event => {
  const anchor = event.target.closest("[data-home-anchor]");
  if (anchor && homeView.hidden) {
    event.preventDefault();
    showHome(anchor.dataset.homeAnchor);
    return;
  }
  if (event.target.closest("#main-nav a")) closeMenu();
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
  mainNav.classList.toggle("open", !expanded);
});

window.addEventListener("popstate", () => {
  const slug = new URLSearchParams(location.search).get("project");
  const project = projects.find(item => item.slug === slug);
  if (project) showProject(project);
  else showHome();
});

const requestedProject = new URLSearchParams(location.search).get("project");
const selectedProject = projects.find(project => project.slug === requestedProject);
if (selectedProject) showProject(selectedProject);
else if (requestedProject) showHome();
