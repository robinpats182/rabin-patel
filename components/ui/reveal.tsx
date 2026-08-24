"use client";

import { useInView } from "@/hooks/use-in-view";

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} ${inView ? "is-visible" : ""}`}>
      {children}
    </div>
  );
}