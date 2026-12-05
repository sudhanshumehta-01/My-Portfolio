import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer>
      <span>
        © {new Date().getFullYear()} {profile.shortName}
      </span>
      <span></span>
    </footer>
  );
}
