import { useState } from "react";
import "./WorkStuckSection.css";

type PreviewKey = "default" | "freeform" | "element" | "liveData";
import retangleImage from "../assets/pic/retan_image.png";
import rightImage from "../assets/pic/right-image.png";

const panoramaIcon =
  "https://www.figma.com/api/mcp/asset/e976473b-2833-45f3-92a6-82f2b71763f4";

const liveDataChartImage =
  "https://www.figma.com/api/mcp/asset/068cb593-6931-4474-86db-e8fe88e3ce87";
const liveDataSelectionImage =
  "https://www.figma.com/api/mcp/asset/8a6491f6-be9f-4278-bad8-15a47e57cf9c";
const liveDataToolbarIcon =
  "https://www.figma.com/api/mcp/asset/ef97fe7a-f3ba-4d2c-9d20-e58e081cc4be";
const liveDataTableIcon =
  "https://www.figma.com/api/mcp/asset/a7c14cad-291f-4367-8c98-f76792494642";
const liveDataDivider =
  "https://www.figma.com/api/mcp/asset/3a0b9083-cea7-4c63-985a-7ed17958c8e8";
const liveDataTextIcon =
  "https://www.figma.com/api/mcp/asset/bf90e5f8-c4b9-4f83-b0fa-d9ffba465f85";
const liveDataChartIcon =
  "https://www.figma.com/api/mcp/asset/30730728-be29-4fa7-9e4a-5f635e6323c7";
const liveDataAaIcon =
  "https://www.figma.com/api/mcp/asset/f91256e4-bf6c-4dd7-ada4-d9945ed42a3b";
