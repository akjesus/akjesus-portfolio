
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const contactEmail = "cutytongy@gmail.com";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+234 802 074 5685",
    href: "tel:+2348020745685",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Enugu, Nigeria",
    href: null,
  },
];

const services = [
  "Full-Stack Web Development",
  "Website Design & Development",
  "Database & API Development",
  "Cloud & Server Deployment",
  "Networking & Infrastructure",
  "CCTV Installation & Monitoring",
  "Hardware Maintenance & Support",
  "CBT Services",
  "IT Consulting",
  "Other Enquiry",
];

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const service = formData.get("service");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="section-padding bg-[var(--color-primary)]"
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
            Let's connect
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Let's Build Something <span className="accent-text">Great</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            Have a project in mind, need technical assistance, or simply want
            to discuss an idea? Let's turn your technology needs into practical
            solutions.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent-light)]">
              Get in touch
            </p>

            <h3 className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
              Let's start a conversation.
            </h3>

            <p className="mt-5 max-w-md leading-8 text-[var(--color-muted)]">
              I'm available for web development projects, IT consulting,
              infrastructure solutions, collaborations, and other
              technology-related opportunities.
            </p>

            <div className="mt-10 space-y-7">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div key={detail.title} className="flex items-center gap-5">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <p className="text-sm text-[var(--color-muted)]">
                        {detail.title}
                      </p>

                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-1 inline-flex items-center gap-2 font-semibold text-[var(--color-text)] transition hover:text-[var(--color-accent-light)]"
                        >
                          {detail.value}
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        <p className="mt-1 font-semibold text-[var(--color-text)]">
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Enquiry Callout */}
            <div className="mt-12 rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <MessageCircle
                  className="text-[var(--color-accent-light)]"
                  size={24}
                />

                <h4 className="font-bold text-[var(--color-text)]">
                  Have a project or urgent enquiry?
                </h4>
              </div>

              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                Tell me what you need, and let's explore how technology can
                help you achieve your goals.
              </p>

              <a
                href={`mailto:${contactEmail}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-light)] transition hover:gap-3"
              >
                Send an email
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 shadow-xl sm:p-9"
          >
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[var(--color-text)]">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                Fill in the details below and I'll look forward to hearing
                from you.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-[var(--color-text)]"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-[var(--color-text)]"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="john@example.com"
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-service"
                className="mb-2 block text-sm font-medium text-[var(--color-text)]"
              >
                Service Required
              </label>

              <select
                id="contact-service"
                name="service"
                required
                defaultValue=""
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition focus:border-[var(--color-accent)]"
              >
                <option value="" disabled>
                  Select a service
                </option>

                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-[var(--color-text)]"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="How can I help you?"
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-[var(--color-text)]"
              >
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                placeholder="Tell me about your project or enquiry..."
                className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[var(--color-accent)] px-6 py-4 text-sm font-bold text-white transition hover:brightness-110"
            >
              Send Message
              <Send size={18} />
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-[var(--color-muted)]">
              Your default email application will open with your message
              prepared for sending.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
