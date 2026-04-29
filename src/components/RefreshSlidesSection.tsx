import "./RefreshSlidesSection.css";

const imgArrowForward =
  "https://www.figma.com/api/mcp/asset/5ca6318e-2e80-4a39-bf12-786f73deeddf";
const imgBackup =
  "https://www.figma.com/api/mcp/asset/d94d99c2-c105-40e6-b720-00659c9d3eee";
const imgInsertDriveFile =
  "https://www.figma.com/api/mcp/asset/bac94751-3812-4e3a-acaa-6d7cea04af31";
const imgDrag =
  "https://www.figma.com/api/mcp/asset/39d99426-0c8c-4b79-97c7-28f915f57a7e";
const imgBackup1 =
  "https://www.figma.com/api/mcp/asset/1aae5baf-353c-47de-9817-c8b262f0c974";
const imgVector =
  "https://www.figma.com/api/mcp/asset/9d140b8d-d67f-4921-b715-2446e4052e1b";
const imgVector1 =
  "https://www.figma.com/api/mcp/asset/17a9d5b3-ea66-47dd-a3c3-9a33a171045a";
const imgVector2 =
  "https://www.figma.com/api/mcp/asset/0c0c9119-8ada-4327-87c1-5ad579c4423e";
const imgInsertDriveFile1 =
  "https://www.figma.com/api/mcp/asset/51088660-7f7d-41c4-88bd-f166c3eb1e8d";
const imgInsertDriveFile2 =
  "https://www.figma.com/api/mcp/asset/50c5e315-fb48-40a9-94d4-e4434ee3b54e";
const imgVector3 =
  "https://www.figma.com/api/mcp/asset/9efd37a7-957a-48db-9deb-a0cf06a32c3c";
const imgVector4 =
  "https://www.figma.com/api/mcp/asset/a8e5522a-f98d-4beb-a2c3-da2f04f67748";
const imgVector5 =
  "https://www.figma.com/api/mcp/asset/c7ba87fa-dca7-4cf7-8ae6-e867ed158fbe";
const imgVector6 =
  "https://www.figma.com/api/mcp/asset/1234cfe4-e541-4110-85a5-a9c9d7408602";
const imgVector7 =
  "https://www.figma.com/api/mcp/asset/738ee8d6-1ed1-4ab1-85d8-f85bbe1b467a";
const imgVector8 =
  "https://www.figma.com/api/mcp/asset/98c39278-3615-4707-b74b-28362ecfdce0";
const imgVector9 =
  "https://www.figma.com/api/mcp/asset/0e47245f-da0b-488f-b048-211ac857b1d1";
const imgVector10 =
  "https://www.figma.com/api/mcp/asset/aa551905-95ec-4643-9484-814c9529067b";
const imgVector11 =
  "https://www.figma.com/api/mcp/asset/ee52507b-8236-4745-bcec-9229dbaea3f6";
const imgVector12 =
  "https://www.figma.com/api/mcp/asset/c772fcae-91b4-4ffa-bead-8acf5856bed6";
const imgVector13 =
  "https://www.figma.com/api/mcp/asset/bf50d84d-04ab-4a3b-aa2a-2e93fb2da2f9";
const imgCheck1 =
  "https://www.figma.com/api/mcp/asset/bd85b6c3-030c-4e5a-a7ce-7e6dab6e0633";
const imgCheck2 =
  "https://www.figma.com/api/mcp/asset/1cee3a69-8861-454f-98d0-de8d3d0ae9e1";
const imgCheck3 =
  "https://www.figma.com/api/mcp/asset/b6246686-84ef-4a91-90b9-d2d3cf79829d";
const imgCheck4 =
  "https://www.figma.com/api/mcp/asset/65cd3bf1-d49e-4716-b8ba-e8c6e3848582";
const imgAutoAwesome =
  "https://www.figma.com/api/mcp/asset/bb875861-f2dd-4825-81d0-a9f05fef6986";
const imgFrame2147228521 =
  "https://www.figma.com/api/mcp/asset/b5c603ef-3ca1-496c-91d8-f92d5b9e2f8c";
const imgDownload1 =
  "https://www.figma.com/api/mcp/asset/265c69b8-a921-4590-8ff3-11dfd414ac8f";
const imgDownload2 =
  "https://www.figma.com/api/mcp/asset/5ccfa8e0-43d7-4eab-bb76-05702187e47d";
const imgPreview =
  "https://www.figma.com/api/mcp/asset/9571bab3-4823-46da-bdef-562f3e82d379";
const imgEllipse511 =
  "https://www.figma.com/api/mcp/asset/5e9dd87a-b1fa-44ce-9e52-aa27d66ac23b";
const imgEllipse512 =
  "https://www.figma.com/api/mcp/asset/1f1abe01-47a4-48be-a214-a26b35739e27";
const imgEllipse513 =
  "https://www.figma.com/api/mcp/asset/93f38fdb-caa7-4cea-962d-6f503c4cd60d";

