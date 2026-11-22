import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer>
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
