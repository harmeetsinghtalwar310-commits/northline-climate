"use client";

import Link from "next/link";
import type { ReactNode, MouseEventHandler } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-house active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-contrast hover:shadow-[0_10px_40px_-10px_var(--a)]",
  outline: "border border-line text-fg hover:border-accent hover:bg-accent hover:text-accent-contrast",
  ghost: "text-fg hover:bg-surface",
  light: "bg-paper-100 text-navy-950 hover:bg-white",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.86rem]",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-[3.75rem] px-8 text-[1.02rem]",
};

export type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  variant?: Variant;
  size?: Size;
  icon?: IconName | null;
  iconLeft?: IconName;
  magnetic?: boolean;
  glow?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
  cursor?: string;
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon = "arrowRight",
  iconLeft,
  magnetic = false,
  glow = false,
  className,
  type = "button",
  disabled,
  cursor,
  ...rest
}: ButtonProps) {
  const cls = cn(base, variants[variant], sizes[size], glow && "glow-cta", className);

  const inner = (
    <>
      {iconLeft && <Icon name={iconLeft} size={size === "lg" ? 20 : 18} className="-ml-1 shrink-0" />}
      {/* Label rolls up on hover */}
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-house group-hover/btn:-translate-y-[110%]">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-[110%] transition-transform duration-500 ease-house group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon && (
        <span className="relative -mr-1 block h-[18px] w-[18px] shrink-0 overflow-hidden">
          <Icon
            name={icon}
            size={18}
            className="absolute inset-0 transition-transform duration-500 ease-house group-hover/btn:translate-x-[130%]"
          />
          <Icon
            name={icon}
            size={18}
            className="absolute inset-0 -translate-x-[130%] transition-transform duration-500 ease-house group-hover/btn:translate-x-0"
          />
        </span>
      )}
    </>
  );

  const isExternal = href ? /^(tel:|sms:|mailto:|https?:)/.test(href) : false;
  const el = href ? (
    isExternal ? (
      <a href={href} className={cls} onClick={onClick} data-cursor={cursor} {...rest}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls} onClick={onClick} data-cursor={cursor} {...rest}>
        {inner}
      </Link>
    )
  ) : (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} data-cursor={cursor} {...rest}>
      {inner}
    </button>
  );

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/** A quiet inline link with an animated arrow. */
export function TextLink({
  href,
  children,
  className,
  onClick,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const cls = cn(
    "group/link inline-flex items-center gap-2 font-semibold text-fg transition-colors duration-300 hover:text-accent",
    className,
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Icon
        name="arrowUpRight"
        size={17}
        className="transition-transform duration-500 ease-house group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </>
  );
  if (!href) {
    return (
      <button type="button" className={cls} onClick={onClick}>
        {inner}
      </button>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {inner}
    </Link>
  );
}
