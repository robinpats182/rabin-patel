import { profile } from "@/lib/profile";
import { Code2, Link } from "lucide-react";

export function Aside() {
  return (
    <aside className="social-rail" aria-label="Social links">
      <a
        aria-label="LinkedIn"
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <Link />
      </a>
      <a
        aria-label="GitHub"
        href={profile.github}
        target="_blank"
        rel="noreferrer"
      >
        <Code2 />
      </a>
      <span />
    </aside>
  );
}
