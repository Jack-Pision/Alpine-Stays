import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Separator } from "@/components/ui/Separator";
import { Logo } from "@/components/ui/Logo";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const footerLinks = [
  { href: "/rooms", label: "Rooms" },
  { href: "/#locations", label: "Locations" },
  { href: "/#amenities", label: "Amenities" },
];

export function SiteFooter() {
  return (
    <footer className="bg-primary text-white/80 mt-auto">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-6 w-6 text-accent" />
              <span className="font-heading text-lg font-semibold text-white">
                Aurelia Alpine Stays
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Boutique alpine stays across Europe, designed for snowy mornings, warm interiors, and
              effortless winter escapes.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-white/40 mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-white/40 mb-4">Contact</h3>
            <a
              href="mailto:stay@aurelia-alpine.com"
              className="text-sm text-white/60 hover:text-white transition-colors"
            >
              stay@aurelia-alpine.com
            </a>
          </div>
        </div>

        <Separator className="bg-white/10 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Aurelia Alpine Stays. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/40">
              Designed &amp; built by{" "}
              <a href="https://github.com/Jack-Pision" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                Jack Pision
              </a>
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Jack-Pision"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/Jack_pision"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white transition-colors"
                aria-label="X / Twitter"
              >
                <XIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
