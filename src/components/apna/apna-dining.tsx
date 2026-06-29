import Image from "next/image";
import { apnaDining } from "@/lib/apna";
import { Reveal } from "@/components/motion/reveal";

const [family, birthday, weekend, lunch, group] = apnaDining.ways;

function Img({
  src,
  alt,
  ratio,
}: {
  src: string;
  alt: string;
  ratio: string;
}) {
  return (
    <figure className={`group relative w-full overflow-hidden ${ratio}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
      />
    </figure>
  );
}

export function ApnaDining() {
  return (
    <section id="dining" className="section-gap-lg">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
        <Reveal>
          <span className="text-caption text-text-muted">
            {apnaDining.eyebrow}
          </span>
          <h2 className="mt-5 max-w-[22ch] font-display text-h2">
            {apnaDining.heading}
          </h2>
        </Reveal>

        {/* Block A — large split, image left */}
        <div className="mt-16 grid grid-cols-1 items-center gap-x-12 gap-y-8 lg:grid-cols-12">
          <Reveal direction="right" distance={40} className="lg:col-span-7">
            <Img src={family.image.src} alt={family.image.alt} ratio="aspect-[16/11]" />
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <h3 className="font-display text-h3">{family.title}</h3>
            <p className="mt-4 text-body text-text-secondary">{family.body}</p>
          </Reveal>
        </div>

        {/* Block B — two upright panels, offset */}
        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-28">
          <Reveal className="sm:pr-6">
            <Img src={birthday.image.src} alt={birthday.image.alt} ratio="aspect-[4/5]" />
            <h3 className="mt-6 font-display text-h3">{birthday.title}</h3>
            <p className="mt-3 max-w-[36ch] text-body text-text-secondary">
              {birthday.body}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="sm:mt-20 sm:pl-6">
            <Img src={weekend.image.src} alt={weekend.image.alt} ratio="aspect-[4/5]" />
            <h3 className="mt-6 font-display text-h3">{weekend.title}</h3>
            <p className="mt-3 max-w-[36ch] text-body text-text-secondary">
              {weekend.body}
            </p>
          </Reveal>
        </div>

        {/* Block C — text-led with image right, mirrored */}
        <div className="mt-20 grid grid-cols-1 items-center gap-x-12 gap-y-8 lg:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:row-start-1">
            <h3 className="font-display text-h3">{lunch.title}</h3>
            <p className="mt-4 text-body text-text-secondary">{lunch.body}</p>
          </Reveal>
          <Reveal direction="left" distance={40} className="lg:col-span-7 lg:col-start-6">
            <Img src={lunch.image.src} alt={lunch.image.alt} ratio="aspect-[16/10]" />
          </Reveal>
        </div>

        {/* Block D — full-bleed wide with caption beneath */}
        <Reveal className="mt-20 lg:mt-28">
          <Img src={group.image.src} alt={group.image.alt} ratio="aspect-[21/9]" />
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-h3">{group.title}</h3>
            <p className="max-w-[44ch] text-body text-text-secondary">
              {group.body}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
