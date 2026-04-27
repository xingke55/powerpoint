import ShowcaseCollage from "./components/ShowcaseCollage";
import ShowcaseCollage2 from "./components/ShowcaseCollage2";
import PowerpointSection from "./components/PowerpointSection";
import PromptEditSection from "./components/PromptEditSection";
import RefreshSlidesSection from "./components/RefreshSlidesSection";
import TemplateSection from "./components/TemplateSection";
import WorkStuckSection from "./components/WorkStuckSection";
import "./App.css";

function App() {
  return (
    <main className="app-sections">
      <ShowcaseCollage />
      <ShowcaseCollage2 />
      <WorkStuckSection />
      <TemplateSection />
      <RefreshSlidesSection />
      <PromptEditSection />
      <PowerpointSection />
    </main>
  );
}

export default App;
