
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    icon: BriefcaseBusiness,
    type: "Professional Focus",
    title: "Full-Stack Development & IT Consulting",
    period: "Ongoing",
    description:
      "Developing digital solutions, web applications, backend services, and technology infrastructure for practical organisational needs.",
    achievements: [
      "Building and integrating frontend and backend applications.",
      "Designing database-driven systems and REST APIs.",
      "Deploying and maintaining web applications on cloud infrastructure.",
    ],
  },
  {
    icon: Rocket,
    type: "Featured Development Project",
    title: "MU Academy Technology Ecosystem",
    period: "2026 – Present",
    description:
      "Developing an integrated school technology platform that brings together public website management, academic administration, student services, and finance workflows.",
    achievements: [
      "Developed a React-based school management portal.",
      "Built backend services using Node.js, Express, and MySQL.",
      "Implemented academic results and report card workflows.",
      "Integrated payment verification and supporting document uploads.",
      "Configured deployment infrastructure using AWS and Nginx.",
    ],
  },
  {
    icon: GraduationCap,
    type: "Continuous Development",
    title: "Technical Learning & Professional Growth",
    period: "Ongoing",
    description:
      "Continuously improving software engineering practices, exploring modern development tools, and strengthening practical IT problem-solving skills.",
    achievements: [
      "Exploring modern frontend and backend technologies.",
      "Improving application architecture and database design.",
      "Strengthening deployment, security, and maintenance practices.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding bg-[var(--color-secondary)]"
    >
      <div className="container mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent-light)]">
            My professional journey
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Experience & <span className="accent-text">Growth</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            Practical development work, technical projects, and continuous
            professional growth.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-[var(--color-accent)]/60 via-[var(--color-accent)]/20 to-transparent sm:left-8" />

          <div className="space-y-12">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <motion.div
                  key={experience.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative pl-16 sm:pl-20"
                >
                  {/* Timeline icon */}
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-tertiary)] text-[var(--color-accent-light)] sm:left-2 sm:h-14 sm:w-14">
                    <Icon size={23} />
                  </div>

                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition hover:border-[var(--color-accent)]/40 sm:p-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-light)]">
                        {experience.type}
                      </span>

                      <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-tertiary)] px-3 py-1.5 text-xs text-[var(--color-muted)]">
                        {experience.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--color-text)]">
                      {experience.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                      {experience.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {experience.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text)]"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-[var(--color-accent-light)]"
                          />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
