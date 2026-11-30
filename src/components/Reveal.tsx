import { ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "fade" | "scale";
}

/**
 * Declarative entrance marker consumed by GlobalReveal. No hidden SSR markup,
 * duplicate observer, persistent transform layer or hydration dependency.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  variant = "fade-up",
}: RevealProps) {
  return (
    <Tag
      className={cn(className)}
      data-reveal=""
      data-motion-variant={variant}
      data-motion-delay={delay || undefined}
    >
      {children}
    </Tag>
  );
}