function RefreshSlidesSection() {
  return (
    <section className="refresh-section" data-node-id="3224:590">
      <div className="refresh-section__hero" data-node-id="3224:591">
        <div className="refresh-section__hero-text" data-node-id="3224:592">
          <h2 data-node-id="3224:593">Refresh your existing slides</h2>
          <p data-node-id="3224:594">
            Already have a deck? Upload it and let okkslides transform it into a
            polished, professional presentation - keeping your content,
            upgrading the design.
          </p>
        </div>
        <button
          className="refresh-section__cta"
          type="button"
          data-node-id="3224:595"
        >
          <span>Start for free</span>
          <img src={imgArrowForward} alt="" aria-hidden="true" />
        </button>
      </div>

      <div className="refresh-section__cards" data-node-id="3224:600">
        <article className="refresh-card" data-node-id="3224:603">
          <div className="refresh-card__visual refresh-card__visual--upload">
            <div className="upload-main-panel">
              <div className="upload-dropzone">
                <img src={imgBackup} alt="" className="upload-cloud" />
                <div className="upload-line long" />
              </div>
              <div className="upload-divider">
                <div />
                <span>OR</span>
                <div />
              </div>
              <div className="upload-actions">
                <button type="button">Upload from URL</button>
                <button type="button">Browse files</button>
              </div>
            </div>
            <div className="upload-pill">
              <img src={imgInsertDriveFile} alt="" />
              <span>Annual Report.pptx</span>
            </div>
            <img src={imgDrag} alt="" className="upload-drag-pointer" />
          </div>
          <div className="refresh-card__content" data-node-id="3224:637">
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src={imgBackup1} alt="" className="refresh-card__icon" />
              <h3 style={{ marginLeft: "10px" }}>Upload your .pptx</h3>
            </div>
            <p>Drag and drop your existing presentation</p>
          </div>
        </article>

        <article className="refresh-card" data-node-id="3224:644">
          <div className="refresh-card__visual refresh-card__visual--ai">
            <img src={imgVector} alt="" className="ai-ring ai-ring--outer" />
            <img src={imgVector1} alt="" className="ai-ring ai-ring--middle" />
            <img src={imgVector2} alt="" className="ai-ring ai-ring--inner" />

            <div className="ai-card ai-card--processing">
              <div className="ai-card__row">
                <div className="ai-file">
                  <span className="ai-file__icon">
                    <img src={imgInsertDriveFile1} alt="" />
                  </span>
                  <span>Title1.pptx</span>
                </div>
                <span className="ai-status">Processing</span>
              </div>
              <p>Untitled Presentation Project Document Title</p>
            </div>

            <div className="ai-card ai-card--result">
              <div className="ai-file">
                <span className="ai-file__icon">
                  <img src={imgInsertDriveFile2} alt="" />
                </span>
                <span>Title1.pptx</span>
              </div>
              <p>Untitled Presentation Project Document Title</p>
              <div className="ai-lines">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="ai-logo">
              <img src={imgVector3} alt="" />
            </div>

            <div className="ai-logo-connect ai-logo-connect--right">
              <img src={imgVector4} alt="" />
            </div>
            <div className="ai-logo-connect ai-logo-connect--left">
              <img src={imgVector5} alt="" />
            </div>

            <img
              src={imgVector6}
              alt=""
              className="ai-logo-shell ai-logo-shell--outer"
            />
            <img
              src={imgVector7}
              alt=""
              className="ai-logo-shell ai-logo-shell--inner"
            />
            <img src={imgVector8} alt="" className="ai-logo-core" />

            <div className="ai-logo-center-mark">
              <img src={imgVector9} alt="" />
              <img src={imgVector10} alt="" />
              <img src={imgVector11} alt="" />
              <span />
            </div>

            <img
              src={imgVector12}
              alt=""
              className="ai-logo-dot ai-logo-dot--right"
            />
            <img
              src={imgVector13}
              alt=""
              className="ai-logo-dot ai-logo-dot--left"
            />

            <div className="ai-checklist">
              <span>
                <img src={imgCheck1} alt="" />
                Layout
              </span>
              <span>
                <img src={imgCheck2} alt="" />
                Visuals
              </span>
              <span>
                <img src={imgCheck3} alt="" />
                Typography
              </span>
              <span>
                <img src={imgCheck4} alt="" />
                Style
              </span>
              <span>
                <img src={imgCheck3} alt="" />
                Color
              </span>
              <span>
                <img src={imgCheck2} alt="" />
                Visuals
              </span>
            </div>
          </div>
          <div className="refresh-card__content" data-node-id="3224:726">
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src={imgAutoAwesome} alt="" className="refresh-card__icon" />
              <h3 style={{ marginLeft: "10px" }}>AI redesigns every slide</h3>
            </div>

            <p>layout, visuals, and typography, all upgraded</p>
          </div>
        </article>

        <article className="refresh-card" data-node-id="3224:733">
          <div className="refresh-card__visual refresh-card__visual--export">
            <div className="export-style-card">
              <img src={imgFrame2147228521} alt="" />
            </div>
            <div className="export-assets">
              <div className="export-chip export-chip--left">
                <img src={imgDownload1} alt="" />
              </div>
              <div className="export-preview">
                <img src={imgPreview} alt="" />
              </div>
              <div className="export-chip export-chip--text">
                <span>Aa</span>
              </div>
              <div className="export-chip export-chip--rings">
                <img src={imgEllipse511} alt="" />
                <img src={imgEllipse512} alt="" />
                <img src={imgEllipse513} alt="" />
              </div>
            </div>
          </div>
          <div className="refresh-card__content" data-node-id="3224:784">
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src={imgDownload2} alt="" className="refresh-card__icon" />
              <h3 style={{ marginLeft: "10px" }}>
                Export the polished version
              </h3>
            </div>
            <p>Same content, professional new look</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default RefreshSlidesSection;
