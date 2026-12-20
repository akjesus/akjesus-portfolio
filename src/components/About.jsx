
import { motion } from "framer-motion";
import { Code2, Lightbulb, Server, ShieldCheck } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive frontend experiences and functional backend systems.",
  },
  {
    icon: Server,
    title: "System Architecture",
    description:
      "Designing and integrating databases, APIs, and scalable application structures.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Turning complex requirements into practical and maintainable digital solutions.",
  },
  {
    icon: ShieldCheck,
    title: "IT Consulting",
    description:
      "Helping organisations adopt technology that supports their operations and goals.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-[var(--color-secondary)]"
    >
      <div className="container mx-auto px-5">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent-light)]">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            About <span className="accent-text">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            Technology, creativity, and problem-solving come together in the
            work I do.
          </p>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mb-6 text-2xl font-bold leading-relaxed text-[var(--color-text)]">
              Creating technology that solves real-world problems.
            </h3>

            <div className="space-y-5 leading-8 text-[var(--color-muted)]">
              <p>
                I am a Full-Stack Developer and IT Consultant passionate about
                creating useful, reliable, and user-friendly technology
                solutions.
              </p>

              <p>
                My work covers the development of modern web applications,
                backend services, database systems, and digital platforms
                designed around real organisational needs.
              </p>

              <p>
                I enjoy working across the full development process — from
                understanding a problem and planning a solution to building,
                testing, deploying, and improving the final product.
              </p>

              <p>
                I believe good technology should do more than look impressive.
                It should make work easier, improve experiences, and deliver
                measurable value.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 border-b border-[var(--color-accent)] pb-2 text-sm font-semibold text-[var(--color-accent-light)] transition hover:opacity-75"
            >
              Let's work together
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                    <Icon size={24} />
                  </div>

                  <h4 className="mb-3 font-semibold text-[var(--color-text)]">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
