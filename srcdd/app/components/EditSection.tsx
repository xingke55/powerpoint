import React from "react";
import "./EditSection.css";
import svgPaths from "../../imports/Frame2147230730/svg-dmcsnefjxv";

export function EditSection() {
  return (
    <section className="edit-section">
      <div className="edit-container">
        <div className="edit-content">
          <h2 className="edit-title">Edit with Natural Language</h2>
          <p className="edit-desc">
            Describe what you want to change. okkslides handles layouts, visuals, structure, and beyond.
          </p>
          <button className="start-free-btn">
            Start for free
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d={svgPaths.p6903c80} fill="currentColor" />
            </svg>
          </button>
        </div>

        <div className="edit-visual">
          <div className="bubble-container">
            {/* Background elements */}
            <div className="absolute top-10 right-10 size-40 bg-gray-200/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-10 size-40 bg-orange-200/20 rounded-full blur-3xl"></div>

            <div className="chat-bubble top-0 left-0">
               <div className="bubble-icon bg-[#202020]">
                  <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                    <path d={svgPaths.p18165600} fill="#F5F5F5" />
                  </svg>
               </div>
               <p className="text-[#5e5e5e] font-medium leading-snug">
                 Change the slide text and layout to make the presentation clearer and easier to follow.
               </p>
            </div>

            <div className="chat-bubble bubble-orange top-[40%] right-0">
               <p className="font-medium leading-snug">
                 Change the color scheme to dark mode for a more comfortable visual experience.
               </p>
            </div>

            <div className="chat-bubble bottom-0 left-[10%] max-w-md">
               <div className="bubble-icon bg-orange-100">
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <path d={svgPaths.p7887580} fill="#4B1E06" />
                  </svg>
               </div>
               <div className="flex-1 flex flex-col gap-2">
                  <div className="h-4 bg-gray-100 rounded-full w-full"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
               </div>
            </div>

            <div className="generate-btn-container">
               <button className="generate-btn">Generate</button>
            </div>

            <div className="cursor-hand bottom-20 right-1/4">
               <svg width="30" height="30" viewBox="0 0 29 30" fill="none">
                  <path d={svgPaths.p3e82e700} fill="#B1470E" />
               </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
