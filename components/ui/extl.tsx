"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/profile";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceTimeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          [spineRef.current, ...itemRefs.current, ...markerRefs.current],
          {
            opacity: 1,
            clearProps: "all",
          },
        );
        return;
      }

      // ---- Spine line draws downward, tied directly to scroll through the whole timeline ----
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        },
      );

      // ---- Each card: alternating slide-in with a 3D tilt, marker pops in with elastic ease ----
      itemRefs.current.forEach((item, i) => {
        if (!item) return;
        const fromLeft = i % 2 === 0;
        const marker = markerRefs.current[i];
        const content = item.querySelector(".timeline-content");
        const date = item.querySelector(".timeline-date");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            toggleActions: "play none none reverse",
            // markers: true,
          },
        });

        tl.fromTo(
          content,
          { opacity: 0, x: fromLeft ? -60 : 60, rotateY: fromLeft ? -12 : 12 }, // from
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            transformPerspective: 800,
            duration: 0.8,
            ease: "power4.out",
          }, // to
        );
        tl.fromTo(
          date,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          "<",
        )
          .fromTo(
            marker,
            { scale: 0 },
            { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" },
            "<+0.15",
          )
          .fromTo(
            item.querySelectorAll(".job-tools b"),
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 1.5,
              stagger: 0.05,
              ease: "power2.out",
            },
            "-=0.3",
          );
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="timeline" ref={wrapRef}>
      <div className="timeline-spine" ref={spineRef} aria-hidden="true" />
      {profile.experience.map((job, index) => (
        <article
          className="timeline-item"
          key={job.company}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
        >
          <div className="timeline-date">{job.dates}</div>
          <div
            className="timeline-marker"
            aria-hidden="true"
            ref={(el) => {
              markerRefs.current[index] = el;
            }}
          />
          <div className="timeline-content">
            <div className="job-heading">
              <div>
                <h3>{job.role}</h3>
                <p>
                  {job.company} · {job.location}
                </p>
              </div>
            </div>
            <ul>
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="job-tools">
              <span>Techs used</span>
              {job.tools.map((tool) => (
                <b key={tool}>{tool}</b>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
