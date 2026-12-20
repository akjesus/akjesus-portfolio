
import { motion } from "framer-motion";
import {
  Code2,
  MonitorSmartphone,
  Database,
  Cloud,
  Settings,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Web Development",
    description:
      "End-to-end web application development, from interactive frontend interfaces to secure and functional backend systems.",
  },
  {
    icon: MonitorSmartphone,
    title: "Website Design & Development",
    description:
      "Modern, mobile-responsive websites designed to strengthen your online presence and deliver excellent user experiences.",
  },
  {
    icon: Database,
    title: "Database & API Development",
    description:
      "Well-structured databases, RESTful APIs, and reliable backend integrations that power digital applications.",
  },
  {
    icon: Cloud,
    title: "Cloud & Server Deployment",
    description:
      "Application deployment, server configuration, domain setup, SSL implementation, and hosting infrastructure.",
  },
  {
    icon: Settings,
    title: "IT Solutions & Integration",
    description:
      "Technology consulting, system integration, workflow automation, and customised solutions for organisational needs.",
  },
  {
    icon: Lightbulb,
    title: "Technical Consultation",
    description:
      "Practical technical guidance to help businesses evaluate technology options, plan projects, and solve IT challenges.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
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
            What I offer
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Professional <span className="accent-text">Services</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            I provide technology services that help individuals and
            organisations build, improve, and maintain their digital
            infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 transition duration-300 hover:-translate-y-2 hover:border-[var(--color-accent)] hover:bg-[var(--color-tertiary)]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-light)] transition group-hover:bg-[var(--color-accent)] group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="mb-4 text-lg font-bold text-[var(--color-text)]">
                  {service.title}
                </h3>

                <p className="text-sm leading-8 text-[var(--color-muted)]">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-light)] transition group-hover:gap-3"
                >
                  Enquire about this service
                  <ArrowUpRight size={17} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
