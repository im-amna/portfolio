"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Download, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#ai-development", label: "AI Workflow" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="
      fixed
      top-5
      left-1/2
      -translate-x-1/2
      z-[100]
      w-[95%]
      max-w-[1450px]
    "
    >
      <motion.nav
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
        className={`
        relative
        flex
        items-center
        justify-between
        rounded-full
        border
        px-6
        py-4
        lg:px-10
        transition-all
        duration-500

        ${
          scrolled
            ? "border-white/10 bg-white/[0.06] backdrop-blur-2xl shadow-premium"
            : "border-white/5 bg-white/[0.03] backdrop-blur-xl"
        }
      `}
      >
        {/* ================= Logo ================= */}

        <a
          href="#home"
          className="group flex items-center gap-3"
        >
          <div
            className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-violet-600
            via-violet-500
            to-cyan-500
            shadow-glow
            transition-all
            duration-300
            group-hover:rotate-6
            group-hover:scale-110
          "
          >
            <Code2
              className="h-6 w-6 text-white"
              strokeWidth={2.3}
            />
          </div>

          <div className="leading-tight">
            <h2 className="font-display text-xl font-bold text-white">
              Amna
              <span className="text-gradient"> Naveed</span>
            </h2>

            <p className="text-xs tracking-widest uppercase text-white/45">
              AI-Powered Full Stack Developer
            </p>
          </div>
        </a>

        {/* ================= Desktop Menu ================= */}

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="
                relative
                text-sm
                font-medium
                text-white/65
                transition-all
                duration-300

                hover:text-white

                after:absolute
                after:left-0
                after:-bottom-2
                after:h-[2px]
                after:w-0
                after:bg-gradient-to-r
                after:from-violet-500
                after:to-cyan-400
                after:transition-all
                after:duration-300

                hover:after:w-full
              "
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ================= Right Side ================= */}

        <div className="flex items-center gap-3">

          <a
            href={profile.resumeUrl}
            download
            className="
            hidden
            lg:inline-flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-violet-600
            to-cyan-500
            px-6
            py-3
            text-sm
            font-semibold
            text-white
            shadow-glow
            transition-all
            duration-300
            hover:scale-105
          "
          >
            <Download className="h-4 w-4" />
            Resume
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="
            flex
            lg:hidden
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/[0.05]
            backdrop-blur-xl
          "
          >
            {open ? (
              <X className="h-5 w-5 text-white" />
            ) : (
              <Menu className="h-5 w-5 text-white" />
            )}
          </button>

        </div>
      </motion.nav>
            <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="
              mt-4
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-[#0d1224]/90
              backdrop-blur-2xl
              shadow-premium
              lg:hidden
            "
          >
            <div className="p-6">
              <ul className="space-y-2">
                {links.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="
                        flex
                        items-center
                        justify-between
                        rounded-2xl
                        px-4
                        py-3
                        text-white/75
                        transition-all
                        duration-300
                        hover:bg-white/5
                        hover:text-white
                      "
                    >
                      <span>{item.label}</span>

                      <div
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-gradient-to-r
                          from-violet-500
                          to-cyan-400
                        "
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-6">
                <a
                  href={profile.resumeUrl}
                  download
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-full
                    bg-gradient-to-r
                    from-violet-600
                    to-cyan-500
                    px-6
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-glow
                    transition-all
                    duration-300
                    hover:scale-[1.02]
                  "
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}