"use client";

import Link from "next/link";
import { HTMLAttributeAnchorTarget, ReactNode, useRef } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  target?: HTMLAttributeAnchorTarget;
  className?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  target,
  className
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    node.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = "translate(0px, 0px)";
    }
  };

  const buttonClassName = `magnetic-button magnetic-button--${variant}${className ? ` ${className}` : ""}`;
  const external = href.startsWith("http");

  if (external) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={buttonClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      target={target}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={buttonClassName}
    >
      {children}
    </Link>
  );
}
