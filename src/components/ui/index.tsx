"use client";
import { clsx } from "clsx";

/* ─── Button ─── */
type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: "button" | "a";
  href?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] text-white shadow-[0_4px_14px_rgba(79,140,255,0.35)] hover:shadow-[0_8px_24px_rgba(79,140,255,0.45)] hover:-translate-y-0.5",
  secondary:
    "bg-[#EFF6FF] text-[#4F8CFF] border border-[#DBEAFE] hover:bg-[#DBEAFE]",
  ghost:
    "text-slate-600 hover:text-[#4F8CFF] hover:bg-[#EFF6FF]",
  outline:
    "border border-[#4F8CFF] text-[#4F8CFF] hover:bg-[#EFF6FF]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center gap-2 rounded-full font-semibold font-[family-name:var(--font-display)] transition-all duration-200 cursor-pointer",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ─── Badge ─── */
type BadgeVariant = "blue" | "green" | "yellow" | "gray" | "white";

const badgeVariants: Record<BadgeVariant, string> = {
  blue: "bg-[#EFF6FF] text-[#4F8CFF]",
  green: "bg-[#ECFDF5] text-[#059669]",
  yellow: "bg-[#FFFBEB] text-[#D97706]",
  gray: "bg-slate-100 text-slate-600",
  white: "bg-white/20 text-white backdrop-blur-sm",
};

export function Badge({
  variant = "blue",
  children,
  className,
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ─── Card ─── */
export function Card({
  children,
  className,
  hover = false,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        "bg-white border border-slate-200 rounded-2xl p-6 shadow-sm",
        hover && "transition-all duration-200 hover:shadow-[0_8px_32px_rgba(79,140,255,0.15)] hover:-translate-y-1 cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ─── Progress Bar ─── */
export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={clsx("h-2 bg-slate-100 rounded-full overflow-hidden", className)}>
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}

/* ─── Section Label ─── */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-[#EFF6FF] text-[#4F8CFF] border border-[#DBEAFE] rounded-full px-3.5 py-1 text-xs font-bold tracking-wide mb-4">
      {children}
    </span>
  );
}

/* ─── Avatar placeholder ─── */
export function Avatar({
  name,
  gradient = "from-[#4F8CFF] to-[#8EC5FF]",
  size = "md",
}: {
  name: string;
  gradient?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeMap = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };
  return (
    <div
      className={clsx(
        "rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br flex-shrink-0",
        gradient,
        sizeMap[size]
      )}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

/* ─── Input ─── */
export function Input({
  icon,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { icon?: string }) {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
          {icon}
        </span>
      )}
      <input
        className={clsx(
          "w-full border border-slate-200 rounded-xl py-2.5 pr-3 text-sm text-slate-800 bg-white outline-none transition-all focus:border-[#4F8CFF] focus:shadow-[0_0_0_3px_rgba(79,140,255,0.12)] placeholder:text-slate-400",
          icon ? "pl-9" : "pl-3",
          className
        )}
        {...props}
      />
    </div>
  );
}

/* ─── Tabs ─── */
export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-1 bg-slate-100 rounded-full p-1 overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={clsx(
            "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            active === t.id
              ? "bg-white text-[#4F8CFF] font-semibold shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
