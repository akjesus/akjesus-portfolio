
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "cutytongy@gmail.com",
    href: "mailto:cutytongy@gmail.com",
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

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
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
            Let's connect
          </p>

          <h2 className="text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Let's Build Something <span className="accent-text">Great</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[var(--color-muted)]">
            Have a project in mind, need technical assistance, or simply want
            to discuss an idea? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-[var(--color-text)]">
              Let's start a conversation.
            </h3>

            <p className="mt-4 max-w-md leading-8 text-[var(--color-muted)]">
              I'm open to discussing web development projects, IT consulting,
              collaborations, and opportunities to create meaningful digital
              solutions.
            </p>

            <div className="mt-10 space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;

                return (
                  <div key={detail.title} className="flex items-center gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-light)]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-sm text-[var(--color-muted)]">
                        {detail.title}
                      </p>

                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="mt-1 block font-medium text-[var(--color-text)] transition hover:text-[var(--color-accent-light)]"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-medium text-[var(--color-text)]">
                          {detail.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 p-6">
              <div className="flex items-center gap-3">
                <MessageCircle
                  className="text-[var(--color-accent-light)]"
                  size={23}
                />

                <h4 className="font-semibold text-[var(--color-text)]">
                  Have an urgent enquiry?
                </h4>
              </div>

              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                Send me a message and let's discuss how I can help.
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 sm:p-9"
          >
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
                  placeholder="john@example.com"
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
                />
              </div>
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
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[var(--color-accent)] px-6 py-4 text-sm font-bold text-white transition hover:bg-[var(--color-accent-light)]"
            >
              Send Message
              <Send size={18} />
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-[var(--color-muted)]">
              This form opens your default email application to send the
              message.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
