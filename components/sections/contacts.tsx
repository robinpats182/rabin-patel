import { profile } from "@/lib/profile";
import { EmailButton } from "../ui/email-button";
import { ArrowUpRight } from "lucide-react";

export function Contacts() {
  return (
    <section id="contact" className="contact">
      <div>
        <p className="eyebrow">Have a problem worth solving?</p>
        <h2>
          Let&apos;s make it
          <br />
          <em>less complicated.</em>
        </h2>
      </div>
      <div className="contact-side">
        <p>{profile.bio}</p>
        <EmailButton />
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email} <ArrowUpRight />
        </a>
        <span>{profile.location} · Remote / relocation open</span>
      </div>
    </section>
  );
}
