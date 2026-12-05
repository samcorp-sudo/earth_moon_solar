import { siteHeader } from "./site-header.js";
import "./style.css";
import "./exploration.css";
import "./resources.css";
import "./palette.css";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="world-shell exploration resources-page">
    ${siteHeader("guide")}
    <div class="resources-content">
      <header class="resources-hero">
        <span class="eyebrow">FIELD GUIDE · START HERE</span>
        <h1>Explore with <em>purpose.</em></h1>
        <p>A short, practical guide to navigating the atlas, comparing analog sites, and understanding what the 3D Lab can—and cannot—tell you.</p>
        <div class="resources-links">
          <a href="#globe">Explore the globe <span aria-hidden="true">↓</span></a>
          <a href="#lab">Open the 3D Lab <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section class="resources-section" id="globe" aria-labelledby="guide-globe-title">
        <div class="resources-section-heading"><h2 id="guide-globe-title">01 · Navigate the analog atlas</h2></div>
        <div class="resources-card">
          <ol class="resources-list">
            <li><strong>Move around Earth:</strong> drag the globe to rotate it; scroll to zoom on desktop or pinch on a touch screen.</li>
            <li><strong>Find an analog:</strong> select a visible map pin. The preview identifies the Earth location and its Moon or Mars target.</li>
            <li><strong>Read the field guide:</strong> choose <strong>Full site details</strong> to see why the location is useful, what a mission team can test, and where the analogy breaks down.</li>
            <li><strong>Compare carefully:</strong> the paired planetary image is a surface reference, not a local, georeferenced close-up. Similarity percentages are estimates supplied with the project—not validated measurements.</li>
            <li><strong>Return to the atlas:</strong> use the back control on the site details. The header search can find words and jump to matching site content.</li>
          </ol>
        </div>
      </section>

      <section class="resources-section" aria-labelledby="guide-touch-title">
        <div class="resources-section-heading"><h2 id="guide-touch-title">02 · Desktop, touch, and accessibility</h2></div>
        <div class="resources-card">
          <ul class="resources-list">
            <li><strong>Desktop:</strong> use the labeled globe controls and mouse wheel; keyboard users can tab through controls and activate them with Enter or Space.</li>
            <li><strong>Mobile:</strong> open <strong>Explore</strong> for page navigation. Use the on-screen view controls and drag or pinch the globe.</li>
            <li><strong>Reduced motion:</strong> the experience respects the device’s reduced-motion preference. Rotation can also be paused with the rotation control.</li>
            <li><strong>Sources:</strong> open <strong>Sources</strong> or visit <a href="/resources.html">Resources &amp; credits</a> for imagery, dataset, and license details.</li>
          </ul>
        </div>
      </section>

      <section class="resources-section" id="lab" aria-labelledby="guide-lab-title">
        <div class="resources-section-heading"><h2 id="guide-lab-title">03 · Use the Analog 3D Lab</h2></div>
        <div class="resources-card">
          <ol class="resources-list">
            <li>Open the <a href="/analog-3d.html">Analog 3D Lab</a> and select an Earth analog.</li>
            <li>Choose <strong>NASA Earth elevation</strong> or <strong>NASA Moon LOLA elevation</strong>. The Mars option displays a color surface texture and is explicitly <strong>not</strong> a Mars elevation model.</li>
            <li>Change relief scaling, then drag to orbit and scroll or pinch to zoom. Grid, wireframe, and auto-rotation are optional view aids.</li>
            <li>Optionally load a local GLB, GLTF, OBJ, STL, or PLY model. Geometry is read in your browser and is not uploaded by the Lab. Use a model you have permission to use.</li>
            <li>Review the vertex, triangle, and scale readouts. <strong>Capture</strong> downloads a PNG of the current view.</li>
          </ol>
          <p>Relief scaling is a display choice, not a change to the source measurement. The Lab’s general environment summaries are not local weather forecasts or laboratory assays.</p>
        </div>
      </section>

      <section class="resources-notice" aria-label="Scientific interpretation">
        <h2>Use analogs as test beds, not twins.</h2>
        <p>Earth sites can help teams rehearse field methods and test equipment, but terrestrial gravity, atmosphere, water, biology, and weather differ from the Moon and Mars. Check the cited sources before drawing scientific conclusions.</p>
        <div class="resources-links">
          <a href="/resources.html">Review data and credits <span aria-hidden="true">↗</span></a>
          <a href="/privacy.html">Privacy and cookies <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <footer class="resources-footer"><span>Terra Sync · Field guide</span><a href="/privacy.html">Privacy &amp; cookies</a></footer>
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
