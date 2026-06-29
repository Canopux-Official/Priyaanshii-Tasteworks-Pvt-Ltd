import Image from "next/image";

const FG = "#faf7f2";
const FG_MUTED = "rgba(250, 247, 242, 0.82)";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  copy?: string;
  image: { src: string; alt: string };
  align?: "left" | "center";
}

/**
 * Compact interior page hero — shorter than the full-screen brand heroes,
 * with fixed light text immune to system dark-mode token inversion.
 */
export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  align = "left",
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[56svh] w-full items-end overflow-hidden pt-20">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(26,23,20,0.8) 0%, rgba(26,23,20,0.3) 50%, rgba(26,23,20,0.35) 100%)",
        }}
      />
      <div
        className={`relative z-10 mx-auto w-full max-w-[var(--container-max)] px-[var(--container-padding)] pb-14 lg:pb-20 ${
          align === "center" ? "text-center" : ""
        }`}
      >
        <span className="text-caption" style={{ color: FG_MUTED }}>
          {eyebrow}
        </span>
        <h1
          className={`mt-4 font-display text-display ${
            align === "center" ? "mx-auto max-w-[20ch]" : "max-w-[18ch]"
          }`}
          style={{ color: FG }}
        >
          {title}
        </h1>
        {copy && (
          <p
            className={`mt-6 text-body-lg ${
              align === "center" ? "mx-auto max-w-[52ch]" : "max-w-[52ch]"
            }`}
            style={{ color: FG_MUTED }}
          >
            {copy}
          </p>
        )}
      </div>
    </section>
  );
}
