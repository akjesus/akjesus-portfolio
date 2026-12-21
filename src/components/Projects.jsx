
import { motion } from "framer-motion";
import {
  GraduationCap,
  Globe,
  Database,
  Wallet,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
} from "lucide-react";

const projects = [
  {
    title: "Comprehensive School Management System",
    category: "Featured Project",
    description:
      "A comprehensive school technology ecosystem connecting a public-facing school website with an administrative portal for managing academic operations, students, staff, and school activities.",
    icon: GraduationCap,
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "Tailwind CSS",
      "AWS",
    ],
    features: [
      "School website and content management",
      "Student and staff administration",
      "Academic results and report cards",
      "Role-based portal access",
      "Fees and accounts management",
      "Integrated school operations",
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
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
      "AWS S3",
    ],
    features: [
      "RESTful API development",
      "Authentication and access control",
      "Database-driven workflows",
    ],
  },
];

function TechnologyTags({ technologies }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <span
          key={technology}
          className="rounded-md border border-[var(--color-border)] bg-[var(--color-tertiary)] px-3 py-2 text-xs font-medium text-[var(--color-text)]"
        >
          {technology}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  const FeaturedIcon = featuredProject.icon;

  return (
    <section
      id="projects"
      className="section-padding bg-[var(--color-secondary)]"
    >
      <div className="container mx-auto px-5">
        {/* Section Heading */}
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
            A showcase of digital products, software systems, and technology
            solutions designed to solve practical organisational challenges.
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-8 overflow-hidden rounded-2xl border border-[var(--color-accent)]/30 bg-gradient-to-br from-[var(--color-tertiary)] to-[var(--color-card)] p-7 shadow-xl sm:p-10"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-[100px]" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            {/* Project Overview */}
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                  <FeaturedIcon size={28} />
                </div>

                <span className="rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-light)]">
                  {featuredProject.category}
                </span>
              </div>

              <h3 className="max-w-xl text-2xl font-bold leading-tight text-[var(--color-text)] sm:text-3xl lg:text-4xl">
                {featuredProject.title}
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-8 text-[var(--color-muted)] sm:text-base">
                {featuredProject.description}
              </p>

              <div className="mt-8">
                <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text)]">
                  Technology Stack
                </h4>

                <TechnologyTags technologies={featuredProject.technologies} />
              </div>
            </div>

            {/* Project Capabilities */}
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]/80 p-6 sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                  <Layers3 size={21} />
                </div>

                <div>
                  <h4 className="font-bold text-[var(--color-text)]">
                    Platform Capabilities
                  </h4>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    Core system features
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {featuredProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6 text-[var(--color-muted)]"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[var(--color-accent-light)]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        {/* Supporting Projects */}
        <div className="mb-8 flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--color-border)]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
            More development work
          </span>
          <div className="h-px flex-1 bg-[var(--color-border)]" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 transition duration-300 hover:-translate-y-2 hover:border-[var(--color-accent)]/50 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-light)] transition group-hover:bg-[var(--color-accent)] group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[var(--color-text)]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                  {project.description}
                </p>

                <div className="mt-7 flex-1">
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-[var(--color-text)]">
                    Key Features
                  </h4>

                  <ul className="space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-[var(--color-muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-light)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                  <TechnologyTags technologies={project.technologies} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
