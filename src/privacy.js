import { siteHeader } from "./site-header.js";
import "./style.css";
import "./exploration.css";
import "./resources.css";
import "./palette.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="world-shell exploration resources-page">
    ${siteHeader("privacy")}
    <div class="resources-content">
      <header class="resources-hero">
        <span class="eyebrow">YOUR DATA · PLAIN LANGUAGE</span>
        <h1>Privacy &amp; <em>cookies.</em></h1>
        <p>What this website stores, what it does not, and what changes if you choose to subscribe.</p>
      </header>

      <section class="resources-section" aria-labelledby="privacy-cookies-title">
        <div class="resources-section-heading"><h2 id="privacy-cookies-title">Cookies and browser storage</h2></div>
        <div class="resources-card">
          <p><strong>This website does not set or read cookies for analytics, advertising, or login.</strong> It does not include an analytics or advertising tracker in the application code.</p>
          <p>For a short visual transition between the retained Moon and Solar pages, the site may temporarily store a screenshot and scene state in the browser’s <code>sessionStorage</code>. This is not a cookie, is scoped to the current browser tab, and is removed when the destination page reads it. It expires from use after 30 seconds; closing the tab clears session storage.</p>
          <p>If browser storage is disabled, the transition effect may be skipped. The page navigation still works.</p>
        </div>
      </section>

      <section class="resources-section" aria-labelledby="privacy-data-title">
        <div class="resources-section-heading"><h2 id="privacy-data-title">Information the site handles</h2></div>
        <div class="resources-card">
          <ul class="resources-list">
            <li><strong>Browsing and exploration:</strong> globe interaction, searches, model analysis, and locally selected 3D files are handled in your browser. The 3D Lab does not upload selected model files.</li>
            <li><strong>Bundled content:</strong> maps, textures, fonts, star data, and orbital data are served as site assets. The interactive experience does not need an account or scientific API key.</li>
            <li><strong>Hosting logs:</strong> the website host may receive ordinary technical request information, such as IP address, requested URL, timestamp, and browser details, to deliver and secure the site. Log retention and processing depend on the hosting provider.</li>
            <li><strong>External links:</strong> when you choose to open an external source or creator link, that destination may receive connection data under its own privacy policy. External links are not embedded trackers.</li>
          </ul>
        </div>
      </section>

      <section class="resources-section" aria-labelledby="privacy-subscription-title">
        <div class="resources-section-heading"><h2 id="privacy-subscription-title">Optional email updates</h2></div>
        <div class="resources-card">
          <p>Email subscriptions are disabled unless the site operator configures <code>VITE_SUBSCRIPTION_ENDPOINT</code>. If enabled and you submit the form, your email address and the topic <code>data-updates</code> are sent to that configured HTTPS service. The service and its operator process the request under their own privacy terms.</p>
          <p>The website code does not define the endpoint operator’s retention, deletion, or confirmation practices. Review the service’s privacy notice before subscribing, and contact the site operator using the details provided with the deployment if you need to manage a subscription.</p>
        </div>
      </section>

      <section class="resources-section" aria-labelledby="privacy-choices-title">
        <div class="resources-section-heading"><h2 id="privacy-choices-title">Your choices</h2></div>
        <div class="resources-card">
          <ul class="resources-list">
            <li>Use browser settings to clear or block site storage. Blocking storage may disable the optional page-transition effect.</li>
            <li>Do not submit an email address if you do not want it sent to the configured subscription service.</li>
            <li>Use the site without uploading a model; uploaded files stay local to the browser session unless you independently share them.</li>
          </ul>
          <p>This page describes the current application behavior. Hosting, subscription providers, and applicable privacy requirements can vary by deployment. It is not legal advice.</p>
        </div>
      </section>

      <div class="resources-links">
        <a href="/guide.html">Read the field guide <span aria-hidden="true">↗</span></a>
        <a href="/resources.html">View sources and credits <span aria-hidden="true">↗</span></a>
      </div>
      <footer class="resources-footer"><span>Privacy &amp; cookies · Updated December 2026</span><a href="/about.html">About Terra Sync</a></footer>
    </div>
    <dialog class="ex-dialog">
      <button class="ex-close" aria-label="Close sources">✕</button>
      <h2>Sources and credits.</h2>
      <p>Find attribution, data sources, copyrights, and license terms on the Resources page.</p>
      <p><a href="/resources.html">Open resources ↗</a></p>
    </dialog>
  </main>
`;

document.querySelector("#nav-science").onclick = () =>
  document.querySelector(".ex-dialog").showModal();
document.querySelector(".ex-dialog .ex-close").onclick = () =>
  document.querySelector(".ex-dialog").close();
