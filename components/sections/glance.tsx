"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/profile";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { value: profile.years, label: "professional experience" },
  { value: profile.languages, label: "languages" },
  { value: profile.authorization, label: "work status" },
];

export function Glance() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const factRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([introRef.current, ...factRefs.current, ...dividerRefs.current], {
          opacity: 1,
          clearProps: "all",
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power4.out" },
      });

      tl.from(introRef.current, { opacity: 0, y: 24, duration: 0.6 });

      factRefs.current.forEach((fact, i) => {
        if (!fact) return;
        const valueEl = fact.querySelector(".fact-value");
        const labelEl = fact.querySelector(".fact-label");

        tl.from(
          fact,
          { opacity: 0, y: 40, duration: 0.7 },
          i === 0 ? "-=0.3" : "-=0.5",
        )
          .from(valueEl, { opacity: 0, y: 14, duration: 0.5 }, "<+0.1")
          .from(labelEl, { opacity: 0, duration: 0.4 }, "<+0.15");

        // count-up only if the stat starts with a number (e.g. "3+ years")
        const raw = valueEl?.textContent ?? "";
        const match = raw.match(/^(\d+)(.*)$/);
        if (match && valueEl) {
          const target = parseInt(match[1], 10);
          const suffix = match[2];
          const counter = { n: 0 };
          tl.to(
            counter,
            {
              n: target,
              duration: 1,
              ease: "power2.out",
              onUpdate: () => {
                valueEl.textContent = `${Math.round(counter.n)}${suffix}`;
              },
            },
            "<",
          );
        }
      });

      dividerRefs.current.forEach((div, i) => {
        if (!div) return;
        tl.from(
          div,
          { scaleY: 0, duration: 0.6, ease: "power2.out" },
          i === 0 ? "-=1.2" : "<",
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="glance" aria-label="At a glance" ref={sectionRef}>
      <div className="glance-intro" ref={introRef}>
        <p className="eyebrow">At a glance</p>
        <p>
          Some useful context
          <br />
          before we talk.
        </p>
      </div>
      <div className="facts">
        {facts.map((fact, i) => (
          <div key={fact.label} className="fact-wrap">
            {i > 0 && (
              <div
                className="fact-divider"
                ref={(el) => { dividerRefs.current[i] = el; }}
              />
            )}
            <div
              ref={(el) => { factRefs.current[i] = el; }}
            >
              <strong className="fact-value">{fact.value}</strong>
              <span className="fact-label">{fact.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}