import "./TemplateSection.css";
import bgkimg from "../assets/pic/image.png";
const imgGroup2085662447 =
  "https://www.figma.com/api/mcp/asset/f8664fd1-c732-4656-8891-633a19cf7b91";
const imgNote =
  "https://www.figma.com/api/mcp/asset/eb1fa573-154c-46c0-85df-762ddbeeef99";
const imgClose =
  "https://www.figma.com/api/mcp/asset/2dedc5e1-2220-4c76-885a-cf7ffbbe8db5";
const imgNote1 =
  "https://www.figma.com/api/mcp/asset/99dfa120-901f-4ae5-913c-2efb7ec2b400";
const imgClose1 =
  "https://www.figma.com/api/mcp/asset/3a00ff5f-6bc9-4708-8a55-521208f046b1";

const imgStyleIcon =
  "https://www.figma.com/api/mcp/asset/78a36302-af26-4ce0-8e0c-e9a5dc3fd047";
const imgColorIcon =
  "https://www.figma.com/api/mcp/asset/1a741a6c-b135-4c17-b35b-eb47ec08b560";
const imgFontIcon =
  "https://www.figma.com/api/mcp/asset/9c57ff56-4ce4-42d9-b3dc-363e4f4e4033";
const imgLayoutIcon =
  "https://www.figma.com/api/mcp/asset/e170b4c0-2c40-4c75-a254-90e4e43df4ad";
const imgArrow =
  "https://www.figma.com/api/mcp/asset/b6750793-6a46-4ccf-8c76-24ce1cb3a74c";

function TemplateSection() {
  return (
    <section className="template-section" data-node-id="3224:490">
      <div className="template-section__visual" data-node-id="3224:491">
        <img
          src={imgGroup2085662447}
          alt=""
          className="template-shadow-group"
        />

        <div
          className="template-upload-card template-upload-card--back"
          data-node-id="3224:506"
        >
          <div className="template-upload-card__row">
            <div className="template-file-icon template-file-icon--back">
              <img src={imgNote} alt="" />
            </div>
            <span>Presentation title.pptx</span>
            <img src={imgClose} alt="" className="template-close" />
          </div>
          <p>
            Untitled Presentation Project Document Title Untitled Presentati...
          </p>
        </div>

        <div className="template-upload-card" data-node-id="3224:516">
          <div className="template-upload-card__row">
            <div className="template-file-icon">
              <img src={imgNote1} alt="" />
            </div>
            <span>Presentation title.pptx</span>
            <img src={imgClose1} alt="" className="template-close" />
          </div>
          <p>
            Untitled Presentation Project Document Title Untitled Presentati...
          </p>
        </div>

        <div className="template-center-logo">
          <img src={bgkimg} alt="" />
        </div>

        <div className="template-pill template-pill--style">
          <img src={imgStyleIcon} alt="" />
          <span>Style</span>
        </div>
        <div className="template-pill template-pill--color">
          <img src={imgColorIcon} alt="" />
          <span>Color</span>
        </div>
        <div className="template-pill template-pill--font">
          <img src={imgFontIcon} alt="" />
          <span>Font</span>
        </div>
        <div className="template-pill template-pill--layout">
          <img src={imgLayoutIcon} alt="" />
          <span>Layout</span>
        </div>

        <div className="template-blur-chip template-blur-chip--top-left" />
        <div className="template-blur-chip template-blur-chip--top-right" />
        <div className="template-blur-chip template-blur-chip--bottom-left" />

        <img src={imgArrow} alt="" className="template-arrow" />
      </div>

      <div className="template-section__content" data-node-id="3224:564">
        <div className="template-section__header" data-node-id="3224:565">
          <h2 data-node-id="3224:566">Built from your templates</h2>
          <p data-node-id="3224:567">
            Upload your pptx template once. okslides generates every future
            presentation in your exact style - fonts, colors, layouts, all
            consistent.
          </p>
        </div>

        <div className="template-section__body" data-node-id="3224:568">
          <ul data-node-id="3224:569">
            <li data-node-id="3224:570">
              <span className="check">✓</span>
              <span>Upload any .pptx template and learn its style</span>
            </li>
            <li data-node-id="3224:575">
              <span className="check">✓</span>
              <span>New presentations follow your template automatically</span>
            </li>
            <li data-node-id="3224:580">
              <span className="check">✓</span>
              <span>Choose from your template library</span>
            </li>
          </ul>

          <button
            className="template-section__cta"
            type="button"
            data-node-id="3224:585"
          >
            <span>Upload Template</span>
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
      </div>
    </section>
  );
}

export default TemplateSection;
