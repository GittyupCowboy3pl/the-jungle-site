import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Testimonials | ${siteConfig.brand.name}`,
  description: `What students say about ${siteConfig.course.title}.`,
};

const placeholderTestimonials = [
  {
    quote:
      "The Jungle cut through the noise. I finally have a clear path and the confidence to execute.",
    label: "Alpha in their field",
  },
  {
    quote:
      "Dark, bold, unapologetic. This course matches the energy I needed to step up.",
    label: "Survived the chaos",
  },
  {
    quote:
      "Not for the faint of heart. If you're ready to dominate, this is it.",
    label: "Territory claimed",
  },
];

export default function TestimonialsPage() {
  return (
    <article className="space-y-16">
      <header className="space-y-4 text-center md:text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jungle-neonGreen">
          Social Proof
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          What Students Say
        </h1>
        <p className="max-w-2xl text-lg text-white/70">
          Real results from those who entered {siteConfig.brand.name} and came
          out on top.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {placeholderTestimonials.map((t, i) => (
          <blockquote
            key={i}
            className="rounded-2xl border border-white/5 bg-jungle-dark/60 p-6"
          >
            <p className="text-white/90">&ldquo;{t.quote}&rdquo;</p>
            <footer className="mt-4 text-[11px] uppercase tracking-wider text-jungle-neonGreen/80">
              {t.label}
            </footer>
          </blockquote>
        ))}
      </div>

      <p className="text-center text-sm text-white/50">
        Replace these placeholders with real testimonials from your GoHighLevel
        or marketing tools.
      </p>
    </article>
  );
}
