import "./ShowcaseCollage.css";

import img202604131328041 from "../assets/pic/20260413132804-1.png";
import imgChatGptImage202512291948051 from "../assets/pic/chatgpt-image-20251229194805-1.png";
import imgPawelCzerwinskiPtJ0W7Z8WssUnsplash1 from "../assets/pic/pawel-czerwinski-ptj0w7z8wss-unsplash-1.png";
import imgMaxOvcharenkoY7Ch3ClZbKcUnsplash1 from "../assets/pic/max-ovcharenko-y7ch3clzbkc-unsplash-1.png";
import img202604131332471 from "../assets/pic/20260413133247-1.png";
import imgGiorgioTrovatoCwEgnAlfXcUnsplash1 from "../assets/pic/giorgio-trovato-cw-egnalfxc-unsplash-1.png";

function ShowcaseCollage() {
  return (
    <section className="showcase" data-node-id="3224:357">
      <div className="showcase__header" data-node-id="3224:358">
        <h2 className="showcase__title" data-node-id="3224:359">
          See what okkslides creates in seconds
        </h2>
        <p className="showcase__subtitle" data-node-id="3224:360">
          Professional presentations for every scenario - designed by AI, ready
          for your audience.
        </p>
      </div>

      <div className="showcase__shell">
        <div className="showcase__stage" data-node-id="3224:361">
          <article className="card card--bottom" data-node-id="3224:364">
            <img src={img202604131328041} alt="" />
          </article>

          <article className="card card--left-lower" data-node-id="3224:369">
            <img src={imgPawelCzerwinskiPtJ0W7Z8WssUnsplash1} alt="" />
            <div className="card__darken" />
          </article>

          <article className="card card--right-lower" data-node-id="3224:376">
            <img src={imgMaxOvcharenkoY7Ch3ClZbKcUnsplash1} alt="" />
            <div className="card__darken" />
            <h3 className="card__heading card__heading--white">
              Q4 Financial
              <br />
              Performance
              <br />
              Review
            </h3>
            <div className="card__lines">
              <span />
              <span className="short" />
              <span className="mid" />
            </div>
          </article>

          <article className="card card--left-upper" data-node-id="3224:384">
            <div className="card__left-upper-content" data-node-id="3224:385">
              <div
                className="card__left-upper-image-wrap"
                data-node-id="3224:386"
              >
                <div className="card__left-upper-image-rotate">
                  <img
                    className="card__left-upper-image"
                    src={img202604131332471}
                    alt=""
                  />
                </div>
              </div>

              <h3 className="card__left-upper-heading" data-node-id="3224:387">
                <span>Business</span>
                <span>Plan</span>
              </h3>

              <div className="card__brand-slab" data-node-id="3224:388" />

              <div className="card__left-upper-lines" data-node-id="3224:389">
                <span
                  className="card__left-upper-line card__left-upper-line--full"
                  data-node-id="3224:390"
                />
                <span
                  className="card__left-upper-line card__left-upper-line--short"
                  data-node-id="3224:391"
                />
                <span
                  className="card__left-upper-line card__left-upper-line--long"
                  data-node-id="3224:392"
                />
              </div>
            </div>
          </article>

          <article className="card card--right-upper" data-node-id="3224:393">
            <img src={imgGiorgioTrovatoCwEgnAlfXcUnsplash1} alt="" />
            <h3 className="card__heading card__heading--brand">
              Enterprise
              <br />
              Strategy Plan
            </h3>
            <div className="card__index">01</div>
          </article>

          <article className="card card--center" data-node-id="3224:403">
            <div className="card__center-content" data-node-id="3224:404">
              <img
                className="card__center-image"
                src={imgChatGptImage202512291948051}
                alt=""
                data-node-id="3224:405"
              />
              <div className="card__gradient-mask" data-node-id="3224:406" />
              <h3 className="card__center-heading" data-node-id="3224:407">
                <span>Q4 Financial</span>
                <span>Performance</span>
                <span>Review</span>
              </h3>
              <div
                className="card__center-line card__center-line--long"
                data-node-id="3224:408"
              />
              <div
                className="card__center-line card__center-line--short"
                data-node-id="3224:409"
              />
              <div
                className="card__center-line card__center-line--mid"
                data-node-id="3224:410"
              />
            </div>
          </article>

          <div className="glass-cta" data-node-id="3224:412">
            <div className="glass-cta__shine" />
            <div className="glass-cta__actions" data-node-id="3224:423">
              <button
                className="glass-cta__main"
                type="button"
                data-node-id="3224:424"
              >
                Start for free
              </button>
              <button
                className="glass-cta__icon"
                type="button"
                aria-label="Start for free"
              >
                <span className="glass-cta__icon-arrow" data-node-id="3224:429">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 16L16 8M16 8H10M16 8V14"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShowcaseCollage;
