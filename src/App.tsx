// import PowerpointSection from "./components/PowerpointSection";
// import PromptEditSection from "./components/PromptEditSection";
// import RefreshSlidesSection from "./components/RefreshSlidesSection";
import ShowcaseCollage from "./components/ShowcaseCollage";
import TemplateSection from "./components/TemplateSection";
import WorkStuckSection from "./components/WorkStuckSection";
import "./App.css";

function App() {
  return (
    <main className="app-sections">
      <ShowcaseCollage />
      <WorkStuckSection />
      <TemplateSection />
      {/* <RefreshSlidesSection />
      <PromptEditSection />
      <PowerpointSection /> */}
    </main>
  );
}

export default App;
