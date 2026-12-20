
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Cloud,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    description: "Building modern, responsive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Vite", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Developing APIs and application logic.",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database Management",
    icon: Database,
    description: "Structuring and managing application data.",
    skills: ["MySQL", "SQL", "Database Design"],
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    description: "Deploying and maintaining web applications.",
    skills: ["AWS S3", "AWS Route 53", "Nginx", "PM2", "SSL"],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    description: "Tools that support efficient development workflows.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "npm"],
  },
  {
    title: "Software Engineering",
    icon: Code2,
    description: "Building maintainable and integrated solutions.",
    skills: ["Component Architecture", "API Integration", "Responsive Design"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding bg-[var(--color-primary)]"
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
            My technical toolkit
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Skills & <span className="accent-text">Technologies</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            Technologies and tools I use to design, build, integrate, and
            deploy digital solutions.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-semibold text-[var(--color-text)]">
                    {group.title}
                  </h3>
                </div>

                <p className="mb-6 text-sm leading-7 text-[var(--color-muted)]">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[var(--color-border)] bg-[var(--color-tertiary)] px-3 py-2 text-xs font-medium text-[var(--color-text)] transition hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent-light)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
