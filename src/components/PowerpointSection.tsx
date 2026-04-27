import "./PowerpointSection.css";

function PowerpointSection() {
  return (
    <section className="ppt-section" data-node-id="3224:854">
      <div className="ppt-section__content" data-node-id="3224:908">
        <h2 data-node-id="3224:910">Works perfectly in PowerPoint</h2>
        <p data-node-id="3224:911">
          No broken layouts. No weird formatting. Export to .pptx and present
          with confidence.
        </p>
        <button className="ppt-section__cta" type="button" data-node-id="3224:933">
          <span data-node-id="3224:935">Start for free</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M8 12H16M16 12L12.8 8.8M16 12L12.8 15.2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="ppt-section__badge" data-node-id="3224:912">
        <div className="badge-half badge-half--left" />
        <div className="badge-half badge-half--right" />
      </div>

      <footer className="ppt-footer" data-node-id="3224:856">
        <div className="ppt-footer__top" data-node-id="3224:872">
          <div className="ppt-footer__brand" data-node-id="3224:884">
            <div className="ppt-footer__logo" data-node-id="3224:876" />
            <span data-node-id="3224:883">okkslides</span>
          </div>

          <div className="ppt-footer__contact" data-node-id="3224:873">
            <a href="mailto:support@okkslides.com" data-node-id="3224:885">
              support@okkslides.com
            </a>
            <button type="button" data-node-id="3224:886">
              Contact Us
            </button>
          </div>

          <div className="ppt-footer__social" data-node-id="3224:887">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="ppt-footer__bottom" data-node-id="3224:901">
          <span data-node-id="3224:902">2025 Autogent All rights reserved</span>
          <div className="ppt-footer__links" data-node-id="3224:903">
            <button type="button" data-node-id="3224:904">
              Terms of Service
            </button>
            <button type="button" data-node-id="3224:905">
              Privacy Police
            </button>
            <button type="button" data-node-id="3224:906">
              Cookie Notice
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default PowerpointSection;
