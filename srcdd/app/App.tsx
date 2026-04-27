import React from "react";
import { RefreshSection } from "./components/RefreshSection";
import { EditSection } from "./components/EditSection";
import { PowerPointSection } from "./components/PowerPointSection";

function App() {
  return (
    <main className="min-h-screen">
      <RefreshSection />
      <EditSection />
      <PowerPointSection />
    </main>
  );
}

export default App;
