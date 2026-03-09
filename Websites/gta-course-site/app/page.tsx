import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const { login, enroll } = siteConfig.urls;

  return (
    <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
      <div className="space-y-8">
        <p className="inline-flex rounded-full border border-jungle-neonGreen/50 bg-jungle-dark/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-jungle-neonGreen shadow-neon-green">
          Cyberpunk • Jungle • Survival
        </p>

        <div className="space-y-4">
          <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
            {siteConfig.course.title}{" "}
            <span className="bg-gradient-to-br from-jungle-neonGreen via-jungle-gold to-jungle-neonOrange bg-clip-text text-transparent">
              — claim your territory.
            </span>
          </h1>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            {siteConfig.course.missionStatement}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={enroll}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-jungle-neonGreen px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-jungle-black shadow-neon-green transition hover:bg-jungle-gold hover:shadow-neon-gold"
          >
            Enroll Now
          </a>
          <a
            href={login}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-jungle-dark/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:border-jungle-neonGreen hover:text-jungle-neonGreen"
          >
            Student Login
          </a>
          <Link
            href="/courses"
            className="text-xs font-medium text-white/60 underline-offset-4 hover:text-jungle-neonGreen hover:underline"
          >
            View course details
          </Link>
        </div>

        <div className="grid gap-6 text-xs text-white/60 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-jungle-neonGreen">Murky Jungle</p>
            <p>Gold, black, neon green, orange, red. Cyberpunk meets the wild.</p>
          </div>
          <div>
            <p className="font-semibold text-jungle-gold">Mission-Driven</p>
            <p>Each module is a territory to conquer with clear objectives.</p>
          </div>
          <div>
            <p className="font-semibold text-jungle-neonOrange">GoHighLevel</p>
            <p>Courses, payments, and logins handled through your portal.</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute -inset-1 rounded-[32px] bg-gradient-to-br from-jungle-neonGreen/30 via-jungle-gold/20 to-jungle-neonRed/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-jungle-black/90 via-jungle-murky/90 to-jungle-black/90 p-5 shadow-2xl">
          <div className="flex items-center justify-between text-[11px] text-white/60">
            <span className="uppercase tracking-[0.25em] text-jungle-neonGreen">
              The Jungle
            </span>
            <span className="text-jungle-gold">Episode 01</span>
          </div>
          <div className="mt-4 h-52 rounded-3xl bg-[radial-gradient(circle_at_20%_0,_rgba(57,255,20,0.2),_transparent_55%),_radial-gradient(circle_at_80%_100%,_rgba(255,107,0,0.2),_transparent_55%),_linear-gradient(135deg,_#0a0a0a,_#162016)]" />
          <div className="mt-5 grid grid-cols-3 gap-3 text-[11px] text-white/70">
            <div className="rounded-2xl border border-white/5 bg-jungle-dark/60 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                Vibe
              </p>
              <p className="font-semibold text-jungle-neonGreen">Cyberpunk</p>
              <p className="mt-1 text-white/50">Bold, dark, high-contrast neon.</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-jungle-dark/60 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                Setting
              </p>
              <p className="font-semibold text-jungle-gold">The Jungle</p>
              <p className="mt-1 text-white/50">Murky, dense, untamed.</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-jungle-dark/60 px-3 py-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                Outcome
              </p>
              <p className="font-semibold text-jungle-neonOrange">Alpha</p>
              <p className="mt-1 text-white/50">Survive and dominate.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
