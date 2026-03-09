import "@/tailwind.css";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.brand.name,
  description: siteConfig.course.missionStatement,
  metadataBase: new URL(siteConfig.urls.domain),
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Brand" },
  { href: "/courses", label: "Courses" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { login, enroll, funnels } = siteConfig.urls;

  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-jungle-black via-jungle-murky to-jungle-black text-white">
        <div className="relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(57,255,20,0.12),_transparent_50%),_radial-gradient(circle_at_bottom_right,_rgba(255,107,0,0.1),_transparent_50%),_radial-gradient(circle_at_bottom_left,_rgba(255,45,45,0.08),_transparent_50%)]" />
          <div className="relative z-10 flex min-h-screen flex-col">
            <header className="sticky top-0 z-20 border-b border-white/5 bg-jungle-black/80 backdrop-blur-xl">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                  <span className="rounded-lg border border-jungle-neonGreen/50 bg-jungle-dark/90 px-2 py-1 text-xs font-bold uppercase tracking-[0.2em] text-jungle-neonGreen shadow-neon-green">
                    {siteConfig.brand.name}
                  </span>
                </Link>
                <nav className="flex items-center gap-6 text-sm">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="hidden text-white/70 transition hover:text-jungle-neonGreen md:inline-block"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="flex items-center gap-2">
                    <a
                      href={login}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80 transition hover:border-jungle-neonGreen hover:text-jungle-neonGreen"
                    >
                      Login
                    </a>
                    <a
                      href={enroll}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-jungle-neonGreen px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-jungle-black shadow-neon-green transition hover:bg-jungle-gold hover:shadow-neon-gold"
                    >
                      Enroll
                    </a>
                  </div>
                </nav>
              </div>
            </header>
            <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 md:px-6 md:py-14">
              {children}
            </main>
            <footer className="border-t border-white/5 bg-jungle-black/80 py-6 text-xs text-white/50 backdrop-blur-xl">
              <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
                <p>
                  © {new Date().getFullYear()} {siteConfig.brand.name}. All
                  rights reserved.
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href={funnels}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 transition hover:text-jungle-neonGreen"
                  >
                    Start Free Training
                  </a>
                  <Link
                    href="/contact"
                    className="text-white/60 transition hover:text-jungle-neonOrange"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
