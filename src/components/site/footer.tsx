import Link from "next/link";
import { siteConfig, footerNav, legalLinks } from "@/lib/site";
import { SocialLinks } from "./social-links";
import { SiteLogoLockup } from "./site-logo-lockup";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-caption text-text-muted">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <Link
              href={link.href}
              className="text-small text-text-secondary transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-12">
          {/* Wordmark + statement + social */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex transition-opacity hover:opacity-85"
              aria-label="Priyaanshii Tasteworks home"
            >
              <SiteLogoLockup variant="footer" />
            </Link>
            <p className="mt-4 max-w-[34ch] text-body text-text-secondary">
              {siteConfig.shortDescription}
            </p>
            <SocialLinks className="mt-7" />
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <FooterColumn
              title={footerNav.company.title}
              links={footerNav.company.links}
            />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn
              title={footerNav.brands.title}
              links={footerNav.brands.links}
            />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn
              title={footerNav.quickLinks.title}
              links={footerNav.quickLinks.links}
            />
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h2 className="text-caption text-text-muted">Contact</h2>
            <address className="mt-5 space-y-3 not-italic">
              <p className="text-small text-text-secondary">
                {contact.address.line1}
                <br />
                {contact.address.line2} {contact.address.postalCode}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="block text-small text-text-secondary transition-colors hover:text-foreground"
              >
                {contact.email}
              </a>
              <a
                href={`tel:${contact.phoneHref}`}
                className="block text-small text-text-secondary transition-colors hover:text-foreground"
              >
                {contact.phone}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-text-muted">
            © {year} {siteConfig.legalName} All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-caption text-text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
