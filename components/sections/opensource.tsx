"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiPython,
  SiReact,
  SiPostgresql,
  SiDocker,
  SiFastapi,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";
import { Brain } from "lucide-react";
import { profile } from "@/lib/profile";
import { SectionTitle } from "../ui/section-title";

gsap.registerPlugin(ScrollTrigger);

const TOOLS = [
  { icon: SiPython, color: "#3776AB" },
  { icon: SiReact, color: "#61DAFB" },
  { icon: SiPostgresql, color: "#4169E1" },
  { icon: SiDocker, color: "#2496ED" },
  { icon: SiFastapi, color: "#009688" },
  { icon: SiNextdotjs, color: "currentColor" },
  { icon: SiTypescript, color: "#3178C6" },
  { icon: Brain, color: "#EA580C" },
];

const ORBITS = [
  { radius: 34, startAngle: 0, duration: 18, dir: 1 },
  { radius: 34, startAngle: 180, duration: 18, dir: 1 },
  { radius: 22, startAngle: 60, duration: 12, dir: -1 },
  { radius: 22, startAngle: 240, duration: 12, dir: -1 },
  { radius: 46, startAngle: 90, duration: 24, dir: 1 },
  { radius: 46, startAngle: 270, duration: 24, dir: 1 },
  { radius: 14, startAngle: 0, duration: 8, dir: -1 },
  { radius: 14, startAngle: 180, duration: 8, dir: -1 },
];

const DEFAULT_TEXT = {
  label: "Toolkit",
  blurb: "Hover a node to see how and where I've used it.",
};

export function Opensource() {
  const sectionRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const orbitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<SVGLineElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const blurbRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(DEFAULT_TEXT);

  // ---- Slow, easy reveal whenever the active tool changes ----
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to([labelRef.current, blurbRef.current], {
      opacity: 0,
      y: -8,
      duration: 0.35,
    }).fromTo(
      [labelRef.current, blurbRef.current],
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
    );
    return () => {
      tl.kill();
    };
  }, [active]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        iconRefs.current,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 25%",
            toggleActions: "play none none",
            // markers: true,
          },
        },
      );

      if (reduced) return;

      ORBITS.forEach((orbit, i) => {
        const pivot = orbitRefs.current[i];
        const icon = iconRefs.current[i];
        if (!pivot || !icon) return;

        gsap.set(pivot, { rotate: orbit.startAngle });

        const orbitTween = gsap.to(pivot, {
          rotate: `+=${360 * orbit.dir}`,
          duration: orbit.duration,
          ease: "none",
          repeat: -1,
        });
        const counterTween = gsap.to(icon, {
          rotate: `-=${360 * orbit.dir}`,
          duration: orbit.duration,
          ease: "none",
          repeat: -1,
        });
        const depthTween = gsap.to(icon, {
          z: 40,
          scale: 1.15,
          duration: orbit.duration / 2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        const onEnter = () => {
          orbitTween.pause();
          counterTween.pause();
          depthTween.pause();
          gsap.to(icon, { scale: 1.25, duration: 0.35, ease: "power3.out", overwrite: "auto" });
          gsap.to(coreRef.current, { scale: 1.3, duration: 0.4, ease: "power3.out" });

          const field = fieldRef.current;
          const iconRect = icon.getBoundingClientRect();
          const fieldRect = field?.getBoundingClientRect();
          if (field && fieldRect && lineRef.current) {
            const x2 = iconRect.left + iconRect.width / 2 - fieldRect.left;
            const y2 = iconRect.top + iconRect.height / 2 - fieldRect.top;
            gsap.set(lineRef.current, {
              attr: { x2: fieldRect.width / 2, y2: fieldRect.height / 2 },
            });
            gsap.to(lineRef.current, {
              attr: { x2, y2 },
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
            });
          }

          setActive({
            label: profile.toolkit[i]?.label ?? "",
            blurb: profile.toolkit[i]?.blurb ?? "",
          });
        };

        const onLeave = () => {
          orbitTween.resume();
          counterTween.resume();
          depthTween.resume();
          gsap.to(icon, { scale: 1, duration: 0.5, ease: "power2.out", overwrite: "auto" });
          gsap.to(coreRef.current, { scale: 1, duration: 0.5, ease: "power2.out" });
          gsap.to(lineRef.current, { opacity: 0, duration: 0.25 });
          setActive(DEFAULT_TEXT);
        };

        icon.addEventListener("mouseenter", onEnter);
        icon.addEventListener("mouseleave", onLeave);

        cleanups.push(() => {
          icon.removeEventListener("mouseenter", onEnter);
          icon.removeEventListener("mouseleave", onLeave);
          orbitTween.kill();
          counterTween.kill();
          depthTween.kill();
        });
      });
    }, sectionRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section className="section open-source" ref={sectionRef}>
      <SectionTitle kicker="05 / Beyond the day job" title="The toolkit behind the work." />

      <div className="orbit-layout">
        <div className="orbit-stage">
          <div className="orbit-field" ref={fieldRef}>
            <svg className="orbit-lines" aria-hidden="true">
              <line ref={lineRef} x1="50%" y1="50%" x2="50%" y2="50%" opacity={0} />
            </svg>

            <div className="orbit-core" ref={coreRef} aria-hidden="true" />

            {ORBITS.map((orbit, i) => (
              <div
                key={i}
                className="orbit-ring"
                style={{ width: `${orbit.radius * 2}%`, height: `${orbit.radius * 2}%` }}
                aria-hidden="true"
              />
            ))}

            {TOOLS.map((tool, i) => {
              const Icon = tool.icon;
              const orbit = ORBITS[i];
              return (
                <div
                  key={i}
                  className="orbit-pivot"
                  ref={(el) => {
                    orbitRefs.current[i] = el;
                  }}
                >
                  <div className="orbit-arm" style={{ width: `${orbit.radius}%` }}>
                    <div
                      className="interest-tag orbit-icon"
                      ref={(el) => {
                        iconRefs.current[i] = el;
                      }}
                    >
                      <Icon size={22} color={tool.color} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="orbit-readout">
          <div ref={labelRef}>
            <strong>{active.label}</strong>
          </div>
          <p ref={blurbRef}>{active.blurb}</p>
        </div>
      </div>
    </section>
  );
}