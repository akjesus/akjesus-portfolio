
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  Cloud,
  Wrench,
  Network,
  ShieldCheck,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    description: "Building modern, responsive and engaging user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "PHP",
      "Laravel",
      "Bootstrap"
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Developing secure APIs, server-side applications and business logic.",
    skills: [
      "Node.js",
      "Nest.js",,
      "Express.js",
      "REST APIs",
      "Authentication",
      "API Integration",
    ],
  },
  {
    title: "Database Administration",
    icon: Database,
    description: "Database design, administration, data management and optimisation.",
    skills: [
      "MySQL",
      "Oracle Database",
      "Oracle DBA",
      "MongoDB",
      "MongoDB DBA",
      "SQL",
      "Database Design",
    ],
  },
  {
    title: "Networking & Infrastructure",
    icon: Network,
    description: "Network configuration, connectivity management and infrastructure support.",
    skills: [
      "CCNA Networking",
      "LAN / WAN",
      "TCP/IP",
      "Routing & Switching",
      "Network Troubleshooting",
      "Structured Cabling",
      "Wireless LAN",
    ],
  },
  {
    title: "Systems Administration",
    icon: Server,
    description: "Managing computer systems, servers and IT environments.",
    skills: [
      "Windows Administration",
      "Windows Server",
      "Linux",
      "MCSE-related Skills",
      "User Management",
      "System Configuration",
    ],
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    description: "Deploying, hosting and maintaining applications and cloud infrastructure.",
    skills: [
      "AWS S3",
      "AWS Route 53",
      "Nginx",
      "PM2",
      "SSL Configuration",
      "Cloud Deployment",
    ],
  },
  {
    title: "Hardware & Technical Support",
    icon: Wrench,
    description: "Computer maintenance, diagnostics, repairs and technical support.",
    skills: [
      "CompTIA A+ Skills",
      "Hardware Maintenance",
      "Computer Diagnostics",
      "Hardware Upgrades",
      "Troubleshooting",
      "Preventive Maintenance",
    ],
  },
  {
    title: "Security & IT Solutions",
    icon: ShieldCheck,
    description: "Supporting security systems, digital examinations and integrated IT solutions.",
    skills: [
      "CCTV Installation",
      "CCTV Configuration",
      "Surveillance Monitoring",
      "CBT Systems",
      "Examination Administration",
      "IT Consulting",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    description: "Tools that support efficient development and collaboration workflows.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "npm",
    ],
  },
  {
    title: "Software Engineering",
    icon: Code2,
    description: "Building maintainable, scalable and integrated digital solutions.",
    skills: [
      "Component Architecture",
      "API Integration",
      "Responsive Design",
      "Application Development",
      "System Integration",
    ],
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
            A broad range of technical competencies spanning software
            engineering, database administration, networking, systems
            administration, cloud infrastructure and IT support.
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
