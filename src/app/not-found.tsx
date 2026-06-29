import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export default function NotFound() {
  return (
    <>
      <Navbar overHero={false} />
      <main
        id="main"
        className="flex flex-1 items-center pt-20"
      >
        <div className="mx-auto w-full max-w-[var(--container-max)] px-[var(--container-padding)] py-24 lg:py-32">
          <div className="max-w-[42ch]">
            <p className="font-display text-[clamp(4rem,12vw,8rem)] leading-none text-text-muted">
              404
            </p>
            <h1 className="mt-6 font-display text-h1">
              This page has stepped away from the table.
            </h1>
            <p className="mt-5 text-body-lg text-text-secondary">
              The page you&rsquo;re looking for may have moved or no longer
              exists. Let&rsquo;s get you back to something good.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-primary px-8 text-button uppercase tracking-[0.04em] text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-[var(--color-primary-hover)]"
              >
                Back to Home
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-nav text-foreground"
              >
                Contact us
                <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
              </Link>
            </div>

            <nav aria-label="Helpful links" className="mt-14 border-t border-border pt-8">
              <p className="text-caption text-text-muted">Explore instead</p>
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                {[
                  { label: "Sukoon Tea Point", href: "/sukoon" },
                  { label: "Apna Adda", href: "/apna-adda" },
                  { label: "Catering & Events", href: "/catering" },
                  { label: "Gallery", href: "/gallery" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-nav text-text-secondary transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
