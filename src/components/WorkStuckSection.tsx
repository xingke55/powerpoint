import "./WorkStuckSection.css";

function WorkStuckSection() {
  return (
    <section className="work-stuck" data-node-id="3224:431">
      <div className="work-stuck__left" data-node-id="3224:432">
        <header className="work-stuck__header" data-node-id="3224:433">
          <h2 className="work-stuck__title" data-node-id="3224:434">
            Today&apos;s work still gets stuck. Even with AI.
          </h2>
          <p className="work-stuck__desc" data-node-id="3224:435">
            Your slides are a true canvas - not a locked template. Edit text,
            swap images, reshape charts, resize tables, and reposition anything
            with pixel-perfect precision. Scale, rotate, and move freely - then
            let AI refine the rest.
          </p>
        </header>

        <div className="work-stuck__features" data-node-id="3224:436">
          <ul className="work-stuck__feature-list" data-node-id="3224:437">
            <li className="work-stuck__feature" data-node-id="3224:438">
              <h3>Freeform Editing</h3>
              <p>Edit text, images, charts &amp; tables directly on the canvas</p>
            </li>
            <li className="work-stuck__feature" data-node-id="3224:443">
              <h3>Element Control</h3>
              <p>Freely scale, rotate &amp; reposition any element</p>
            </li>
            <li className="work-stuck__feature" data-node-id="3224:446">
              <h3>Live Data</h3>
              <p>Real-time data editing for charts and tables</p>
            </li>
          </ul>

          <button className="work-stuck__cta" type="button" data-node-id="3224:449">
            <span>Start for free</span>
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

      <div className="work-stuck__right" data-node-id="3224:454">
        <div className="editor-window">
          <div className="editor-window__topbar" />

          <div className="editor-window__content">
            <div className="editor-toolbar" data-node-id="3224:462">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="editor-canvas" data-node-id="3224:463">
              <div className="editor-slide">
                <div className="editor-slide__left">
                  <h4>The impact of a personalized plant recommendation tool</h4>
                  <div className="line long" />
                  <div className="line mid" />
                  <div className="line mid" />
                  <div className="line short" />
                  <div className="image-placeholder" />
                </div>
                <div className="editor-slide__right">
                  <div className="chart">
                    <div className="bar bar-1" />
                    <div className="bar bar-2" />
                    <div className="bar bar-3" />
                  </div>
                </div>
              </div>
            </div>

            <div className="editor-zoom" data-node-id="3224:489">
              <span className="icon-dot" />
              <span className="divider" />
              <span>-</span>
              <span>100%</span>
              <span>+</span>
              <span className="divider" />
              <span className="focus-mark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkStuckSection;
