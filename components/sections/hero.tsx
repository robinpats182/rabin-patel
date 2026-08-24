"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, Link, Code2, MapPin } from "lucide-react";
import { profile } from "@/lib/profile";
import { EmailButton } from "@/components/ui/email-button";

gsap.registerPlugin(ScrollTrigger);

function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span className="word-mask" key={`${word}-${i}`}>
      <span className="word-inner">{word}&nbsp;</span>
    </span>
  ));
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ledeRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanupMagnetic: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const wordEls = headingRef.current?.querySelectorAll(".word-inner");

      if (reduced) {
        gsap.set(
          [wordEls ?? [], ledeRef.current, actionsRef.current, metaRef.current, visualRef.current],
          { opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0, clearProps: "all" },
        );
        return;
      }

      gsap.set(headingRef.current, { perspective: 600 });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        wordEls ?? [],
        { opacity: 0, yPercent: 130, rotateX: -90 },
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          transformOrigin: "50% 100%",
          duration: 0.9,
          stagger: 0.07,
        },
      )
        .fromTo(ledeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.5")
        .fromTo(actionsRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
        .fromTo(metaRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
        .fromTo(
          visualRef.current,
          { opacity: 0, scale: 0.85, rotate: -4 },
          { opacity: 1, scale: 1, rotate: 0, duration: 1 },
          "-=0.7",
        );

      gsap.to(glowRef.current, {
        x: 40,
        y: -30,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      const visual = visualRef.current;
      if (visual) {
        const onMove = (e: MouseEvent) => {
          const rect = visual.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(visual, {
            rotateY: relX * 14,
            rotateX: -relY * 14,
            duration: 0.6,
            ease: "power2.out",
          });
        };
        const onLeave = () => {
          gsap.to(visual, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)",
          });
        };

        sectionRef.current?.addEventListener("mousemove", onMove);
        sectionRef.current?.addEventListener("mouseleave", onLeave);
        gsap.set(visual, { transformPerspective: 800, transformStyle: "preserve-3d" });

        cleanupMagnetic = () => {
          sectionRef.current?.removeEventListener("mousemove", onMove);
          sectionRef.current?.removeEventListener("mouseleave", onLeave);
        };
      }

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinWrapRef.current,
          start: "top top",
          end: "+=40%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      const actionsRect = actionsRef.current?.getBoundingClientRect();
      const visualRect = visualRef.current?.getBoundingClientRect();
      const deltaX =
        actionsRect && visualRect
          ? visualRect.left - actionsRect.left - actionsRect.width - 24
          : 0;
      const deltaY =
        actionsRect && visualRect
          ? visualRect.top + visualRect.height / 2 - (actionsRect.top + actionsRect.height / 2)
          : 0;

      scrollTl
        .to([headingRef.current, ledeRef.current, metaRef.current], { y: -160, stagger: 0.03, duration: 2, opacity: 0 }, 0)
        .to(actionsRef.current, { x: deltaX, y: deltaY, scale: 1.25, duration: 2, ease: "power2.inOut" }, 0)
        .to(visualRef.current, { scale: 1.4, duration: 2 }, 0);
    }, sectionRef);

    return () => {
      cleanupMagnetic?.();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pinWrapRef} className="hero-pin-wrap">
      <section className="hero" ref={sectionRef}>
        <div ref={glowRef} className="hero-glow" aria-hidden="true" />

        <div className="hero-copy">
          <h1 ref={headingRef} className="split-heading">
            {splitWords("There’s usually a simpler way.")}
            <br />
            <em>{splitWords("I like finding it.")}</em>
          </h1>

          <p className="lede" ref={ledeRef}>
            {profile.value}
          </p>

          <div className="hero-actions" ref={actionsRef}>
            <a className="button button-primary" href={profile.cv} download>
              Download CV <Download />
            </a>
            <EmailButton />
            <div className="socials">
              <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Link />
              </a>
              <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer">
                <Code2 />
              </a>
            </div>
          </div>

          <div className="hero-meta" ref={metaRef}>
            <span>
              <MapPin />
              {profile.location}
            </span>
            <span className="status">
              <i />
              {profile.availability}
            </span>
          </div>
        </div>

        <div className="hero-visual" ref={visualRef}>
          <div className="hero-image-placeholder">
            <img src="/BBB.jpg" alt="Portrait of Rabin Patel" className="hero-image" />
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <p>
              <span><strong>Rabin Patel</strong><img src="/nepalese-flag.svg" alt="Nepalese" className="ctry" /></span>
              <br />
              <span className="eyebrow" ref={eyebrowRef}>
                Fullstack Developer / AI & Automation
              </span>
            </p>
            <span className="note-arrow">↘</span>
          </div>
        </div>
      </section>
    </div>
  );
}