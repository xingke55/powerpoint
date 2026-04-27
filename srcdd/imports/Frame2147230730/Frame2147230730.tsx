import svgPaths from "./svg-dmcsnefjxv";

function Banner() {
  return <div className="absolute bg-gradient-to-r from-[#e9e9e9] h-[105px] left-[1117px] rounded-[24px] to-[60.208%] to-[rgba(245,245,245,0)] top-[38px] w-[289px]" data-name="Banner" />;
}

function Banner1() {
  return <div className="absolute bg-gradient-to-r from-[#e9e9e9] h-[105px] left-[1157px] rounded-[24px] to-[60.208%] to-[rgba(245,245,245,0)] top-[250px] w-[289px]" data-name="Banner" />;
}

function Banner2() {
  return <div className="h-[105px] rounded-[24px] w-[289px]" style={{ backgroundImage: "linear-gradient(142.292deg, rgb(233, 233, 233) 1.8269%, rgba(245, 245, 245, 0) 59.717%)" }} data-name="Banner" />;
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <p className="font-['Nohemi:Medium',sans-serif] leading-[1.1] min-w-full not-italic relative shrink-0 text-[#b1470e] text-[52px] tracking-[0.52px] w-[min-content]">Edit with Natural Language</p>
      <div className="flex flex-col font-['Golos_Text:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3f3f3f] text-[16px] tracking-[-0.48px] w-[480px] whitespace-pre-wrap">
        <p className="leading-[24px] mb-0">{`Describe what you want to change. `}</p>
        <p className="leading-[24px]">okkslides handles layouts, visuals, structure, and beyond.</p>
      </div>
    </div>
  );
}

function ArrowForward() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="arrow_forward">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="arrow_forward">
          <path d={svgPaths.p6903c80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] h-[42px] items-center justify-center px-[24px] relative shrink-0" data-name="State-layer">
      <div className="flex flex-col font-['Golos_Text:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.42px] whitespace-nowrap">
        <p className="leading-[20px]">Start for free</p>
      </div>
      <ArrowForward />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#4b1e06] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Content">
      <StateLayer />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Content />
    </div>
  );
}

function Frame2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-[64px] top-1/2 w-[560px]">
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Add() {
  return (
    <div className="absolute left-[6.68px] size-[34.226px] top-[6.68px]" data-name="add">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.2261 34.2261">
        <g id="add">
          <path d={svgPaths.p18165600} fill="var(--fill-0, #F5F5F5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[#202020] overflow-clip relative rounded-[10.852px] shrink-0 size-[48px]">
      <Add />
    </div>
  );
}

function Banner3() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[24px] items-center left-[731px] p-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[24px] top-[38px] w-[371px]" data-name="Banner">
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-br-[24px] rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_16px_0px_rgba(0,0,0,0.05)]" />
      <Frame7 />
      <p className="flex-[1_0_0] font-['Golos_Text:Medium',sans-serif] font-medium h-full leading-[1.2] min-w-px relative text-[#5e5e5e] text-[16px] tracking-[-0.48px]">Change the slide text and layout to make the presentation clearer and easier to follow.</p>
    </div>
  );
}

function MicNone() {
  return (
    <div className="relative shrink-0 size-[26.667px]" data-name="mic_none">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.6667 26.6667">
        <g id="mic_none">
          <path d={svgPaths.p7887580} fill="url(#paint0_linear_1_596)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_596" x1="13.3335" x2="13.3335" y1="2.77754" y2="23.8886">
            <stop offset="1" stopColor="#4B1E06" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[10.667px] shrink-0 size-[48px]">
      <MicNone />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip px-[21.333px] py-[5.333px] relative rounded-[10.667px] shrink-0 size-[48px]">
      <Frame1 />
    </div>
  );
}

function RightContent() {
  return (
    <div className="content-stretch flex items-center relative rounded-[12px] shrink-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(249, 108, 48, 0.33) 0%, rgba(249, 108, 48, 0.33) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Right Content">
      <Frame />
    </div>
  );
}

