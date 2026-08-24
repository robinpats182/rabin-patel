import { profile } from "@/lib/profile";
import { Check, Mail } from "lucide-react";
import { useState } from "react";

export function EmailButton() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="button button-secondary"
      onClick={async () => {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }}
    >
      {copied ? <Check /> : <Mail />}
      {copied ? "Email copied" : "Email me"}
    </button>
  );
}
