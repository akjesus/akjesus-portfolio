import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import profileImage from "../assets/images/profile.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--color-primary)] px-5 pt-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto grid items-center gap-16 py-20 md:grid-cols-2">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent-light)]">
            <span className="h-px w-10 bg-[var(--color-accent)]" />
            Welcome to my portfolio
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
            Building Digital
            <span className="block">Experiences That</span>
            <span className="accent-text">Make an Impact.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-[var(--color-text)] sm:text-2xl">
            Full-Stack Developer
            <span className="text-[var(--color-accent-light)]"> & </span>
            ICT Engineer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)]">
            I design and develop modern web applications, build reliable digital
            solutions, and help businesses turn ideas into practical technology.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110">
              Explore
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-[var(--color-border)] px-6 py-3.5 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]">
              Let's Talk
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
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]">
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.x.com/akjesus01"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]">
              <FaTwitter size={20} />
            </a>
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center">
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

          {/* Floating labels - remain in front */}
          <div className="absolute z-20 -right-2 top-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 shadow-xl sm:right-0">
            <span className="text-sm font-semibold text-[var(--color-accent-light)]">
              Full-Stack
            </span>
            <span className="block text-xs text-[var(--color-muted)]">
              Development
            </span>
          </div>

          <div className="absolute z-20 -bottom-2 left-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 shadow-xl sm:left-2">
            <span className="text-sm font-semibold text-[var(--color-accent-light)]">
              IT Solutions
            </span>
            <span className="block text-xs text-[var(--color-muted)]">
              Consulting
            </span>
          </div>

          <div className="absolute -bottom-2 left-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-4 py-3 shadow-xl sm:left-2">
            <span className="text-sm font-semibold text-[var(--color-accent-light)]">
              IT Solutions
            </span>
            <span className="block text-xs text-[var(--color-muted)]">
              Consulting
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)] md:block">
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
