import "./RefreshSlidesSection.css";

function RefreshSlidesSection() {
  return (
    <section className="refresh-section" data-node-id="3224:590">
      <div className="refresh-section__hero" data-node-id="3224:591">
        <div className="refresh-section__hero-text" data-node-id="3224:592">
          <h2 data-node-id="3224:593">Refresh your existing slides</h2>
          <p data-node-id="3224:594">
            Already have a deck? Upload it and let okkslides transform it into
            a polished, professional presentation - keeping your content,
            upgrading the design.
          </p>
        </div>
        <button className="refresh-section__cta" type="button" data-node-id="3224:595">
          <span>Start for free</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" data-node-id="3224:598">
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

      <div className="refresh-section__cards" data-node-id="3224:600">
        <article className="refresh-card" data-node-id="3224:603">
          <div className="refresh-card__visual refresh-card__visual--upload">
            <div className="upload-dropzone">
              <div className="upload-icon" />
              <div className="upload-line long" />
            </div>
            <div className="upload-pill">
              <div className="upload-pill__file" />
              <span>Annual Report.pptx</span>
            </div>
          </div>
          <div className="refresh-card__content" data-node-id="3224:637">
            <h3>Upload your .pptx</h3>
            <p>Drag and drop your existing presentation</p>
          </div>
        </article>

        <article className="refresh-card" data-node-id="3224:644">
          <div className="refresh-card__visual refresh-card__visual--ai">
            <div className="ai-center" />
            <div className="ai-chip left">Layout</div>
            <div className="ai-chip top">Typography</div>
            <div className="ai-chip right">Style</div>
            <div className="ai-chip bottom">Color</div>
            <div className="ai-result">
              <span className="check">✓ Layout</span>
              <span className="check">✓ Typography</span>
              <span className="check">✓ Style</span>
              <span className="check">✓ Color</span>
              <span className="check">✓ Visuals</span>
            </div>
          </div>
          <div className="refresh-card__content" data-node-id="3224:726">
            <h3>Al redesigns every slide</h3>
            <p>layout, visuals, and typography, all upgraded</p>
          </div>
        </article>

        <article className="refresh-card" data-node-id="3224:733">
          <div className="refresh-card__visual refresh-card__visual--export">
            <div className="export-sheet">
              <div className="export-bar" />
            </div>
            <div className="export-sheet export-sheet--faint">
              <div className="export-bar" />
            </div>
            <div className="export-badge">Processing</div>
          </div>
          <div className="refresh-card__content" data-node-id="3224:784">
            <h3>Export the polished version</h3>
            <p>Same content, professional new look</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default RefreshSlidesSection;
