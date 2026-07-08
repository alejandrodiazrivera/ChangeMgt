import { motion, type MotionProps } from "framer-motion";
import type { ReactNode } from "react";

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "h1" | "h2" | "h3" | "span";
  once?: boolean;
}) {
  const Comp = motion[as] as React.ComponentType<MotionProps & { className?: string }>;
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px" }}
      custom={delay}
      variants={variants}
      className={className}
    >
      {children}
    </Comp>
  );
}