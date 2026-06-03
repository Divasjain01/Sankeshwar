import Link from "next/link";
import { navigation, siteMeta } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <strong>{siteMeta.name}</strong>
        <p>
          Premium filtered groundnut oil shaped by heritage and reimagined through a
          contemporary digital brand world.
        </p>
      </div>
      <div className="footer-links">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
      <p>© 2025 Sankeshwar Foods & Beverages</p>
    </footer>
  );
}
