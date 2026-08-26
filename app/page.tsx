"use client";

import { Hero } from "@/components/sections/hero";
import { Glance } from "@/components/sections/glance";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Opensource } from "@/components/sections/opensource";
import { Contacts } from "@/components/sections/contacts";
import { Splitsec } from "@/components/sections/splitSec";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/ui/nav";
import { BackToTop } from "@/components/ui/backToTop";
import { Aside } from "@/components/sections/aside";
import { ChatWidget } from "@/components/chat/chat-widget";






export default function Page() {
  return (
    <main>
      <Nav />
      <Aside />
      <BackToTop />
      <div id="top" className="shell">
        <Hero />
        <Glance />
        <Experience />
        <Projects />
        <Splitsec />
        <Opensource />
        <Contacts />
        <ChatWidget />
        <Footer />
      </div>
    </main>
  );
}
