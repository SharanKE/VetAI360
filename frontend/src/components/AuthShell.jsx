import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Shield } from "lucide-react";

export default function AuthShell({ title, subtitle, children }) {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  function handleMouseMove(e) {
    setMousePos({ x: e.clientX, y: e.clientY });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F5F8FF] px-4 py-12 text-[#3C3C3C]"
    >
      {/* Dynamic Cursor Spotlight (Follows mouse smoothly) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 123, 255, 0.08), transparent 80%)`,
        }}
      />

      {/* Soft Ambient Light Orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[520px] -translate-x-1/2 rounded-full bg-[#124C60]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-[#007BFF]/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <Link to="/landing" className="mb-6 block text-center group cursor-pointer">
          <div className="mx-auto mb-3 flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-105">
            <Logo variant="orbital" className="h-14 w-14" />
          </div>
          <h1 className="font-display text-2xl font-black tracking-tight text-[#124C60] transition-colors duration-200">
            VetAI <span className="text-[#007BFF]">360</span>
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#6C757D]">
            Smart Veterinary Healthcare Platform
          </p>
        </Link>

        {/* Auth Card adhering strictly to Bharat Pashudhan Token System */}
        <div className="rounded-[20px] border border-[#CCCCCC]/80 bg-white p-7 shadow-[rgba(0,0,0,0.12)_0px_3px_6px_0px] transition-all duration-300 hover:shadow-[rgba(0,0,0,0.16)_0px_6px_12px_0px] sm:p-9">
          <div className="mb-6 border-b border-[#CCCCCC]/40 pb-4">
            <h2 className="font-display text-xl font-bold text-[#124C60]">{title}</h2>
            {subtitle && (
              <p className="mt-1 text-xs font-medium text-[#6C757D] leading-relaxed">{subtitle}</p>
            )}
          </div>

          <div>{children}</div>
        </div>

        {/* Institutional Footer */}
        <p className="mt-6 text-center text-xs font-medium text-[#6C757D]">
          PES Institute of Technology and Management &bull; Dept. of CSE
        </p>
      </div>
    </div>
  );
}
