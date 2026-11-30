// VetAI 360 - Official Vector Brandmark Component
// Default variant: "orbital" (Option 3 - 360° Orbital Smart Paw)
// Available variants: "orbital" (Active Default), "shield", "steth", "hex"

export default function Logo({ variant = "orbital", className = "h-9 w-9", showText = false, textClassName = "" }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${className} flex-shrink-0 flex items-center justify-center`}>
        {variant === "shield" && (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="logo-shield-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#124C60" />
                <stop offset="100%" stopColor="#082733" />
              </linearGradient>
              <linearGradient id="logo-shield-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#007BFF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            {/* Outer Badge */}
            <circle cx="50" cy="50" r="46" fill="url(#logo-shield-bg)" stroke="url(#logo-shield-ring)" strokeWidth="3" />
            <circle cx="50" cy="50" r="41" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 2" />

            {/* Animal Silhouette (Bovine & Canine) */}
            <path d="M38 32 C38 28, 48 24, 54 26 C62 28, 68 36, 66 45 C64 54, 58 60, 52 64 L50 74 L44 74 L42 63 C36 58, 38 46, 38 32 Z" fill="#FFFFFF" />
            <path d="M30 40 C32 36, 36 34, 40 36 L38 46 C35 48, 32 46, 30 40 Z" fill="#38BDF8" />
            <path d="M68 40 C66 36, 62 34, 58 36 L60 46 C63 48, 66 46, 68 40 Z" fill="#38BDF8" />

            {/* AI Network Nodes & ECG Pulse */}
            <circle cx="28" cy="62" r="3" fill="#007BFF" />
            <circle cx="36" cy="72" r="2.5" fill="#38BDF8" />
            <circle cx="64" cy="72" r="2.5" fill="#38BDF8" />
            <circle cx="72" cy="62" r="3" fill="#007BFF" />
            <line x1="28" y1="62" x2="36" y2="72" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="36" y1="72" x2="44" y2="70" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="56" y1="70" x2="64" y2="72" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="64" y1="72" x2="72" y2="62" stroke="#38BDF8" strokeWidth="1.5" />

            {/* ECG Pulse Wave */}
            <path d="M44 70 L47 66 L50 74 L53 68 L56 70" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}

        {variant === "steth" && (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="logo-steth-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F0FF" />
                <stop offset="100%" stopColor="#007BFF" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="#0A1420" stroke="url(#logo-steth-grad)" strokeWidth="3" />
            <path d="M30 32 L30 46 C30 58, 42 66, 50 66 C58 66, 70 58, 70 46 L70 32" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="30" cy="30" r="3.5" fill="#00F0FF" />
            <circle cx="70" cy="30" r="3.5" fill="#00F0FF" />
            <circle cx="50" cy="74" r="6" fill="#007BFF" />
            <circle cx="50" cy="74" r="2.5" fill="#FFFFFF" />
            <path d="M35 48 L44 48 L47 38 L50 56 L53 44 L56 48 L65 48" fill="none" stroke="#00F0FF" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}

        {variant === "orbital" && (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="logo-orb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D284" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <radialGradient id="logo-orb-bg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0E2820" />
                <stop offset="100%" stopColor="#06120E" />
              </radialGradient>
            </defs>
            {/* Outer Protective Shell */}
            <circle cx="50" cy="50" r="46" fill="url(#logo-orb-bg)" stroke="#00D284" strokeWidth="2.5" />
            
            {/* 360 Counter-Orbit Dashed Data Ring */}
            <ellipse cx="50" cy="50" rx="38" ry="16" fill="none" stroke="#00D284" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="3 3" transform="rotate(32 50 50)" />
            
            {/* Primary 360 Orbital Ring */}
            <ellipse cx="50" cy="50" rx="42" ry="18" fill="none" stroke="url(#logo-orb-grad)" strokeWidth="3" strokeLinecap="round" transform="rotate(-28 50 50)" />
            
            {/* IoT Telemetry Satellite Nodes */}
            <circle cx="79" cy="34" r="3.8" fill="#00D284" />
            <circle cx="21" cy="66" r="3.2" fill="#38BDF8" />
            <circle cx="68" cy="74" r="2.5" fill="#10B981" />

            {/* Smart Biometric Paw Print */}
            <ellipse cx="50" cy="58" rx="13" ry="9.5" fill="#FFFFFF" />
            <ellipse cx="35" cy="44" rx="4.5" ry="6.5" fill="#00D284" transform="rotate(-20 35 44)" />
            <ellipse cx="44" cy="36" rx="4.5" ry="7" fill="#10B981" transform="rotate(-7 44 36)" />
            <ellipse cx="56" cy="36" rx="4.5" ry="7" fill="#10B981" transform="rotate(7 56 36)" />
            <ellipse cx="65" cy="44" rx="4.5" ry="6.5" fill="#00D284" transform="rotate(20 65 44)" />
          </svg>
        )}

        {variant === "hex" && (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            <defs>
              <linearGradient id="logo-hex-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#124C60" />
              </linearGradient>
            </defs>
            <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill="#0A1826" stroke="url(#logo-hex-grad)" strokeWidth="3" />
            <path d="M50 26 L66 42 L60 62 L50 72 L40 62 L34 42 Z" fill="#FFFFFF" />
            <path d="M34 42 L24 34 L30 48 Z" fill="#38BDF8" />
            <path d="M66 42 L76 34 L70 48 Z" fill="#38BDF8" />
            <rect x="47" y="44" width="6" height="16" fill="#007BFF" rx="1.5" />
            <rect x="42" y="49" width="16" height="6" fill="#007BFF" rx="1.5" />
          </svg>
        )}
      </div>

      {showText && (
        <div className={`leading-none ${textClassName}`}>
          <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
            VetAI <span className="text-[#38BDF8]">360</span>
          </span>
          <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
            Smart Veterinary Healthcare
          </span>
        </div>
      )}
    </div>
  );
}
