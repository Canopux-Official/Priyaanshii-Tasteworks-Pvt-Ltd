import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalLayoutProps {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalLayout({ title, updated, intro, sections }: LegalLayoutProps) {
  return (
    <>
      <Navbar overHero={false} />
      <main id="main" className="flex-1 pt-20">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)] py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
            {/* Sticky header / TOC */}
            <header className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="text-caption text-text-muted">Legal</p>
                <h1 className="mt-4 font-display text-h1">{title}</h1>
                <p className="mt-4 text-small text-text-muted">
                  Last updated {updated}
                </p>
                <nav aria-label="On this page" className="mt-8 hidden lg:block">
                  <ul className="space-y-2.5 border-l border-border">
                    {sections.map((s, i) => (
                      <li key={s.heading}>
                        <a
                          href={`#section-${i + 1}`}
                          className="-ml-px block border-l border-transparent pl-4 text-small text-text-secondary transition-colors hover:border-foreground hover:text-foreground"
                        >
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </header>

            {/* Body */}
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="max-w-[68ch] text-body-lg text-text-secondary">
                {intro}
              </p>
              <div className="mt-12 space-y-12">
                {sections.map((section, i) => (
                  <section
                    key={section.heading}
                    id={`section-${i + 1}`}
                    className="scroll-mt-28"
                  >
                    <h2 className="font-display text-h3">
                      <span className="mr-3 text-text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </h2>
                    <div className="mt-4 max-w-[68ch] space-y-4">
                      {section.paragraphs.map((p, j) => (
                        <p key={j} className="text-body text-text-secondary">
                          {p}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="mt-2 space-y-2 pl-1">
                          {section.bullets.map((b, j) => (
                            <li
                              key={j}
                              className="flex gap-3 text-body text-text-secondary"
                            >
                              <span
                                aria-hidden
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-text-muted"
                              />
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
