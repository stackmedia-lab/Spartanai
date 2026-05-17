"use client";
import { useEffect, useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  threshold?: number;
  animation?: "fadeUp" | "fadeIn" | "scaleIn" | "slideLeft";
}

export default function Reveal({ children, className = "", style = {}, delay = 0, threshold = 0.12, animation = "fadeUp" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const transforms: Record<string, string> = {
      fadeUp: "translateY(36px)",
      fadeIn: "translateY(0)",
      scaleIn: "scale(0.94)",
      slideLeft: "translateX(-28px)",
    };

    el.style.opacity = "0";
    el.style.transform = transforms[animation];
    el.style.transition = `opacity 0.72s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.72s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translate(0) scale(1)";
          obs.unobserve(el);
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, threshold, animation]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
