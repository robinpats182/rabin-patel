import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer>
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>Designed & built in Berlin</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
