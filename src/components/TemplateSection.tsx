import "./TemplateSection.css";
import bgkimg from "../assets/pic/image.png";
import { useEffect, useRef } from "react";
import { animate, createTimeline } from "animejs";

const imgNote =
  "https://www.figma.com/api/mcp/asset/eb1fa573-154c-46c0-85df-762ddbeeef99";
const imgClose =
  "https://www.figma.com/api/mcp/asset/2dedc5e1-2220-4c76-885a-cf7ffbbe8db5";
const imgNote1 =
  "https://www.figma.com/api/mcp/asset/99dfa120-901f-4ae5-913c-2efb7ec2b400";
const imgClose1 =
  "https://www.figma.com/api/mcp/asset/3a00ff5f-6bc9-4708-8a55-521208f046b1";
const imgStyleIcon =
  "https://www.figma.com/api/mcp/asset/78a36302-af26-4ce0-8e0c-e9a5dc3fd047";
const imgColorIcon =
  "https://www.figma.com/api/mcp/asset/1a741a6c-b135-4c17-b35b-eb47ec08b560";
const imgFontIcon =
  "https://www.figma.com/api/mcp/asset/9c57ff56-4ce4-42d9-b3dc-363e4f4e4033";
const imgLayoutIcon =
  "https://www.figma.com/api/mcp/asset/e170b4c0-2c40-4c75-a254-90e4e43df4ad";
// const imgArrow =
//   "https://www.figma.com/api/mcp/asset/b6750793-6a46-4ccf-8c76-24ce1cb3a74c";

