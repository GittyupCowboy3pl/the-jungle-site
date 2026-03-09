import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Courses | ${siteConfig.brand.name}`,
  description: siteConfig.course.missionStatement,
};

export default function CoursesPage() {
  const { enroll, funnels } = siteConfig.urls;

  return (
    <article className="space-y-16">
      <header className="space-y-4 text-center md:text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-jungle-neonGreen">
          Course
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {siteConfig.course.title}
        </h1>
        <p className="max-w-2xl text-lg text-white/70">
          {siteConfig.course.missionStatement}
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
        <div className="relative overflow-hidden rounded-2xl border border-jungle-neonGreen/20 bg-jungle-dark/60 p-8">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-jungle-neonGreen/10 blur-2xl" />
          <h3 className="relative text-lg font-semibold text-jungle-gold">
            Full Course Access
          </h3>
          <p className="relative mt-3 text-sm text-white/70">
            Full access to {siteConfig.course.title}. Navigate the jungle with
            structured modules, missions, and support. Enroll via GoHighLevel.
          </p>
          <a
            href={enroll}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-6 inline-flex rounded-full bg-jungle-neonGreen px-5 py-2 text-xs font-semibold uppercase tracking-wider text-jungle-black shadow-neon-green transition hover:bg-jungle-gold hover:shadow-neon-gold"
          >
            Enroll Now
          </a>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-jungle-neonOrange/20 bg-jungle-dark/60 p-8">
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-jungle-neonOrange/10 blur-2xl" />
          <h3 className="relative text-lg font-semibold text-jungle-neonOrange">
            Free Training
          </h3>
          <p className="relative mt-3 text-sm text-white/70">
            Get a taste of the jungle. Start with our free training and funnels.
            No commitment—just clarity on what&apos;s possible.
          </p>
          <a
            href={funnels}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-6 inline-flex rounded-full border border-jungle-neonOrange/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-jungle-neonOrange transition hover:bg-jungle-neonOrange/10"
          >
            Start Free Training
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-jungle-murky/50 p-6 text-center text-sm text-white/60">
        <p>
          All enrollments, payments, and course access are handled securely
          through GoHighLevel. You&apos;ll be redirected to{" "}
          <span className="text-jungle-neonGreen">pay.thejungle.life</span> to
          complete checkout.
        </p>
      </div>
    </article>
  );
}
