import "./PromptEditSection.css";

function PromptEditSection() {
  return (
    <section className="prompt-edit" data-node-id="3224:790">
      <div className="prompt-edit__card" data-node-id="3224:791">
        <div className="prompt-edit__left" data-node-id="3224:795">
          <div className="prompt-edit__header" data-node-id="3224:796">
            <h2 data-node-id="3224:797">Edit with Natural Language</h2>
            <p data-node-id="3224:798">
              Describe what you want to change. okkslides handles layouts,
              visuals, structure, and beyond.
            </p>
          </div>
          <button className="prompt-edit__cta" type="button" data-node-id="3224:800">
            <span data-node-id="3224:802">Start for free</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" data-node-id="3224:803">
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

        <div className="prompt-edit__right">
          <article className="prompt-bubble prompt-bubble--dark" data-node-id="3224:825">
            <p data-node-id="3224:828">
              Change the color scheme to dark mode for a more comfortable visual
              experience.
            </p>
          </article>

          <article className="prompt-bubble prompt-bubble--white" data-node-id="3224:806">
            <div className="prompt-bubble__icon" data-node-id="3224:809">
              +
            </div>
            <p data-node-id="3224:812">
              Change the slide text and layout to make the presentation clearer
              and easier to follow.
            </p>
          </article>

          <article className="prompt-bubble prompt-bubble--ghost" data-node-id="3224:794" />
          <article className="prompt-bubble prompt-bubble--ghost prompt-bubble--ghost-2" data-node-id="3224:793" />
          <article className="prompt-bubble prompt-bubble--ghost prompt-bubble--ghost-3" data-node-id="3224:792" />

          <div className="prompt-edit__generate" data-node-id="3224:829">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" data-node-id="3224:830">
              <path
                d="M16 4L19.2 12.8L28 16L19.2 19.2L16 28L12.8 19.2L4 16L12.8 12.8L16 4Z"
                fill="currentColor"
              />
            </svg>
            <button type="button" data-node-id="3224:831">
              Generate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromptEditSection;
