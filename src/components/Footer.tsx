import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Members", href: "/members" },
  { label: "Application Guide", href: "/application-guide" },
  { label: "Updates", href: "/updates" },
  { label: "Leadership", href: "/leadership" },
];

const resources = [
  { label: "Editorial Updates", href: "/updates" },
  { label: "Upcoming Events", href: "/events" },
  { label: "Member Resources", href: "/member" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-green/20 bg-brand-green text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr] lg:px-10 lg:py-20">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={getAssetPath('/logo.png')} alt="UAIA logo" className="h-11 w-11 rounded-full object-cover" />
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-white">
                UAIA
              </p>
              <p className="text-xs text-white/60">Uganda Association for Impact Assessment</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/70">
            A calm, professional, and deeply informed community for impact assessment professionals across Uganda.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm text-white/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white">Resources</h3>
          <ul className="space-y-3 text-sm text-white/70">
            {resources.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white">Contact</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li>Uganda House, 5th Floor - Room 5.4</li>
            <li>Plot 8-10 Kampala</li>
            <li>Phone: 031 2106678</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
