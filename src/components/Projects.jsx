
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Globe,
  Database,
  Wallet,
} from "lucide-react";

const projects = [
  {
    title: "MU Academy School Management System",
    category: "Featured Project",
    description:
      "A comprehensive school technology ecosystem connecting a public-facing school website with an administrative portal for managing academic operations, students, staff, and school activities.",
    icon: GraduationCap,
    technologies: ["React", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    features: [
      "School website and content management",
      "Student and staff administration",
      "Academic results and report cards",
      "Role-based portal access",
    ],
    featured: true,
  },
  {
    title: "School Finance Management",
    category: "Application Module",
    description:
      "A finance workflow integrated into the school management platform for handling payment submissions, supporting documents, and payment verification.",
    icon: Wallet,
    technologies: ["React", "Node.js", "MySQL", "AWS S3"],
    features: [
      "Payment submission workflow",
      "Proof-of-payment uploads",
      "Payment review and confirmation",
    ],
  },
  {
    title: "Public Website Development",
    category: "Web Development",
    description:
      "A responsive school website connected to the management platform, allowing published school news and announcements to appear on the public site.",
    icon: Globe,
    technologies: ["React", "Vite", "Tailwind CSS", "REST API"],
    features: [
      "Responsive website design",
      "Dynamic news integration",
      "Media library integration",
    ],
  },
  {
    title: "Backend API & Database",
    category: "Backend Engineering",
    description:
      "Backend services and database architecture supporting authentication, academic workflows, finance operations, and communication between the portal and website.",
    icon: Database,
    technologies: ["Node.js", "Express.js", "MySQL", "AWS"],
    features: [
      "RESTful API development",
      "Authentication and access control",
      "Database-driven workflows",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
            Selected work
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Featured <span className="accent-text">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            A look at the applications, systems, and digital solutions I work
            on.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 sm:p-9 ${
                  project.featured
                    ? "border-[var(--color-accent)]/30 bg-gradient-to-br from-[var(--color-tertiary)] to-[var(--color-card)] md:col-span-2"
                    : "border-[var(--color-border)] bg-[var(--color-card)]"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                    <Icon size={27} />
                  </div>

                  <span className="rounded-full border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 px-4 py-2 text-xs font-medium text-[var(--color-accent-light)]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[var(--color-text)] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-3xl text-sm leading-8 text-[var(--color-muted)]">
                  {project.description}
                </p>

                <div className="mt-7">
                  <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]">
                    Key Features
                  </h4>

                  <ul className="grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[var(--color-muted)]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-light)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[var(--color-border)] bg-[var(--color-tertiary)] px-3 py-2 text-xs text-[var(--color-text)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-light)] transition group-hover:gap-3">
                  Project Overview
                  <ArrowUpRight size={17} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