function Banner4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.95)] content-stretch flex gap-[18px] items-center left-[783px] p-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[24px] top-[250px] w-[358px]" data-name="Banner">
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-br-[24px] rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_16px_0px_rgba(0,0,0,0.05)]" />
      <RightContent />
      <div className="h-[46px] relative shrink-0 w-[244px]" data-name="Union">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 244 46">
          <path d={svgPaths.p17da1080} fill="url(#paint0_linear_1_588)" id="Union" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_588" x1="0" x2="244" y1="23.5" y2="23.5">
              <stop stopColor="#ECECEC" />
              <stop offset="1" stopColor="#F5F5F5" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Banner5() {
  return (
    <div className="absolute bg-[#c75626] content-stretch flex gap-[8px] h-[105px] items-center left-[913px] px-[32px] py-[24px] rounded-bl-[24px] rounded-tl-[24px] rounded-tr-[24px] top-[127px] w-[329px]" data-name="Banner">
      <div aria-hidden="true" className="absolute border border-[rgba(75,30,6,0.3)] border-solid inset-0 pointer-events-none rounded-bl-[24px] rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_16px_0px_rgba(0,0,0,0.05)]" />
      <p className="flex-[1_0_0] font-['Golos_Text:Medium',sans-serif] font-medium h-full leading-[1.2] min-w-px relative text-[#ffebe2] text-[16px] tracking-[-0.48px]">Change the color scheme to dark mode for a more comfortable visual experience.</p>
    </div>
  );
}

function DivMt() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-center left-[1111.3px] overflow-clip px-[24px] py-[10px] rounded-[10.907px] top-[calc(50%+152.75px)]" style={{ backgroundImage: "linear-gradient(158.116deg, rgb(177, 71, 14) 20.393%, rgb(53, 21, 4) 125.53%)" }} data-name="div.mt-3">
      <div className="flex flex-col font-['Golos_Text:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ffebe2] text-[24px] text-center tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[32px]">Generate</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents right-[51.7px] top-[309px]">
      <div className="absolute inset-[77.25%_14.84%_15.25%_82.93%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.3042 30.0077">
          <path d={svgPaths.p3e82e700} fill="var(--fill-0, #B1470E)" id="Vector" />
        </svg>
      </div>
      <DivMt />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute h-[68px] left-[865px] top-[216px] w-[34px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 68">
        <g clipPath="url(#clip0_1_572)" id="Frame 2147230792">
          <path d={svgPaths.p26b065c0} fill="var(--fill-0, #E1E1E1)" id="Exclude" />
        </g>
        <defs>
          <clipPath id="clip0_1_572">
            <rect fill="white" height="68" width="34" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-[68px] relative w-[34px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 68">
        <g clipPath="url(#clip0_1_561)" id="Frame 2147230793">
          <path d={svgPaths.p26b065c0} fill="var(--fill-0, #CDCDCD)" id="Exclude" />
        </g>
        <defs>
          <clipPath id="clip0_1_561">
            <rect fill="white" height="68" width="34" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[865px] top-[216px]">
      <Frame8 />
      <div className="absolute flex h-[68px] items-center justify-center left-[899px] top-[216px] w-[34px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-gradient-to-r flex-[1_0_0] from-[#fafafa] h-[400px] min-w-px overflow-clip relative rounded-[16px] to-[#f5f5f5]">
      <Banner />
      <Banner1 />
      <div className="absolute flex h-[105px] items-center justify-center left-[608px] top-[127px] w-[289px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <Banner2 />
        </div>
      </div>
      <Frame2 />
      <Banner3 />
      <Banner4 />
      <Banner5 />
      <Group />
      <Group1 />
    </div>
  );
}

export default function Frame6() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between p-[64px] relative size-full">
      <Frame3 />
    </div>
  );
}