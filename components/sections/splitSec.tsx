"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/profile";
import { SectionTitle } from "../ui/section-title";

gsap.registerPlugin(ScrollTrigger);

export function Splitsec() {
  const sectionRef = useRef<HTMLElement>(null);
  const eduListRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [
            ...(eduListRef.current?.querySelectorAll("article") ?? []),
            ...(certsRef.current?.children ?? []),
          ],
          { opacity: 1, x: 0, y: 0, clearProps: "all" },
        );
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 25%",
          toggleActions: "play none none reverse",
          // markers: true,
        },
      });

      // ---- Education cards: rise up staggered, from the left column ----
      const eduItems = eduListRef.current?.querySelectorAll("article");
      if (eduItems?.length) {
        tl.fromTo(
          eduItems,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power4.out" },
        );
      }

      // ---- Certs column: slides in from the right, staggered ----
      const certItems = certsRef.current?.children;
      if (certItems?.length) {
        tl.fromTo(
          certItems,
          { opacity: 0, x: 50 },
          { opacity: 1, x: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" },
          "-=0.5",
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section split-section" ref={sectionRef}>
      <div>
        <SectionTitle kicker="04 / Education" title="Always still learning." />
        <div className="education-list" ref={eduListRef}>
          {profile.education.map((item) => (
            <article key={item.degree}>
              <p>{item.dates}</p>
              <h3>{item.degree}</h3>
              <strong>{item.institution}</strong>
              <span>{item.detail}</span>
            </article>
          ))}
        </div>
      </div>
      <div className="certs" ref={certsRef}>
        <h3>Certifications</h3>
        {profile.certifications.map((cert) => (
          <div key={cert.name} className="cert-item">
            <strong>{cert.name}</strong>
            <span>
              {cert.issuer} · {cert.year}
            </span>
          </div>
        ))}
        <h3 className="subhead">Current thesis</h3>
        <p>{profile.thesis}</p>
      </div>
    </section>
  );
}