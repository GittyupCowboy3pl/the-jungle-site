import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Contact | ${siteConfig.brand.name}`,
  description: `Get in touch with ${siteConfig.brand.name}.`,
};

export default function ContactPage() {
  const { funnels } = siteConfig.urls;

  return (
    <article className="mx-auto max-w-2xl space-y-12">
      <header className="space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jungle-neonGreen">
          Contact
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Get In Touch
        </h1>
        <p className="text-white/70">
          Reach out through your preferred channel. For course access and
          checkout, use the links below.
        </p>
      </header>

      <div className="space-y-6">
        <div className="rounded-2xl border border-jungle-neonGreen/20 bg-jungle-dark/60 p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-jungle-gold">
            Start Here
          </h3>
          <p className="mt-2 text-sm text-white/70">
            Jump into the free training and funnel. No commitment required.
          </p>
          <a
            href={funnels}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-full bg-jungle-neonGreen px-5 py-2 text-xs font-semibold uppercase tracking-wider text-jungle-black shadow-neon-green transition hover:bg-jungle-gold"
          >
            go.thejungle.life
          </a>
        </div>

        <div className="rounded-2xl border border-white/5 bg-jungle-murky/50 p-6 text-sm text-white/60">
          <p>
            Add your contact form, email, or Calendly link here. Since contact
            and automation are handled through GoHighLevel, you can embed a GHL
            form or link to your funnel.
          </p>
        </div>
      </div>
    </article>
  );
}
