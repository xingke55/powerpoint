import React from "react";
import "./RefreshSection.css";
import svgPaths from "../../imports/605408/svg-wlbjn7n6vn";
import svgPaths2 from "../../imports/Frame2147230720-1/svg-g7ji4ifw5b";

export function RefreshSection() {
  return (
    <section className="refresh-section">
      <div className="refresh-container">
        <div className="refresh-header">
          <div className="refresh-title-area">
            <h2 className="refresh-title">Refresh your existing slides</h2>
            <p className="refresh-description">
              Already have a deck? Upload it and let okkslides transform it into a polished, professional presentation - keeping your content, upgrading the design.
            </p>
          </div>
          <button className="start-free-btn">
            Start for free
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d={svgPaths.p6903c80} fill="currentColor" />
            </svg>
          </button>
        </div>

        <div className="features-grid">
          {/* Feature 1: Upload */}
          <div className="feature-card">
            <div className="feature-visual">
              <div className="visual-upload-box">
                <div className="bg-[#4b1e06]/10 p-6 rounded-full">
                  <svg width="40" height="40" viewBox="0 0 68 68" fill="none">
                    <path d={svgPaths.p2fabb300} fill="#4B1E06" fillOpacity="0.22" />
                  </svg>
                </div>
                <div className="w-2/3 h-4 bg-gray-100 rounded-full"></div>
              </div>
              <div className="pptx-badge">
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <path d={svgPaths.p23a5ec80} fill="white" />
                </svg>
                <span className="font-medium">Annual Report.pptx</span>
              </div>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d={svgPaths.p3d580800} fill="black" />
                </svg>
                Upload your .pptx
              </h3>
              <p className="feature-desc">Drag and drop your existing presentation</p>
            </div>
          </div>

          {/* Feature 2: AI Redesign */}
          <div className="feature-card">
            <div className="feature-visual overflow-hidden">
              <div className="visual-ai-box scale-90 md:scale-100">
                {/* Background circles (Group17) */}
                <div className="-translate-y-1/2 absolute left-[74px] size-[266px] top-1/2 opacity-20">
                  <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 266 266">
                    <path d={svgPaths2.p2e44b100} fill="white" fillOpacity="0.2" />
                    <path d={svgPaths2.p30685a00} fill="white" fillOpacity="0.4" />
                    <path d={svgPaths2.p3c185e00} fill="white" />
                  </svg>
                </div>

                {/* Processing card (Frame16) */}
                <div className="absolute bg-[rgba(255,226,213,0.8)] flex flex-col gap-[15px] h-[132px] items-start left-[-62px] opacity-50 p-[12px] rounded-[9px] shadow-lg top-[83px] w-[210px] z-10">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex gap-[6px] items-center">
                      <div className="bg-[#c75626] flex h-[25px] items-center justify-center rounded-[3px] w-[25px]">
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                          <path d={svgPaths2.p360c76c0} fill="#FAFAFA" />
                        </svg>
                      </div>
                      <span className="text-[12px] font-medium">Title1.pptx</span>
                    </div>
                    <div className="bg-[#ffe2d5] px-[4px] py-[3px] rounded-[3px]">
                      <span className="text-[#c75626] text-[9px]">Processing</span>
                    </div>
                  </div>
                  <p className="text-[#7d7d7d] text-[12px]">Untitled Presentation Project Document Title</p>
                </div>

                {/* Result card (Frame13) */}
                <div className="-translate-y-1/2 absolute bg-white flex flex-col gap-[13px] items-start left-[-88px] p-[12px] rounded-[10px] shadow-2xl top-[50%] w-[237px] z-20">
                  <div className="flex gap-[6px] items-center">
                    <div className="bg-[#c75626] flex h-[27px] items-center justify-center rounded-[3px] w-[27px]">
                      <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                        <path d={svgPaths2.p130180f0} fill="#FAFAFA" />
                      </svg>
                    </div>
                    <span className="text-[13px] font-medium">Title1.pptx</span>
                  </div>
                  <p className="text-[#7d7d7d] text-[13px]">Untitled Presentation Project Document Title</p>
                  <div className="flex flex-col gap-[6px]">
                    <div className="bg-gradient-to-r from-[#eee] h-[12px] rounded-[9px] w-[203px]" />
                    <div className="bg-gradient-to-r from-[#eee] h-[12px] rounded-[9px] w-[82px]" />
                    <div className="bg-gradient-to-r from-[#eee] h-[12px] rounded-[9px] w-[143px]" />
                  </div>
                </div>

                {/* Central Logo area (Group16) */}
                <div className="absolute left-[149px] top-[100px] size-[100px] flex items-center justify-center z-10">
                  {/* Lines (Group3, Group5) */}
                  <svg className="absolute w-[116px] h-1 overflow-visible" style={{ left: 0, top: '40px' }}>
                     <path d="M103 0.4H117" stroke="#C75626" strokeWidth="0.8" />
                     <path d="M13 0.4H0" stroke="#B1470E" strokeWidth="0.8" />
                  </svg>
                  {/* Outer circle (Group7) */}
                  <svg className="absolute size-[80px]" viewBox="0 0 80 80">
                     <circle cx="40" cy="40" r="39.6" stroke="#B1470E" strokeWidth="0.4" fill="none" />
                  </svg>
                  {/* Inner circle (Group9) */}
                  <svg className="absolute size-[73px]" viewBox="0 0 73 73">
                     <circle cx="36.5" cy="36.5" r="36.4" fill="#FFE2D5" />
                  </svg>
                  {/* Logo (Group11) */}
                  <div className="relative size-[66px]">
                    <svg className="absolute inset-0 size-full" viewBox="0 0 66 66">
                      <defs>
                        <linearGradient id="logoGrad" x1="15" y1="11" x2="62" y2="67" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#B1470E" />
                          <stop offset="1" stopColor="#351504" />
                        </linearGradient>
                      </defs>
                      <circle cx="33" cy="33" r="33" fill="url(#logoGrad)" />
                    </svg>
                    {/* K letter (Frame1) */}
                    <div className="absolute inset-0 flex items-center justify-center">
                       <svg width="30" height="32" viewBox="0 0 30 32" fill="none">
                          <path d={svgPaths2.p27ddb730} fill="white" />
                          <path d={svgPaths2.p512b600} fill="white" />
                       </svg>
                    </div>
                  </div>
                </div>

                {/* Checklist (DivRelative) */}
                <div className="-translate-y-1/2 absolute bg-white flex flex-wrap gap-[12px] items-center p-[25px] right-[-120px] rounded-[11px] shadow-2xl top-[50%] w-[270px] z-30">
                  {[
                    { label: "Layout", path: svgPaths2.p7db7600 },
                    { label: "Visuals", path: svgPaths2.p13e98f80 },
                    { label: "Typography", path: svgPaths2.p121b7480 },
                    { label: "Style", path: svgPaths2.p22999f00 },
                    { label: "Color", path: svgPaths2.p121b7480 },
                    { label: "Visuals", path: svgPaths2.p13e98f80 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-[15px] min-w-[90px]">
                       <svg width="23" height="23" viewBox="0 0 23 23" fill="none">
                          <path d={item.path} fill="#C75626" />
                       </svg>
                       <span className="text-[#1d1d20] text-[15px]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">
                <span className="text-[#c75626]">✦</span> AI redesigns every slide
              </h3>
              <p className="feature-desc">layout, visuals, and typography, all upgraded</p>
            </div>
          </div>

          {/* Feature 3: Export */}
          <div className="feature-card">
            <div className="feature-visual">
               <div className="visual-export-box">
                  <div className="export-browser-bar">
                    <div className="browser-dot bg-red-400"></div>
                    <div className="browser-dot bg-yellow-400"></div>
                    <div className="browser-dot bg-green-400"></div>
                  </div>
                  <div className="flex gap-4">
                     <div className="flex-1 h-32 bg-orange-50 rounded-lg flex items-center justify-center">
                        <div className="size-16 bg-orange-500 rounded-lg shadow-lg flex items-center justify-center">
                           <svg width="32" height="32" viewBox="0 0 50 50" fill="none">
                              <path d={svgPaths.p2a8dc600} fill="white" />
                           </svg>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="export-icons absolute bottom-10">
                  <div className="export-icon-card">
                     <div className="size-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">O</div>
                  </div>
                  <div className="export-icon-card scale-110 z-10">
                     <div className="size-8 bg-orange-500 rounded-lg flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                           <path d={svgPaths.p23a5ec80} fill="white" />
                        </svg>
                     </div>
                  </div>
                  <div className="export-icon-card">
                     <span className="text-orange-600 font-bold text-xl">Aa</span>
                  </div>
               </div>
            </div>
            <div className="feature-text">
              <h3 className="feature-title">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d={svgPaths.p123dee00} fill="currentColor" />
                </svg>
                Export the polished version
              </h3>
              <p className="feature-desc">Same content, professional new look</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
