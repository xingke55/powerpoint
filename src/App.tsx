import ShowcaseCollage from "./components/ShowcaseCollage";

import PowerpointSection from "./components/PowerpointSection";
import PromptEditSection from "./components/PromptEditSection";
import RefreshSlidesSection from "./components/RefreshSlidesSection";
import TemplateSection from "./components/TemplateSection";
import WorkStuckSection from "./components/WorkStuckSection";
import "./App.css";

function App() {
  return (
    <main className="app-sections">
      <div className="showcase-pin-scene">
        <ShowcaseCollage />
        <WorkStuckSection />
        <TemplateSection />
        <RefreshSlidesSection />
        <PromptEditSection />
        <PowerpointSection />
      </div>
    </main>
  );
}

export default App;
