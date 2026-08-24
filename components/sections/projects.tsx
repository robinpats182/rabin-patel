"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { profile } from "@/lib/profile";
import { SectionTitle } from "../ui/section-title";
import { Code2, ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";

export function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="projects" className="section">
      <div className="project-section-header">
        <SectionTitle
          kicker="03 / Selected work"
          title="Projects with a point of view."
        />
        <div className="carousel-nav">
          <button
            className="carousel-arrow"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Previous project"
          >
            <ArrowLeft />
          </button>
          <button
            className="carousel-arrow"
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Next project"
          >
            <ArrowRight />
          </button>
        </div>
      </div>

      <div className="carousel-viewport" ref={emblaRef}>
        <div className="carousel-container">
          {profile.projects.map((project, index) => (
            <article
              className={`project-card project-${index + 1} carousel-slide`}
              key={project.title}
            >
              <div>
                <p className="project-number">0{index + 1}</p>
                <p className="project-eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p className="project-problem">{project.problem}</p>
                <p>{project.description}</p>
              </div>
              <div className="project-bottom">
                <strong>{project.result}</strong>
                <div className="tags">
                  {project.tech.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.href && (
                    <a href={project.href} target="_blank" rel="noreferrer">
                      Live demo <ExternalLink />
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Repository <Code2 />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="carousel-dots">
        {profile.projects.map((project, index) => (
          <button
            key={project.title}
            className={`carousel-dot ${index === selectedIndex ? "is-active" : ""}`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}