const root = document.getElementById("root");
const navbar = document.getElementById("navbar");

const portfolioData = {
  name: "Himanshu Rajvashi",
  role: "B.Tech Student | Web Developer",
  about: "I love creating stylish websites and learning new technologies.",
  skills: ["HTML", "CSS", "JavaScript", "Problem Solving"],
  projects: [
    "Romantic Proposal Website",
    "Crush Impress Website",
    "Personal Portfolio"
  ]
};

function createNavbar() {
  navbar.innerHTML = `
    <button onclick="scrollToSection('about')">About</button>
    <button onclick="scrollToSection('skills')">Skills</button>
    <button onclick="scrollToSection('projects')">Projects</button>
  `;
}

function createSection(id, title, content) {
  return `
    <section id="${id}">
      <div class="card">
        <h2>${title}</h2>
        ${content}
      </div>
    </section>
  `;
}

function renderPortfolio() {
  root.innerHTML = `
    <section>
      <h1>Hi, I'm <span style="color:#00f5ff">${portfolioData.name}</span></h1>
      <p>${portfolioData.role}</p>
    </section>

    ${createSection("about","About Me", `<p>${portfolioData.about}</p>`)}
    ${createSection("skills","Skills", `<p>${portfolioData.skills.join(" | ")}</p>`)}
    ${createSection("projects","Projects", `<p>${portfolioData.projects.join("<br>")}</p>`)}
  `;

  revealOnScroll();
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function revealOnScroll() {
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));
}

createNavbar();
renderPortfolio();