function TemplateSection() {
  const visualRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const setFinalState = () => {
      el.setAttribute("data-anim-state", "final");
      const spic = el.querySelector<HTMLElement>(".spic");
      const bpic = el.querySelector<HTMLElement>(".bpic");
      const ringsInner = el.querySelector<HTMLElement>(".template-rings-inner");
      const ringsOuter = el.querySelector<HTMLElement>(
        ".template-rings-outter",
      );
      const ringsOuter2 = el.querySelector<HTMLElement>(
        ".template-rings-outter2",
      );
      const cardBack = el.querySelector<HTMLElement>(
        ".template-upload-card--back",
      );
      const cardFront = el.querySelector<HTMLElement>(
        ".template-upload-card:not(.template-upload-card--back)",
      );
      const pills = Array.from(
        el.querySelectorAll<HTMLElement>(".template-pill"),
      );

      if (spic) spic.style.opacity = "0";
      if (bpic) bpic.style.opacity = "0";

      [ringsInner, ringsOuter, ringsOuter2].forEach((node) => {
        if (!node) return;
        node.style.opacity = "1";
        node.style.transform = "translate(-50%, -50%) scale(1)";
      });

      [cardBack, cardFront, ...pills].forEach((node) => {
        if (!node) return;
        node.style.opacity = "1";
        node.style.transform = "translateY(0px) scale(1)";
      });
    };

    const play = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      el.setAttribute("data-anim-state", "running");

      const spic = el.querySelector<HTMLElement>(".spic");
      const bpic = el.querySelector<HTMLElement>(".bpic");
      const centerLogo = el.querySelector<HTMLElement>(".template-center-logo");
      const ringsInner = el.querySelector<HTMLElement>(".template-rings-inner");
      const ringsOuter = el.querySelector<HTMLElement>(
        ".template-rings-outter",
      );
      const ringsOuter2 = el.querySelector<HTMLElement>(
        ".template-rings-outter2",
      );
      const cardBack = el.querySelector<HTMLElement>(
        ".template-upload-card--back",
      );
      const cardFront = el.querySelector<HTMLElement>(
        ".template-upload-card:not(.template-upload-card--back)",
      );
      const pills = Array.from(
        el.querySelectorAll<HTMLElement>(
          ".template-pill--style, .template-pill--color, .template-pill--font, .template-pill--layout",
        ),
      );

      if (
        !spic ||
        !bpic ||
        !centerLogo ||
        !ringsInner ||
        !ringsOuter ||
        !ringsOuter2 ||
        !cardBack ||
        !cardFront
      ) {
        // DOM 结构不符合预期时，直接落到终态避免空白
        setFinalState();
        return;
      }

      // 初始态：仅 center logo 可见（CSS 也会兜底），这里再强制一次避免闪烁
      [
        spic,
        bpic,
        ringsInner,
        ringsOuter,
        ringsOuter2,
        cardBack,
        cardFront,
        ...pills,
      ].forEach((node) => {
        if (!node) return;
        node.style.opacity = "0";
      });

      // Step 1 初始位置/变换
      spic.style.top = "0px";
      spic.style.transform = "rotate(0deg)";
      bpic.style.top = "100px";
      bpic.style.transform = "rotate(0deg) scale(1)";

      // Step 1 末端位置：对齐到中心 logo 的中心点（用于淡出为 0 时停留的位置）
      const getTargetTopPx = (node: HTMLElement) => {
        const containerRect = el.getBoundingClientRect();
        const logoRect = centerLogo.getBoundingClientRect();
        const logoCenterY =
          logoRect.top - containerRect.top + logoRect.height / 2;
        const nodeRect = node.getBoundingClientRect();
        const nodeHeight = nodeRect.height || node.offsetHeight;
        return `${logoCenterY - nodeHeight / 2}px`;
      };

      const spicTargetTop = getTargetTopPx(spic);
      const bpicTargetTop = getTargetTopPx(bpic);

      // Step 3 pill 初始：缩小 + 下移（弹出效果）
      pills.forEach((pill) => {
        pill.style.transform = "translateY(10px) scale(0.85)";
      });

      // Step 2 rings 初始（会在 Step2 起点启动循环）
      ringsInner.style.opacity = "0";
      ringsOuter.style.opacity = "0";
      ringsOuter2.style.opacity = "0";
      ringsInner.style.transform = "translate(-50%, -50%) scale(0.5)";
      ringsOuter.style.transform = "translate(-50%, -50%) scale(0.5)";
      ringsOuter2.style.transform = "translate(-50%, -50%) scale(0.5)";

      const t = createTimeline({ autoplay: true });

      // Step 1：spic/bpic 同时淡入（0-0.5s）
      t.add(
        spic,
        {
          opacity: 1,
          duration: 500,
          easing: "linear",
        },
        0,
      ).add(
        bpic,
        {
          opacity: [0, 1],
          duration: 500,
          easing: "linear",
        },
        0,
      );

      // Step 1：spic 下落旋转（0.5-1.5s）
      t.add(
        spic,
        {
          top: ["0px", spicTargetTop],
          rotate: ["0deg", "90deg"],
          duration: 1000,
          easing: "easeOutQuad",
        },
        500,
      );

      // Step 1：spic 淡出（1.5-3.5s）
      t.add(
        spic,
        {
          opacity: [1, 0],
          duration: 2000,
          easing: "easeOutQuad",
        },
        1500,
      );

      // Step 1：bpic 降落 + 旋转 + 缩小 + 同步淡出（0.5-2.0s）
      t.add(
        bpic,
        {
          top: ["100px", bpicTargetTop],
          rotate: ["0deg", "90deg"],
          scale: [1, 0.5],
          opacity: [1, 0],
          duration: 1500,
          easing: "easeOutQuad",
        },
        500,
      );

      // Step 2：rings 波纹循环 + upload cards 淡入（从 3.5s 开始）
      t.add(
        cardFront,
        {
          opacity: [0, 1],
          duration: 500,
          easing: "easeOutQuad",
        },
        2000,
      ).add(
        cardBack,
        {
          opacity: [0, 1],
          duration: 1000,
          easing: "easeOutQuad",
        },
        2000,
      );

      // Start the ring pulse at the same moment as the upload cards.
      t.add(
        [ringsInner, ringsOuter, ringsOuter2],
        {
          opacity: [0, 1],
          duration: 1,
          easing: "linear",
          complete: () => {
            [
              { node: ringsInner, delay: 0 },
              { node: ringsOuter, delay: 1000 },
              { node: ringsOuter2, delay: 2000 },
            ].forEach(({ node, delay }) => {
              window.setTimeout(() => {
                animate(node, {
                  transform: [
                    "translate(-50%, -50%) scale(0.5)",
                    "translate(-50%, -50%) scale(3.5)",
                  ],
                  opacity: [1, 0],
                  duration: 3000,
                  easing: "easeOutQuad",
                  loop: true,
                });
              }, delay);
            });
          },
        },
        2000,
      );

      // Step 3：等待 Step2 卡片显示后，pill 依次弹出
      const pillStart = 4000;
      const pillStagger = 150;
      const startPillFloat = () => {
        pills.forEach((pill, idx) => {
          animate(pill, {
            translateY: [0, -5, 0],
            duration: 2400,
            delay: idx * 120,
            easing: "easeInOutSine",
            loop: true,
          });
        });
      };

      pills.forEach((pill, idx) => {
        t.add(
          pill,
          {
            opacity: [0, 1],
            scale: [0.85, 1],
            translateY: [10, 0],
            duration: 450,
            easing: "easeOutBack",
            ...(idx === pills.length - 1 ? { complete: startPillFloat } : {}),
          },
          pillStart + idx * pillStagger,
        );
      });

      t.then(() => {
        el.setAttribute("data-anim-state", "final");
      });
    };

    if (prefersReducedMotion) {
      setFinalState();
      return;
    }

    const isFullyInViewport = (entry: IntersectionObserverEntry) => {
      const { top, right, bottom, left } = entry.boundingClientRect;
      const viewportWidth =
        window.innerWidth || document.documentElement.clientWidth;
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      return (
        entry.isIntersecting &&
        top >= 0 &&
        left >= 0 &&
        right <= viewportWidth &&
        bottom <= viewportHeight
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (isFullyInViewport(entry)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="template-section" data-node-id="3224:490">
      <div
        className="template-section__visual"
        data-node-id="3224:491"
        data-anim-state="init"
        ref={visualRef}
      >
        <div className="spic">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="72"
            height="72"
            viewBox="0 0 72 72"
            fill="none"
          >
            <g clip-path="url(#clip0_3284_250)">
              <path
                d="M50.8224 21.5203L24.725 11.9048C22.3328 11.0234 19.6543 12.2595 18.7729 14.6518L9.1494 40.7709C8.26799 43.1632 9.51214 45.8199 11.9044 46.7013L46.7009 59.5219C49.0931 60.4033 51.7716 59.1672 52.653 56.7749L59.0633 39.3767L50.8224 21.5203ZM13.499 42.3735L23.1224 16.2544L47.045 25.0686L43.0386 35.9425L53.9125 39.9489L48.2954 55.1941L13.499 42.3735Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_3284_250">
                <rect
                  width="55.6248"
                  height="55.6248"
                  fill="white"
                  transform="translate(19.2309) rotate(20.2261)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>

        <div className="bpic">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="86"
            height="86"
            viewBox="0 0 86 86"
            fill="none"
          >
            <g clip-path="url(#clip0_3284_253)">
              <path
                d="M48.0963 17.3091L14.2889 26.3678C11.1899 27.1982 9.3337 30.4131 10.1641 33.5122L19.2303 67.3477C20.0607 70.4467 23.2681 72.2747 26.3671 71.4444L71.4436 59.3661C74.5426 58.5358 76.3988 55.3208 75.5684 52.2218L69.5293 29.6835L48.0963 17.3091ZM24.8649 65.838L15.7986 32.0024L46.7888 23.6986L50.5632 37.785L64.6496 34.0106L69.9414 53.7597L24.8649 65.838Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_3284_253">
                <rect
                  width="70"
                  height="70"
                  fill="white"
                  transform="translate(0 18.1173) rotate(-15)"
                />
              </clipPath>
            </defs>
          </svg>
        </div>

        <div className="template-rings-inner">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="183"
            height="183"
            viewBox="0 0 183 183"
            fill="none"
          >
            <path
              d="M91.4028 0C141.883 0 182.806 40.9225 182.806 91.4028C182.806 141.883 141.883 182.806 91.4028 182.806C40.9225 182.806 0 141.883 0 91.4028C0 40.9225 40.9225 0 91.4028 0Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="template-rings-outter">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="286"
            height="286"
            viewBox="0 0 286 286"
            fill="none"
          >
            <path
              d="M142.729 0C221.556 0 285.458 63.902 285.458 142.729C285.458 221.556 221.556 285.458 142.729 285.458C63.902 285.458 0 221.556 0 142.729C0 63.902 63.902 0 142.729 0Z"
              fill="white"
              fill-opacity="0.4"
            />
          </svg>
        </div>
        <div className="template-rings-outter2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="286"
            height="286"
            viewBox="0 0 286 286"
            fill="none"
          >
            <path
              d="M142.729 0C221.556 0 285.458 63.902 285.458 142.729C285.458 221.556 221.556 285.458 142.729 285.458C63.902 285.458 0 221.556 0 142.729C0 63.902 63.902 0 142.729 0Z"
              fill="white"
              fill-opacity="0.4"
            />
          </svg>
        </div>

        <div
          className="template-upload-card template-upload-card--back"
          data-node-id="3224:506"
        >
          <div className="template-upload-card__row">
            <div className="template-file-icon template-file-icon--back">
              <img src={imgNote} alt="" />
            </div>
            <span>Presentation title.pptx</span>
            <img src={imgClose} alt="" className="template-close" />
          </div>
          <p>
            Untitled Presentation Project Document Title Untitled Presentati...
          </p>
        </div>

        <div className="template-upload-card" data-node-id="3224:516">
          <div className="template-upload-card__row">
            <div className="template-file-icon">
              <img src={imgNote1} alt="" />
            </div>
            <span>Presentation title.pptx</span>
            <img src={imgClose1} alt="" className="template-close" />
          </div>
          <p>
            Untitled Presentation Project Document Title Untitled Presentati...
          </p>
        </div>

        <div className="template-center-logo">
          <img src={bgkimg} alt="" />
        </div>

        <div className="template-pill template-pill--style">
          <img src={imgStyleIcon} alt="" />
          <span>Style</span>
        </div>
        <div className="template-pill template-pill--color">
          <img src={imgColorIcon} alt="" />
          <span>Color</span>
        </div>
        <div className="template-pill template-pill--font">
          <img src={imgFontIcon} alt="" />
          <span>Font</span>
        </div>
        <div className="template-pill template-pill--layout">
          <img src={imgLayoutIcon} alt="" />
          <span>Layout</span>
        </div>

        <div className="template-blur-chip template-blur-chip--top-left" />
        <div className="template-blur-chip template-blur-chip--top-right" />
        <div className="template-blur-chip template-blur-chip--bottom-left" />

        {/* <img src={imgArrow} alt="" className="template-arrow" /> */}
      </div>

      <div className="template-section__content" data-node-id="3224:564">
        <div className="template-section__header" data-node-id="3224:565">
          <h2 data-node-id="3224:566">Built from your templates</h2>
          <p data-node-id="3224:567">
            Upload your pptx template once. okslides generates every future
            presentation in your exact style - fonts, colors, layouts, all
            consistent.
          </p>
        </div>

        <div className="template-section__body" data-node-id="3224:568">
          <ul data-node-id="3224:569">
            <li data-node-id="3224:570">
              <span className="check">✓</span>
              <span>Upload any .pptx template and learn its style</span>
            </li>
            <li data-node-id="3224:575">
              <span className="check">✓</span>
              <span>New presentations follow your template automatically</span>
            </li>
            <li data-node-id="3224:580">
              <span className="check">✓</span>
              <span>Choose from your template library</span>
            </li>
          </ul>

          <button
            className="template-section__cta"
            type="button"
            data-node-id="3224:585"
          >
            <span>Upload Template</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8 12H16M16 12L12.8 8.8M16 12L12.8 15.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default TemplateSection;
