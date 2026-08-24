"use client";

import { profile } from "@/lib/profile";
import { useEffect, useState } from "react";
import { SectionTitle } from "@/components/ui/section-title";
import { ExperienceTimeline } from "../ui/extl";

export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle
        kicker="01 / Experience"
        title="A track record of making things work."
      />
      <ExperienceTimeline />
    </section>
  );
}