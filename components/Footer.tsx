import { Code2, Github, Linkedin, Mail, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/lib/data";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "GitHub",
    handle: "github.com/im-amna",
    href: profile.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/amnahashmi",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-6 pb-8 pt-16 sm:px-10 lg:px-20">
      {/* top gradient hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent" />

      {/* faint glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-violet/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 font-display text-lg font-semibold">
              <Code2 className="h-5 w-5 text-violet" />
              Amna <span className="text-gradient">Naveed</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              AI-powered full stack developer building scalable, production-ready
              web applications — open to remote opportunities.
            </p>
            <p className="mt-5 flex items-center gap-2 text-xs text-white/40">
              <MapPin className="h-3.5 w-3.5 text-cyan" />
              {profile.location}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="eyebrow mb-5">Connect</p>
            <ul className="flex flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-cyan"
                  >
                    <span className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 transition-colors group-hover:border-cyan/40">
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs text-white/40">{s.label}</span>
                      <span className="flex items-center gap-1">
                        {s.handle}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Built with Next.js, Tailwind CSS &amp; AI-assisted development.
          </p>
        </div>
      </div>
    </footer>
  );
}