import React from "react";
import { Search } from "lucide-react";
import { Star } from "lucide-react";
import { FilePlus } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Play } from "lucide-react";
import { ArrowRight } from "lucide-react";

// Color constants
const DARK_GREEN = "#1a3d1a";
const HOVER_GREEN = "#2a5a2a";
const ORANGE = "#E86A10";
const ORANGE_HOVER = "#d45e0d";
const BG_LIGHT = "#EFFDF0";

// Keyframe animations
const animationStyles = `
@keyframes animate-fade-up {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes animate-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes animate-slide-up {
  from { opacity: 0; transform: translateY(60px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes animate-slide-in-left {
  from { opacity: 0; transform: translateX(-40px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes animate-slide-in-right {
  from { opacity: 0; transform: translateX(40px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes animate-text-reveal {
  from { opacity: 0; transform: translateY(40px) skewY(3deg) blur(4px); }
  to { opacity: 1; transform: none; }
}

@keyframes animate-word-pop {
  0% { opacity: 0; transform: translateY(60px) scale(0.7) rotate(-4deg) blur(8px); }
  50% { transform: translateY(-20px) scale(1.1) rotate(2deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes animate-scale-in {
  from { transform: scale(0.85); }
  to { transform: scale(1); }
}

@keyframes animate-photo-reveal {
  from { opacity: 0; transform: translateY(80px) scale(1.02); }
  to { opacity: 1; transform: none; }
}
`;

// Add styles to head
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = animationStyles;
  document.head.appendChild(style);
}

const Hero: React.FC = () => {
  return (
    <section className="flex-1 flex flex-col overflow-hidden relative">
      {/* Text layer - centered */}
      <div className="z-5 flex-1 flex flex-col items-center pt-24 lg:pt-[5.4rem]">
        {/* Heading with staggered words */}
        <h1 className="text-center">
          <span className="inline-block animate-word-pop delay-100" style={{ color: DARK_GREEN }}>Everything</span>
          <span className="inline-block animate-word-pop delay-200" style={{ color: DARK_GREEN }}>Your</span>
          <span className="inline-block animate-word-pop delay-300" style={{ color: DARK_GREEN }}>Pets</span>
          <span className="inline-block animate-word-pop delay-400" style={{ color: DARK_GREEN }}>Love</span>
        </h1>

        {/* Explore Products button */}
        <button
          className="mt-8 px-6 py-3 bg-orange-500 text-white font-medium rounded-full hover:bg-orange-600 transition-colors"
        >
          Explore Products
        </button>
      </div>

      {/* Left product card - absolute position */}
      <div
        className="absolute top-1 left-12 lg:top-[50px] lg:left-12"
        style={{ width: "clamp(160px,14vw,260px)" }}
      >
        {/* Product image */}
        <div className="relative aspect-[260/257] rounded-2xl overflow-hidden">
          <img
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a75bee00-fdf6-4e83-9c3e-ba88a9d5642b.png"
            alt="Cozy Cat House"
            className="w-full h-full object-cover"
          />
          {/* Arrow button bottom-right */}
          <button
            className="absolute -bottom-1 -right-1 rounded-full bg-darkgreen text-white w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: DARK_GREEN }}
          >
            <FiArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Text below product */}
        <div className="mt-2 text-center">
          <p className="text-gray-700 text-xs font-medium">Cozy Cat House</p>
          <p className="text-dark-green font-bold">$49.99</p>
        </div>
      </div>

      {/* Right video card - absolute position */}
      <div
        className="absolute top-1 right-1 lg:top-[50px] lg:right-12"
        style={{ width: "clamp(120px,10vw,177px)" }}
      >
        {/* Video card image */}
        <div className="relative rounded-2xl overflow-hidden aspect-[177/287]">
          <img
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e67677a2-48b5-40e2-b861-28d664bc9fa9.png"
            alt="Product Reviews Video"
            className="w-full h-full object-cover"
          />
          {/* Play button */}
          <button
            className="absolute bottom-2 right-2 rounded-full bg-darkgreen text-white w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: DARK_GREEN }}
          >
            <FiPlay className="h-4 w-4" />
          </button>
        </div>

        {/* Text below video card */}
        <div className="mt-2 text-center">
          <p className="text-sm text-gray-600">Watch Product Reviews on TikTok and YouTube</p>
        </div>
      </div>

      {/* Bottom 3 images - absolute position */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 flex items-end gap-0"
        style={{ padding: "0 12px" }}
      >
        <div className="flex-1">
          <img
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6a249254-ec58-446a-b0ef-7891127a4b00.png"
            alt="Bottom left"
            className="w-full h-auto block rounded-2xl"
            style={{ maxHeight: "min(70vh, 55vw)" }}
          />
        </div>
        <div className="flex flex-[1.265]">
          <img
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/113da02d-94bb-41bc-b756-cb72bcfe69f5.png"
            alt="Bottom center"
            className="w-full h-auto block rounded-2xl"
            style={{ maxHeight: "min(85vh, 70vw)" }}
          />
        </div>
        <div className="flex-1">
          <img
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b5366862-3dab-46dc-82d0-5b8e6ce9bced.png"
            alt="Bottom right"
            className="w-full h-auto block rounded-2xl"
            style={{ maxHeight: "min(70vh, 55vw)" }}
          />
        </div>
      </div>

      {/* Overlays on bottom images - they need to be inside or overlay the images */}
      {/* Left overlay - 98K+ stat with avatar stack */}
      <div
        className="absolute bottom-[clamp(20px,4vh,50px)] left-12 lg:bottom-[clamp(20px,4vh,50px)]"
      >
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-xs">98K+</span>
          <div className="relative w-6 h-6 rounded-full bg-green-600">
            <FiPlus className="absolute top-1 left-1/2 -translate-x-1/2 text-white text-xs" />
          </div>
        </div>
      </div>

      {/* Center overlay - Best Products for Your Pet + Explore Products button */}
      <div
        className="absolute bottom-[clamp(20px,4vh,50px)] left-1/3 lg:left-1/3 lg:w-1/3 lg:translate-x-1/2"
      >
        <div className="text-white">
          <p className="text-xs font-medium">Best Products for Your Pet</p>
          <button
            className="mt-1 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full hover:bg-orange-600 transition-colors"
          >
            Explore Products <FiArrowRight className="h-3 w-3 ml-1" />
          </button>
        </div>
      </div>

      {/* Right overlay - 4.6 rating with star */}
      <div
        className="absolute bottom-[clamp(20px,4vh,50px)] right-12 lg:bottom-[clamp(20px,4vh,50px)] lg:right-12"
      >
        <div className="flex items-center gap-1">
          <FiStar className="h-4 w-4 text-orange-400" />
          <span className="text-white font-bold text-xs">4.6</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;