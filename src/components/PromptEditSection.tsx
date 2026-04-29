import "./PromptEditSection.css";
import start from "../assets/pic/star.png";
const imgArrowForward =
  "https://www.figma.com/api/mcp/asset/945ed546-3035-4985-9db8-5c5a205e2cf2";
const imgAdd =
  "https://www.figma.com/api/mcp/asset/cab92b79-c9cd-4c36-8229-f5c13e79c1fa";
const imgMicNone =
  "https://www.figma.com/api/mcp/asset/1f3a761f-0e5e-47c4-ab91-f86bb686ae0d";
const imgUnion =
  "https://www.figma.com/api/mcp/asset/a62b63de-c988-4e38-beee-006e84148bff";
const imgGenerateSpark =
  "https://www.figma.com/api/mcp/asset/2cf5c738-1b03-46b0-94ff-7b3ae8871ff2";
const imgFrameLeft =
  "https://www.figma.com/api/mcp/asset/9d95b110-c14e-4034-bc42-b201e9f5f338";
const imgFrameRight =
  "https://www.figma.com/api/mcp/asset/6e899cf1-0153-43aa-8f5c-7c82e19b36e5";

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
          <button
            className="prompt-edit__cta"
            type="button"
            data-node-id="3224:800"
          >
            <span data-node-id="3224:802">Start for free</span>
            <img src={imgArrowForward} alt="" aria-hidden="true" />
          </button>
        </div>

        <div className="prompt-edit__right">
          <article
            className="prompt-bubble prompt-bubble--dark"
            data-node-id="3224:825"
          >
            <p data-node-id="3224:828">
              Change the color scheme to dark mode for a more comfortable visual
              experience.
            </p>
          </article>

          <article
            className="prompt-bubble prompt-bubble--white"
            data-node-id="3224:806"
          >
            <div className="prompt-bubble__icon" data-node-id="3224:809">
              <img src={imgAdd} alt="" />
            </div>
            <p data-node-id="3224:812">
              Change the slide text and layout to make the presentation clearer
              and easier to follow.
            </p>
          </article>

          <article
            className="prompt-bubble prompt-bubble--ghost"
            style={{
              opacity: 0.3,
              background:
                "linear-gradient(115deg, rgba(245, 245, 245, 0.00) 59.72%, #E9E9E9 1.83%)",
            }}
            data-node-id="3224:794"
          />
          <article
            className="prompt-bubble prompt-bubble--ghost prompt-bubble--ghost-2"
            data-node-id="3224:793"
          />
          <article
            className="prompt-bubble prompt-bubble--ghost prompt-bubble--ghost-3"
            data-node-id="3224:792"
          />

          <article
            className="prompt-bubble prompt-bubble--voice"
            data-node-id="3224:813"
          >
            <div className="prompt-voice-icon">
              <img src={imgMicNone} alt="" />
            </div>
            <img src={imgUnion} alt="" className="prompt-voice-lines" />
          </article>

          <img
            src={start}
            alt=""
            style={{ width: "68px", height: "68px" }}
            className="prompt-tail prompt-tail--left"
          />

          <div className="prompt-edit__generate" data-node-id="3224:829">
            <img src={imgGenerateSpark} alt="" />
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
