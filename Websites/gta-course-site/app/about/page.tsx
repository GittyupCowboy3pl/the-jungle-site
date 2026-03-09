import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `About | ${siteConfig.brand.name}`,
  description: siteConfig.course.missionStatement,
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-12">
      <header className="space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jungle-neonGreen">
          Brand
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {siteConfig.brand.name}
        </h1>
        <p className="text-lg text-white/70">{siteConfig.brand.tagline}</p>
      </header>

      <div className="space-y-8 text-white/80">
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-jungle-gold">
            Mission
          </h2>
          <p className="leading-relaxed">{siteConfig.course.missionStatement}</p>
        </section>

        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-jungle-gold">
            Vibe
          </h2>
          <p className="leading-relaxed">
            Cyberpunk meets murky jungle. Gold, black, neon green, orange, and
            red—a high-contrast palette for bold creators who thrive in chaos.
            The digital jungle is dense, competitive, and unforgiving. We don&apos;t
            sugarcoat it. We help you cut through, claim territory, and come out
            on top.
          </p>
        </section>

        <div className="rounded-2xl border border-jungle-neonGreen/20 bg-jungle-dark/60 p-6">
          <p className="text-center text-sm italic text-jungle-neonGreen/90">
            &ldquo;In the jungle, only the alpha survives.&rdquo;
          </p>
        </div>
      </div>
    </article>
  );
}