function WorkStuckSection() {
  const [activePreview, setActivePreview] = useState<PreviewKey>("default");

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
          <ul
            className="work-stuck__feature-list"
            data-node-id="3224:437"
            onMouseLeave={() => setActivePreview("default")}
          >
            <li
              className={`work-stuck__feature ${activePreview === "freeform" ? "is-active" : ""}`}
              data-node-id="3224:438"
              onMouseEnter={() => setActivePreview("freeform")}
            >
              <h3>Freeform Editing</h3>
              <p>
                Edit text, images, charts &amp; tables directly on the canvas
              </p>
            </li>
            <li
              className={`work-stuck__feature ${activePreview === "element" ? "is-active" : ""}`}
              data-node-id="3224:443"
              onMouseEnter={() => setActivePreview("element")}
            >
              <h3>Element Control</h3>
              <p>Freely scale, rotate &amp; reposition any element</p>
            </li>
            <li
              className={`work-stuck__feature ${activePreview === "liveData" ? "is-active" : ""}`}
              data-node-id="3224:446"
              onMouseEnter={() => setActivePreview("liveData")}
            >
              <h3>Live Data</h3>
              <p>Real-time data editing for charts and tables</p>
            </li>
          </ul>

          <button
            className="work-stuck__cta"
            type="button"
            data-node-id="3224:449"
          >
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
            {activePreview === "default" ? (
              <div className="editor-toolbar" data-node-id="3224:462">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M9.30524 12.0973L4.34244 12.0973L4.34244 10.8566L9.30524 10.8566C10.6762 10.8566 11.7866 9.74615 11.7866 8.37518C11.7866 7.00421 10.6762 5.89378 9.30524 5.89378L3.97644 5.89374L4.96279 6.8801L4.0819 7.75479L1.6005 5.27339L4.0819 2.79199L4.95659 3.66669L3.97644 4.65304L9.30524 4.65308C11.3586 4.65308 13.0273 6.32182 13.0273 8.37518C13.0273 10.4285 11.3586 12.0973 9.30524 12.0973Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M5.58343 12.0973L10.5462 12.0973L10.5462 10.8566L5.58343 10.8566C4.21245 10.8566 3.10203 9.74615 3.10203 8.37518C3.10203 7.00421 4.21245 5.89378 5.58343 5.89378L10.9122 5.89374L9.92588 6.8801L10.8068 7.75479L13.2882 5.27339L10.8068 2.79199L9.93208 3.66669L10.9122 4.65304L5.58343 4.65308C3.53007 4.65308 1.86133 6.32182 1.86133 8.37518C1.86133 10.4285 3.53007 12.0973 5.58343 12.0973Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_59162_10)">
                      <path
                        d="M14.2688 4.34222V0.620117H10.5467V1.86082H4.34319V0.620117H0.621094V4.34222H1.86179V10.5457H0.621094V14.2678H4.34319V13.0271H10.5467V14.2678H14.2688V10.5457H13.0281V4.34222H14.2688ZM1.86179 1.86082H3.10249V3.10152H1.86179V1.86082ZM3.10249 13.0271H1.86179V11.7864H3.10249V13.0271ZM10.5467 11.7864H4.34319V10.5457H3.10249V4.34222H4.34319V3.10152H10.5467V4.34222H11.7874V10.5457H10.5467V11.7864ZM13.0281 13.0271H11.7874V11.7864H13.0281V13.0271ZM11.7874 3.10152V1.86082H13.0281V3.10152H11.7874ZM8.51815 8.68467H6.35313L5.90027 9.92537H4.8953L7.00449 4.34222H7.87298L9.98838 9.92537H8.97721L8.51815 8.68467ZM6.63228 7.90303H8.2514L7.44494 5.52709L6.63228 7.90303Z"
                        fill="black"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_59162_10">
                        <rect width="14.8884" height="14.8884" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M11.7869 3.10203V11.7869H3.10203V3.10203H11.7869ZM11.7869 1.86133H3.10203C2.41964 1.86133 1.86133 2.41964 1.86133 3.10203V11.7869C1.86133 12.4693 2.41964 13.0276 3.10203 13.0276H11.7869C12.4693 13.0276 13.0276 12.4693 13.0276 11.7869V3.10203C13.0276 2.41964 12.4693 1.86133 11.7869 1.86133ZM8.77203 7.35763L6.91098 9.75838L5.58343 8.15168L3.72238 10.5462H11.1666L8.77203 7.35763Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_59162_18)">
                      <path
                        d="M9.2268 1.10645C6.31181 1.10645 3.9375 3.48075 3.9375 6.39575C3.9375 9.31074 6.31181 11.685 9.2268 11.685C12.1418 11.685 14.5161 9.31074 14.5161 6.39575C14.5161 3.48075 12.1418 1.10645 9.2268 1.10645ZM9.2268 10.5096C6.95828 10.5096 5.1129 8.66427 5.1129 6.39575C5.1129 4.12722 6.95828 2.28185 9.2268 2.28185C11.4953 2.28185 13.3407 4.12722 13.3407 6.39575C13.3407 8.66427 11.4953 10.5096 9.2268 10.5096Z"
                        fill="black"
                      />
                      <path
                        d="M1.11523 6.13137C1.11523 5.50106 1.63094 4.98535 2.26125 4.98535H3.34849V6.13137H2.26125V13.0075H9.13734V12.2827H10.2834V13.0075C10.2834 13.6378 9.76765 14.1535 9.13734 14.1535H2.26125C1.63094 14.1535 1.11523 13.6378 1.11523 13.0075V6.13137Z"
                        fill="black"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_59162_18">
                        <rect width="14.8884" height="14.8884" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M10.2352 4.23727L11.2216 5.22363L12.0963 4.34273L9.61487 1.86133L7.13347 4.34273L8.00816 5.21742L8.99452 4.23727V8.06483H4.03172C3.34933 8.06483 2.79102 8.62314 2.79102 9.30553V13.0276H4.03172V9.30553H8.99452C9.6769 9.30553 10.2352 8.74721 10.2352 8.06483V4.23727Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M11.7869 1.86133H3.10203C2.41964 1.86133 1.86133 2.41964 1.86133 3.10203V11.7869C1.86133 12.4693 2.41964 13.0276 3.10203 13.0276H11.7869C12.4693 13.0276 13.0276 12.4693 13.0276 11.7869V3.10203C13.0276 2.41964 12.4693 1.86133 11.7869 1.86133ZM11.7869 11.7869H3.10203V3.10203H11.7869V11.7869Z"
                      fill="black"
                    />
                    <path
                      d="M5.58343 7.44448H4.34273V10.5462H5.58343V7.44448Z"
                      fill="black"
                    />
                    <path
                      d="M10.5462 4.34273H9.30553V10.5462H10.5462V4.34273Z"
                      fill="black"
                    />
                    <path
                      d="M8.06483 8.68518H6.82413V10.5462H8.06483V8.68518Z"
                      fill="black"
                    />
                    <path
                      d="M8.06483 6.20378H6.82413V7.44448H8.06483V6.20378Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M12.4065 2.48145H2.48093C1.79855 2.48145 1.24023 3.03976 1.24023 3.72215V11.1663C1.24023 11.8487 1.79855 12.407 2.48093 12.407H12.4065C13.0889 12.407 13.6472 11.8487 13.6472 11.1663V3.72215C13.6472 3.03976 13.0889 2.48145 12.4065 2.48145ZM4.96233 6.8239H2.48093V3.72215H4.96233V6.8239ZM8.68443 6.8239H6.20303V3.72215H8.68443V6.8239ZM12.4065 6.8239H9.92513V3.72215H12.4065V6.8239ZM4.96233 11.1663H2.48093V8.0646H4.96233V11.1663ZM8.68443 11.1663H6.20303V8.0646H8.68443V11.1663ZM12.4065 11.1663H9.92513V8.0646H12.4065V11.1663Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M2.48093 2.48093H12.4065V9.92513H3.20674L2.48093 10.6509V2.48093ZM2.48093 1.24023C1.79855 1.24023 1.24644 1.79855 1.24644 2.48093L1.24023 13.6472L3.72163 11.1658H12.4065C13.0889 11.1658 13.6472 10.6075 13.6472 9.92513V2.48093C13.6472 1.79855 13.0889 1.24023 12.4065 1.24023H2.48093ZM3.72163 7.44373H8.68443V8.68443H3.72163V7.44373ZM3.72163 5.58268H11.1658V6.82338H3.72163V5.58268ZM3.72163 3.72163H11.1658V4.96233H3.72163V3.72163Z"
                      fill="black"
                    />
                  </svg>
                </span>
              </div>
            ) : (
              <></>
            )}

            <div className="editor-canvas" data-node-id="3224:463">
              <div
                className={`editor-preview ${activePreview === "default" ? "is-visible" : ""}`}
              >
                <div className="editor-slide">
                  <div className="editor-slide__left">
                    <h4>
                      The impact of a personalized plant recommendation tool
                    </h4>
                    <div className="line long" />
                    <div className="line mid" />
                    <div className="line mid" />
                    <div className="line short" />
                    <div className="image-placeholder" />
                  </div>
                  <div className="editor-slide__right">
                    <img
                      style={{ width: "246.24px", height: "338.352px" }}
                      src={rightImage}
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <div
                className={`editor-preview ${activePreview === "freeform" ? "is-visible" : ""}`}
              >
                <div className="preview-freeform__toolbar">
                  <div className="tag">Headline</div>
                  <div className="tools">
                    <span>A SF Pro Display</span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M14.1518 9.68198H3.72461V8.19238H14.1518V9.68198Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <span>72</span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M14.1518 9.68301H9.68301V14.1518H8.19341V9.68301H3.72461V8.19341H8.19341V3.72461H9.68301V8.19341H14.1518V9.68301Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M5.06445 14.1508V3.72363H9.17947C9.98634 3.72363 10.7311 3.9719 11.4139 4.46843C12.0966 4.96497 12.438 5.65391 12.438 6.53525C12.438 7.16833 12.2952 7.65556 12.0097 7.99692C11.7242 8.33829 11.4573 8.58345 11.2091 8.73241C11.5194 8.86896 11.8639 9.12343 12.2425 9.49583C12.6211 9.86823 12.8104 10.4268 12.8104 11.1716C12.8104 12.2764 12.4069 13.0492 11.6001 13.4898C10.7932 13.9305 10.036 14.1508 9.32843 14.1508H5.06445ZM7.31747 12.0654H9.25395C9.84979 12.0654 10.2129 11.9133 10.3432 11.6092C10.4736 11.3051 10.5387 11.0847 10.5387 10.9482C10.5387 10.8116 10.4736 10.5913 10.3432 10.2872C10.2129 9.98306 9.83117 9.83099 9.19809 9.83099H7.31747V12.0654ZM7.31747 7.82003H9.04913C9.45877 7.82003 9.75669 7.71452 9.94289 7.50349C10.1291 7.29247 10.2222 7.05661 10.2222 6.79593C10.2222 6.49801 10.1167 6.25595 9.90565 6.06975C9.69463 5.88355 9.42153 5.79045 9.08637 5.79045H7.31747V7.82003Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <span>I</span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M3.72461 15.6408V14.1512H14.1518V15.6408H3.72461ZM8.93821 12.6616C7.68446 12.6616 6.71002 12.2706 6.01487 11.4885C5.31972 10.7065 4.97215 9.66996 4.97215 8.37897V2.23438H6.89001V8.49069C6.89001 9.18584 7.0638 9.75065 7.41137 10.1851C7.75894 10.6196 8.26789 10.8368 8.93821 10.8368C9.60853 10.8368 10.1175 10.6196 10.4651 10.1851C10.8126 9.75065 10.9864 9.18584 10.9864 8.49069V2.23438H12.9043V8.37897C12.9043 9.66996 12.5567 10.7065 11.8616 11.4885C11.1664 12.2706 10.192 12.6616 8.93821 12.6616Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M1.49023 10.4275V8.93789H16.3862V10.4275H1.49023ZM7.82103 7.44829V5.21389H3.72463V2.97949H14.1518V5.21389H10.0554V7.44829H7.82103ZM7.82103 14.8963V11.9171H10.0554V14.8963H7.82103Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                      >
                        <path
                          d="M2.23438 15.6408V14.1512H15.6408V15.6408H2.23438ZM2.23438 12.6616V11.172H11.172V12.6616H2.23438ZM2.23438 9.68237V8.19277H15.6408V9.68237H2.23438ZM2.23438 6.70317V5.21357H11.172V6.70317H2.23438ZM2.23438 3.72397V2.23438H15.6408V3.72397H2.23438Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="preview-freeform__title">
                  The impact of a personalized plant recommendation tool
                </div>
                <div className="preview-freeform__rows">
                  <div className="line long" />
                  <div className="line mid" />
                  <div className="line mid" />
                  <div className="line mid" />
                  <div className="line short" />
                </div>
                <div className="preview-freeform__image-box">
                  <img src={panoramaIcon} alt="" />
                </div>
              </div>

              <div
                className={`editor-preview ${activePreview === "element" ? "is-visible" : ""}`}
              >
                <div className="preview-element__canvas">
                  <div className="custom-element__title">
                    The impact of a personalized plant recommendation tool
                  </div>
                  <div className="line long" />
                  <div className="line mid" />
                  <div className="line mid" />
                  <div className="line short" />
                  <div className="preview-element__selection">
                    <div className="selection-box">
                      <img
                        style={{ width: "36.772px", height: "36.772px" }}
                        src={retangleImage}
                        alt=""
                      />
                    </div>

                    <div className="element-bar">
                      <span className="bar1">Image</span>
                      <div className="bar2">
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                          >
                            <path
                              d="M3.64377 12.3923C3.15105 11.8423 2.76433 11.2121 2.4836 10.5017C2.20287 9.79125 2.0625 9.04072 2.0625 8.25008C2.0625 6.53132 2.66407 5.07036 3.86721 3.86722C5.07035 2.66408 6.5313 2.06252 8.25007 2.06252V0.6875L11.6876 3.26565L8.25007 5.84381V4.46879C7.20735 4.46879 6.31645 4.83833 5.57738 5.5774C4.83831 6.31647 4.46878 7.20736 4.46878 8.25008C4.46878 8.77717 4.56904 9.26989 4.76956 9.72823C4.97008 10.1866 5.24222 10.5876 5.58598 10.9314L3.64377 12.3923ZM8.25007 15.8127L4.81253 13.2345L8.25007 10.6564V12.0314C9.29279 12.0314 10.1837 11.6618 10.9228 10.9228C11.6618 10.1837 12.0314 9.2928 12.0314 8.25008C12.0314 7.723 11.9311 7.23028 11.7306 6.77194C11.5301 6.3136 11.2579 5.91256 10.9142 5.5688L12.8564 4.10785C13.3491 4.65786 13.7358 5.28807 14.0165 5.9985C14.2973 6.70892 14.4376 7.45945 14.4376 8.25008C14.4376 9.96885 13.8361 11.4298 12.6329 12.6329C11.4298 13.8361 9.96884 14.4377 8.25007 14.4377V15.8127Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                          >
                            <g clip-path="url(#clip0_3224_1202)">
                              <path
                                d="M4.24534 0.962511L5.22504 0L11.1204 5.89538C11.384 6.15892 11.5157 6.48549 11.5157 6.87508C11.5157 7.26466 11.384 7.59123 11.1204 7.85478L7.85476 11.1204C7.59122 11.384 7.26465 11.5158 6.87506 11.5158C6.48547 11.5158 6.15891 11.384 5.89536 11.1204L2.6297 7.85478C2.36616 7.59123 2.23438 7.26466 2.23438 6.87508C2.23438 6.48549 2.36616 6.15892 2.6297 5.89538L5.89536 2.61253L4.24534 0.962511ZM6.87506 3.59223L3.59221 6.87508H10.1579L6.87506 3.59223ZM13.0626 11.6876C12.6845 11.6876 12.3608 11.553 12.0915 11.2837C11.8223 11.0144 11.6876 10.6907 11.6876 10.3126C11.6876 10.072 11.7592 9.81417 11.9025 9.53917C12.0457 9.26417 12.2032 9.00635 12.3751 8.76572C12.4782 8.62822 12.5871 8.48499 12.7017 8.33603C12.8163 8.18707 12.9366 8.04384 13.0626 7.90634C13.1887 8.04384 13.309 8.18707 13.4236 8.33603C13.5382 8.48499 13.647 8.62822 13.7501 8.76572C13.922 9.00635 14.0796 9.26417 14.2228 9.53917C14.366 9.81417 14.4376 10.072 14.4376 10.3126C14.4376 10.6907 14.303 11.0144 14.0337 11.2837C13.7645 11.553 13.4408 11.6876 13.0626 11.6876ZM1.375 16.5002V13.7502H15.1252V16.5002H1.375Z"
                                fill="white"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_3224_1202">
                                <rect
                                  width="16.5002"
                                  height="16.5002"
                                  fill="white"
                                />
                              </clipPath>
                            </defs>
                          </svg>
                        </span>
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                          >
                            <path
                              d="M3.43752 11.6876C3.05939 11.6876 2.73569 11.553 2.46642 11.2837C2.19714 11.0144 2.06251 10.6907 2.06251 10.3126V2.06252C2.06251 1.68439 2.19714 1.36068 2.46642 1.09141C2.73569 0.822137 3.05939 0.6875 3.43752 0.6875H13.0626C13.4408 0.6875 13.7645 0.822137 14.0337 1.09141C14.303 1.36068 14.4376 1.68439 14.4376 2.06252V10.3126C14.4376 10.6907 14.303 11.0144 14.0337 11.2837C13.7645 11.553 13.4408 11.6876 13.0626 11.6876H3.43752ZM3.43752 10.3126H13.0626V2.06252H3.43752V10.3126Z"
                              fill="white"
                            />
                            <path
                              d="M1.375 15.8127V13.0626H15.1252V15.8127H1.375Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                          >
                            <path
                              d="M7.56256 8.93758V7.56256H8.93758V8.93758H7.56256ZM6.18755 10.3126V8.93758H7.56256V10.3126H6.18755ZM8.93758 10.3126V8.93758H10.3126V10.3126H8.93758ZM10.3126 8.93758V7.56256H11.6876V8.93758H10.3126ZM4.81253 8.93758V7.56256H6.18755V8.93758H4.81253ZM3.43752 14.4376C3.05939 14.4376 2.73568 14.303 2.46641 14.0337C2.19714 13.7645 2.0625 13.4408 2.0625 13.0626V3.43752C2.0625 3.05939 2.19714 2.73568 2.46641 2.46641C2.73568 2.19714 3.05939 2.0625 3.43752 2.0625H13.0626C13.4408 2.0625 13.7645 2.19714 14.0337 2.46641C14.303 2.73568 14.4376 3.05939 14.4376 3.43752V13.0626C14.4376 13.4408 14.303 13.7645 14.0337 14.0337C13.7645 14.303 13.4408 14.4376 13.0626 14.4376H3.43752ZM4.81253 13.0626H6.18755V11.6876H4.81253V13.0626ZM7.56256 13.0626H8.93758V11.6876H7.56256V13.0626ZM3.43752 11.6876H4.81253V10.3126H6.18755V11.6876H7.56256V10.3126H8.93758V11.6876H10.3126V10.3126H11.6876V11.6876H13.0626V10.3126H11.6876V8.93758H13.0626V3.43752H3.43752V8.93758H4.81253V10.3126H3.43752V11.6876ZM10.3126 11.6876V13.0626H11.6876V11.6876H10.3126Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                        <span>
                          <svg
                            width="50"
                            height="7"
                            viewBox="0 0 50 7"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_3224_1211)">
                              <path
                                d="M0 3.30004C0 1.47748 1.47748 0 3.30004 0H46.2005C48.0231 0 49.5006 1.47748 49.5006 3.30004C49.5006 5.1226 48.0231 6.60007 46.2005 6.60007H3.30003C1.47747 6.60007 0 5.1226 0 3.30004Z"
                                fill="#A5471F"
                              />
                            </g>
                            <g clip-path="url(#clip1_3224_1211)">
                              <path
                                d="M0.412109 3.30004C0.412109 1.47748 1.88959 0 3.71215 0H25.1624C26.9849 0 28.4624 1.47748 28.4624 3.30004C28.4624 5.1226 26.9849 6.60007 25.1624 6.60007H3.71215C1.88959 6.60007 0.412109 5.1226 0.412109 3.30004Z"
                                fill="#FFAA85"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_3224_1211">
                                <rect
                                  width="49.5006"
                                  height="6.60007"
                                  rx="3.30004"
                                  fill="white"
                                />
                              </clipPath>
                              <clipPath id="clip1_3224_1211">
                                <rect
                                  x="0.412109"
                                  width="28.0503"
                                  height="6.60007"
                                  rx="3.30004"
                                  fill="white"
                                />
                              </clipPath>
                            </defs>
                          </svg>
                        </span>
                        <span>50%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`editor-preview ${activePreview === "liveData" ? "is-visible" : ""}`}
              >
                <div className="preview-live-data" data-node-id="3224:1253">
                  <div className="preview-live-data__frame">
                    <div className="preview-live-data__title">
                      <span>Charts & Tables</span>
                    </div>
                    <div
                      className="preview-live-data__chart"
                      data-node-id="3224:1254"
                    >
                      <img src={liveDataChartImage} alt="" />
                    </div>
                    <div
                      className="preview-live-data__selection"
                      data-node-id="3224:1266"
                    >
                      <img src={liveDataSelectionImage} alt="" />
                    </div>
                    <div
                      className="preview-live-data__toolbar"
                      data-node-id="3224:1275"
                    >
                      <span
                        className="preview-live-data__tool"
                        data-node-id="3224:1276"
                      >
                        <img src={liveDataToolbarIcon} alt="" />
                      </span>
                      <span
                        className="preview-live-data__tool"
                        data-node-id="3224:1280"
                      >
                        <img src={liveDataTableIcon} alt="" />
                      </span>
                      <span
                        className="preview-live-data__divider"
                        aria-hidden="true"
                        data-node-id="3224:1284"
                      >
                        <img src={liveDataDivider} alt="" />
                      </span>
                      <span
                        className="preview-live-data__tool"
                        data-node-id="3224:1285"
                      >
                        <img src={liveDataTextIcon} alt="" />
                      </span>
                      <span
                        className="preview-live-data__divider"
                        aria-hidden="true"
                        data-node-id="3224:1288"
                      >
                        <img src={liveDataDivider} alt="" />
                      </span>
                      <span
                        className="preview-live-data__tool"
                        data-node-id="3224:1289"
                      >
                        <img src={liveDataChartIcon} alt="" />
                      </span>
                      <span
                        className="preview-live-data__tool"
                        data-node-id="3224:1294"
                      >
                        <img src={liveDataAaIcon} alt="" />
                      </span>
                    </div>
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
