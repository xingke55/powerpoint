import "./PowerpointSection.css";

const imgBg = "https://www.figma.com/api/mcp/asset/b390aace-0e59-4e98-b0df-18dafbbb965c";
const imgLogo = "https://www.figma.com/api/mcp/asset/ca856c4c-e3ad-4605-b031-83749f508cba";
const imgPpt = "https://www.figma.com/api/mcp/asset/cde686cd-1c84-45d0-9f96-4f50190e1b3e";
const imgLinkBubble = "https://www.figma.com/api/mcp/asset/97fb9afb-c71b-4f8c-bb2d-270a1a01a593";
const imgLink = "https://www.figma.com/api/mcp/asset/05ec960a-49be-4adf-84de-0a7e3a81ddde";
const imgArrowForward = "https://www.figma.com/api/mcp/asset/ddfba6e7-5b56-4723-bd7d-753b5de70e48";
const imgBrandLogo = "https://www.figma.com/api/mcp/asset/30e1a2da-9b20-4515-8c6e-0be57fb29eec";
const imgSocial1 = "https://www.figma.com/api/mcp/asset/0c25db58-84fc-4c60-a031-576bfbec1e08";
const imgSocial2 = "https://www.figma.com/api/mcp/asset/9dd4bfc7-cf3a-400f-b722-2d12c3419af1";
const imgSocial3 = "https://www.figma.com/api/mcp/asset/2a0605f6-b22b-4544-9682-3c206bd3f6aa";
const imgSocial4 = "https://www.figma.com/api/mcp/asset/d0d5f72f-13a8-44df-976d-7d1540755d19";
const imgSocial5 = "https://www.figma.com/api/mcp/asset/b5862c42-6ad8-414c-ae1b-20a9b44d87c2";

function PowerpointSection() {
  return (
    <section className="ppt-section" data-node-id="3224:854">
      <img src={imgBg} alt="" className="ppt-section__bg" />
      <div className="ppt-section__bg-mask" />

      <div className="ppt-section__content" data-node-id="3224:908">
        <h2 data-node-id="3224:910">Works perfectly in PowerPoint</h2>
        <p data-node-id="3224:911">
          No broken layouts. No weird formatting. Export to .pptx and present
          with confidence.
        </p>
      </div>

      <div className="ppt-section__badge" data-node-id="3224:912">
        <div className="ppt-glass-card">
          <img src={imgLogo} alt="" />
        </div>
        <div className="ppt-glass-card">
          <img src={imgPpt} alt="" />
        </div>
        <img src={imgLinkBubble} alt="" className="ppt-link-bubble" />
        <img src={imgLink} alt="" className="ppt-link-icon" />
      </div>

      <button className="ppt-section__cta" type="button" data-node-id="3224:933">
        <span data-node-id="3224:935">Start for free</span>
        <img src={imgArrowForward} alt="" />
      </button>

      <footer className="ppt-footer" data-node-id="3224:856">
        <div className="ppt-footer__top" data-node-id="3224:872">
          <div className="ppt-footer__brand" data-node-id="3224:884">
            <img src={imgBrandLogo} alt="" className="ppt-footer__brand-logo" />
            <span data-node-id="3224:883">okkslides</span>
          </div>

          <div className="ppt-footer__contact" data-node-id="3224:873">
            <a href="mailto:osupport@okkslides.com" data-node-id="3224:885">
              osupport@okkslides.com
            </a>
            <button type="button" data-node-id="3224:886">
              Contact Us
            </button>
          </div>

          <div className="ppt-footer__social" data-node-id="3224:887">
            <img src={imgSocial1} alt="" />
            <img src={imgSocial2} alt="" />
            <img src={imgSocial3} alt="" />
            <img src={imgSocial4} alt="" />
            <img src={imgSocial5} alt="" />
          </div>
        </div>

        <div className="ppt-footer__bottom" data-node-id="3224:901">
          <span data-node-id="3224:902">©2025 Autogent All rights reserved</span>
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
