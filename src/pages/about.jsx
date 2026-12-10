import { ContentLink, renderPage } from "../site.jsx";

renderPage("about", (
  <main id="main" className="wrap about">
    <div className="about-copy">
      <h1>Zhonghao Yang</h1>
      <p className="affiliation">Mathematics PhD student <span aria-hidden="true">·</span> University of Canterbury</p>
      <ul className="profile-links" aria-label="Online profiles">
        <li>
          <ContentLink href="https://github.com/yang-zhonghao" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M12 .75C5.79.75.75 5.79.75 12c0 4.97 3.22 9.19 7.69 10.68.56.1.77-.24.77-.54 0-.27-.01-1.16-.02-2.11-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .3.2.65.77.54A11.25 11.25 0 0 0 23.25 12C23.25 5.79 18.21.75 12 .75Z"/>
            </svg>
          </ContentLink>
        </li>
        <li>
          <ContentLink href="https://www.linkedin.com/in/zhonghaoyang/" aria-label="LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M20.5 1.5h-17a2 2 0 0 0-2 2v17a2 2 0 0 0 2 2h17a2 2 0 0 0 2-2v-17a2 2 0 0 0-2-2ZM7.8 19H4.7V9h3.1v10ZM6.25 7.64a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM19.3 19h-3.1v-4.85c0-1.16-.02-2.65-1.61-2.65-1.61 0-1.86 1.26-1.86 2.57V19H9.63V9h2.98v1.37h.04a3.26 3.26 0 0 1 2.93-1.61c3.14 0 3.72 2.07 3.72 4.76V19Z"/>
            </svg>
          </ContentLink>
        </li>
      </ul>

      <div className="bio">
        <p>My research focuses on Bayesian optimal experimental design for inverse problems, particularly parameter estimation and filtering in stochastic systems.</p>
        <p>I am supervised by <ContentLink href="https://profiles.canterbury.ac.nz/philipp-wacker">Philipp Wacker</ContentLink> and <ContentLink href="https://profiles.canterbury.ac.nz/elena-moltchanova">Elena Moltchanova</ContentLink>.</p>
        <h2>Research interests</h2>
        <ul>
          <li>Bayesian statistics</li>
          <li>Optimal experimental design</li>
          <li>Stochastic processes</li>
          <li>Bayesian filtering and data assimilation</li>
        </ul>
      </div>
    </div>
    <div className="portrait">
      <img src="/UC_good.jpg" alt="Zhonghao Yang" width="960" height="1490" />
    </div>
  </main>
));
