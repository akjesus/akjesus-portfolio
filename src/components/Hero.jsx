
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Network,
  Server,
} from "lucide-react";
import { FaGithub, FaFacebook, FaTwitter } from "react-icons/fa";
import profileImage from "../assets/images/profile.png";

const expertise = [
  { icon: Code2, label: "Software Development" },
  { icon: Database, label: "Database Administration" },
  { icon: Network, label: "Networking" },
  { icon: Server, label: "IT Infrastructure" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--color-primary)] px-5 pt-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto grid items-center gap-16 py-20 md:grid-cols-2">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent-light)]">
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            Technology. Innovation. Solutions.
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
            Building Digital
            <span className="block">Solutions &</span>
            <span className="accent-text">IT Infrastructure.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-[var(--color-text)] sm:text-2xl">
            Full-Stack Developer
            <span className="text-[var(--color-accent-light)]"> & </span>
            IT Consultant
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
            Design and develop modern web applications, manage databases,
            deploy cloud infrastructure, and deliver practical IT solutions.
            The goal is to help businesses and organisations leverage
            technology to work smarter, operate efficiently, and grow.
          </p>

          {/* Areas of expertise */}
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-4">
            {expertise.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm text-[var(--color-muted)]"
                >
                  <Icon
                    size={16}
                    className="shrink-0 text-[var(--color-accent-light)]"
                  />
                  {item.label}
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:brightness-110"
            >
              Explore
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-6 py-3.5 text-sm font-semibold text-[var(--color-text)] transition hover:-translate-y-1 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-xs uppercase tracking-widest text-[var(--color-muted)]">
              Connect
            </span>

            <a
              href="https://github.com/akjesus"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.x.com/akjesus01"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href="https://www.facebook.com/akjesus"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]"
            >
              <FaFacebook size={20} />
            </a>
          </div>
        </motion.div>

        {/* Portrait and visual elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center"
        >
          {/* Decorative rings */}
          <div className="absolute h-72 w-72 rounded-full border border-[var(--color-accent)]/20 sm:h-96 sm:w-96" />
          <div className="absolute h-60 w-60 rounded-full border border-[var(--color-accent)]/10 sm:h-80 sm:w-80" />

          {/* Circular portrait */}
          <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-full border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-tertiary)] to-[var(--color-secondary)] shadow-2xl shadow-teal-500/10">
            <img
              src={profileImage}
              alt="Portrait of the developer"
              draggable={false}
              className="absolute inset-0 z-10 h-full w-full object-contain object-bottom"
            />
          </div>

          {/* Floating expertise cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute z-20 -right-2 top-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 shadow-xl sm:right-0"
          >
            <span className="text-sm font-semibold text-[var(--color-accent-light)]">
              Full-Stack
            </span>
            <span className="block text-xs text-[var(--color-muted)]">
              Web Development
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute z-20 -bottom-2 left-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 shadow-xl sm:left-2"
          >
            <span className="text-sm font-semibold text-[var(--color-accent-light)]">
              IT Infrastructure
            </span>
            <span className="block text-xs text-[var(--color-muted)]">
              Networking & Systems
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)] md:block"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
