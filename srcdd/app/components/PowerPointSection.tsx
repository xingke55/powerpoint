import React from "react";
import "./PowerPointSection.css";
import svgPaths from "../../imports/Frame2147230732/svg-vt08kpqeg5";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function PowerPointSection() {
  return (
    <section className="powerpoint-section">
      <div className="powerpoint-bg">
        <ImageWithFallback
          src="figma:asset/9603164103c143cd3c6d14d3706f0f0b3d618f19.png"
          className="w-full h-full object-cover"
        />
        <div className="powerpoint-gradient"></div>
      </div>

      <div className="powerpoint-content">
        <div className="flex flex-col gap-4">
          <h2 className="powerpoint-title">Works perfectly in PowerPoint</h2>
          <p className="powerpoint-desc">
            No broken layouts. No weird formatting. Export to .pptx and present with confidence.
          </p>
        </div>

        <div className="powerpoint-visual">
          <div className="logo-box">
             <div className="size-16 md:size-20 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg width="40" height="40" viewBox="0 0 50 50" fill="none">
                  <path d={svgPaths.p2a8dc600} fill="white" />
                </svg>
             </div>
          </div>
          
          <div className="link-icon">
             <svg width="24" height="24" viewBox="0 0 16 40" fill="none" className="rotate-90">
                <path d={svgPaths.p3d213100} fill="#C75626" />
             </svg>
          </div>

          <div className="logo-box">
             <div className="size-16 md:size-20">
                <svg width="100%" height="100%" viewBox="0 0 55 55" fill="none">
                  <path d={svgPaths.p1b763780} fill="#ED6C47" />
                  <path d={svgPaths.p2c771200} fill="#FF8F6B" />
                  <path d={svgPaths.p3f81ae00} fill="#D35230" />
                  <path d={svgPaths.p3cd3a530} fill="#C43E1C" />
                  <path d={svgPaths.p1224a780} fill="#F9F7F7" />
                </svg>
             </div>
          </div>
        </div>

        <button className="start-free-btn px-12 py-4 text-lg">
          Start for free
          <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
            <path d={svgPaths.pdc53900} fill="white" />
          </svg>
        </button>
      </div>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-logo">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p123dee00} fill="black" />
                <path d={svgPaths.p26130180} fill="white" />
                <path d={svgPaths.pc383e80} fill="white" />
              </svg>
              <span className="text-2xl font-bold tracking-tight">okkslides</span>
            </div>
            <div className="brand-contact">
              <span>osupport@okkslides.com</span>
              <a href="#" className="underline">Contact Us</a>
            </div>
          </div>

          <div className="social-links">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p19628e80} fill="black" />
             </svg>
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p38a22b70} fill="black" />
             </svg>
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p2f741780} fill="black" />
             </svg>
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p21f8ec80} fill="black" />
             </svg>
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d={svgPaths.p1ca8b900} fill="black" />
             </svg>
          </div>
        </div>

        <div className="footer-bottom">
           <p>©2025 Autogent All rights reserved</p>
           <div className="footer-links">
              <a href="#">Terms of Service</a>
              <a href="#">Privacy Police</a>
              <a href="#">Cookie Notice</a>
           </div>
        </div>
      </footer>
    </section>
  );
}
