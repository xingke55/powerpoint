import PowerpointSection from "../PowerpointSection";
import PromptEditSection from "../PromptEditSection";
import RefreshSlidesSection from "../RefreshSlidesSection";
import ShowcaseCollage from "../ShowcaseCollage";
import TemplateSection from "../TemplateSection";
import WorkStuckSection from "../WorkStuckSection";

function PowerPoint() {
  return (
    <div className="showcase-pin-scene">
      <ShowcaseCollage />
      <WorkStuckSection />
      <TemplateSection />
      <RefreshSlidesSection />
      <PromptEditSection />
      <PowerpointSection />
    </div>
  );
}

export default PowerPoint;
