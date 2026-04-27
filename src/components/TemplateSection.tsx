import "./TemplateSection.css";

function TemplateSection() {
  return (
    <section className="template-section" data-node-id="3224:490">
      <div className="template-section__visual" data-node-id="3224:491">
        <div className="template-bg-rings" />

        <div className="template-upload-card template-upload-card--back" data-node-id="3224:506">
          <div className="template-upload-card__row">
            <div className="template-file-icon" />
            <span>Presentation title.pptx</span>
            <span className="template-close">x</span>
          </div>
          <p>Untitled Presentation Project Document Title Untitled Presentati...</p>
        </div>

        <div className="template-upload-card" data-node-id="3224:516">
          <div className="template-upload-card__row">
            <div className="template-file-icon" />
            <span>Presentation title.pptx</span>
            <span className="template-close">x</span>
          </div>
          <p>Untitled Presentation Project Document Title Untitled Presentati...</p>
        </div>

        <div className="template-center-logo">K</div>

        <div className="template-pill template-pill--style">
          <span className="dot icon-style" />
          <span>Style</span>
        </div>
        <div className="template-pill template-pill--color">
          <span className="dot icon-color" />
          <span>Color</span>
        </div>
        <div className="template-pill template-pill--font">
          <span className="dot icon-font" />
          <span>Font</span>
        </div>
        <div className="template-pill template-pill--layout">
          <span className="dot icon-layout" />
          <span>Layout</span>
        </div>

        <div className="template-arrow" />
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

          <button className="template-section__cta" type="button" data-node-id="3224:585">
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
