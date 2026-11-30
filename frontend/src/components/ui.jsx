// Bharat Pashudhan (Government of India / NDLM) Compliant UI Component Library
// Tokens: --primary (#007BFF), --secondary (#6C757D), color-1 (#3C3C3C), color-2 (#124C60),
// color-5 (#CCCCCC), color-6 (#F5F8FF), color-7 (#FFFFFF), radius-sm (5px), radius-md (20px)

export function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-[20px] border border-[#CCCCCC]/60 bg-white p-6 shadow-[rgba(0,0,0,0.06)_0px_3px_6px_0px] transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-8 flex items-start justify-between gap-4 border-b border-[#CCCCCC]/40 pb-5">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#124C60]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm font-medium text-[#6C757D]">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

export function Button({ children, variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[5px] px-4 py-2.5 text-sm font-semibold transition-all duration-200 shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  const variants = {
    primary: "bg-[#007BFF] text-white hover:bg-[#0069D9] border border-[#0069D9]/40",
    secondary: "bg-[#124C60] text-white hover:bg-[#0E3B4B] border border-[#0E3B4B]/50",
    danger: "bg-[#DC2626] text-white hover:bg-[#B91C1C] border border-[#B91C1C]/40",
    ghost: "text-[#124C60] hover:bg-[#F5F8FF] hover:text-[#007BFF]",
    outline: "border border-[#007BFF] text-[#007BFF] bg-white hover:bg-[#F5F8FF]",
  };
  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Input({ label, className = "", ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3C3C3C]">{label}</span>}
      <input
        className={`w-full rounded-[5px] border border-[#CCCCCC] bg-white px-3 py-2.5 text-sm text-[#3C3C3C] outline-none transition-all duration-200 placeholder:text-[#6C757D]/60 focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 ${className}`}
        {...props}
      />
    </label>
  );
}

export function Select({ label, children, className = "", ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3C3C3C]">{label}</span>}
      <select
        className={`w-full rounded-[5px] border border-[#CCCCCC] bg-white px-3 py-2.5 text-sm text-[#3C3C3C] outline-none transition-all duration-200 focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Textarea({ label, className = "", ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#3C3C3C]">{label}</span>}
      <textarea
        className={`w-full rounded-[5px] border border-[#CCCCCC] bg-white px-3 py-2.5 text-sm text-[#3C3C3C] outline-none transition-all duration-200 placeholder:text-[#6C757D]/60 focus:border-[#007BFF] focus:ring-2 focus:ring-[#007BFF]/20 ${className}`}
        {...props}
      />
    </label>
  );
}

const SEVERITY_STYLES = {
  low: "bg-[#F5F8FF] text-[#007BFF] border border-[#007BFF]/30",
  medium: "bg-[#FEF3C7] text-[#D97706] border border-[#F59E0B]/40",
  high: "bg-[#FFEDD5] text-[#EA580C] border border-[#EA580C]/40",
  critical: "bg-[#FEE2E2] text-[#DC2626] border border-[#DC2626]/40",
};

export function SeverityBadge({ severity }) {
  return (
    <span
      className={`inline-flex items-center rounded-[5px] px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
        SEVERITY_STYLES[severity] || SEVERITY_STYLES.low
      }`}
    >
      {severity}
    </span>
  );
}

export function EmptyState({ title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#CCCCCC] bg-[#F5F8FF]/80 px-6 py-14 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#124C60]/10 text-xl text-[#124C60]">
        📋
      </div>
      <p className="font-display text-base font-bold text-[#124C60]">{title}</p>
      {subtitle && <p className="mt-1.5 max-w-sm text-sm text-[#6C757D]">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div className="mb-4 rounded-[5px] border border-[#DC2626]/30 bg-red-50 px-4 py-3 text-sm font-semibold text-[#DC2626]">
      ⚠️ {message}
    </div>
  );
}
