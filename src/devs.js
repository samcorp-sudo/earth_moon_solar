import { siteHeader } from "./site-header.js";
import "./style.css";
import "./exploration.css";
import "./devs.css";
import "./palette.css";

const app = document.querySelector("#app");

const team = [
  { name: "Jacken James B. Bongao", role: "Team Leader & Developer", initials: "JB" },
  { name: "Angelito Nicolas Jr.", role: "Data Analyst & Researcher", initials: "AN" },
  { name: "Matt David Abing", role: "Tech Support & Researcher", initials: "MA" },
  { name: "First Eman Roxas", role: "UI & UX Artist & Presenter", initials: "FR" },
  { name: "Shedrick Ross Oclarit", role: "Creative Ideator & Project Manager", initials: "SO" },
];

const [lead, ...members] = team;

const memberCard = ({ name, role, initials }, index, extraClass = "") => `
  <article class="devs-profile devs-member ${extraClass}">
    <div class="devs-profile-top">
      <span>CREW ${String(index + 1).padStart(2, "0")}</span>
      <span class="devs-status"><i></i> ACTIVE</span>
    </div>
    <div class="devs-monogram" aria-hidden="true">${initials}</div>
    <h2>${name}</h2>
    <p>${role}</p>
  </article>
`;

app.innerHTML = `
  <main class="world-shell exploration devs-page">
    <div class="devs-atmosphere" aria-hidden="true"><span></span><span></span></div>
    ${siteHeader("devs")}
    <div class="devs-content">
      <section class="devs-hero" aria-labelledby="devs-title">
        <div class="devs-intro">
          <span class="devs-eyebrow">TALA VOYAGER 3 · PROJECT CREW</span>
          <h1 id="devs-title">The people behind<br /><em>the mission.</em></h1>
          <p>We turn planetary research into an interactive Earth-analog experience—connecting field science, space exploration, and accessible web storytelling.</p>
          <a class="devs-primary-action" href="/">Explore the atlas <span aria-hidden="true">↗</span></a>
        </div>
        <aside class="devs-mission-stats" aria-label="Project overview">
          <div><strong>05</strong><span>Crew members</span></div>
          <div><strong>09</strong><span>Analog sites</span></div>
          <div><strong>02</strong><span>Planetary targets</span></div>
        </aside>
      </section>

      <section class="devs-section" aria-labelledby="devs-team-title">
        <div class="devs-section-heading">
          <div>
            <span class="devs-eyebrow">MISSION CREW</span>
            <h2 id="devs-team-title">Meet the team</h2>
          </div>
          <p>One project. One shared direction.</p>
        </div>
        <div class="devs-team-grid" aria-label="Tala Voyager 3 team">
          ${memberCard(lead, 0, "devs-member-lead")}
          ${members.map((member, index) => memberCard(member, index + 1)).join("")}
        </div>
      </section>

      <section class="devs-section" aria-labelledby="devs-build-title">
        <div class="devs-section-heading">
          <div>
            <span class="devs-eyebrow">HOW WE BUILT IT</span>
            <h2 id="devs-build-title">Three parts. One experience.</h2>
          </div>
        </div>
        <div class="devs-principles">
          <article>
            <span>01</span>
            <h3>Planetary context</h3>
            <p>We compare Earth locations with lunar and Martian environments while keeping the limits of each analogy clear.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Research-led design</h3>
            <p>Data, mission goals, and sources guide the interface instead of letting decoration compete with discovery.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Built for exploration</h3>
            <p>The experience works across desktop and mobile with globe controls and accessible site details.</p>
          </article>
        </div>
      </section>

      <footer class="devs-footer">
        <span>Tala Voyager 3</span>
        <span>Earth · Moon · Mars</span>
      </footer>
    </div>
    <dialog class="ex-dialog">
      <button class="ex-close" aria-label="Close sources">✕</button>
      <h2>Behind the project.</h2>
      <p>Research sources, imagery terms, and data credits are available on the Resources page.</p>
      <p><a href="/resources.html">Open resources ↗</a></p>
    </dialog>
  </main>
`;

document.querySelector("#nav-science").onclick = () =>
  document.querySelector(".ex-dialog").showModal();
document.querySelector(".ex-dialog .ex-close").onclick = () =>
  document.querySelector(".ex-dialog").close();

const devsPage = document.querySelector(".devs-page");
let scrollbarTimer;
devsPage.addEventListener(
  "scroll",
  () => {
    devsPage.classList.add("is-scrolling");
    clearTimeout(scrollbarTimer);
    scrollbarTimer = setTimeout(() => {
      devsPage.classList.remove("is-scrolling");
    }, 800);
  },
  { passive: true },
);
