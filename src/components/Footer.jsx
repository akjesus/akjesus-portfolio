
import { ArrowUp, Heart, ArrowUpRight } from "lucide-react";
import { FaGithub, FaTwitter, FaFacebook } from "react-icons/fa";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/akjesus",
    icon: FaGithub,
  },
  {
    name: "Twitter",
    href: "https://www.twitter.com/akjesus01",
    icon: FaTwitter,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/akjesus",
    icon: FaFacebook,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-secondary)]">
      <div className="container mx-auto px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3 md:items-center">

          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              aria-label="akjesus - Home"
              className="inline-block text-2xl font-extrabold tracking-tight"
            >
              <span className="text-[var(--color-text)]">ak</span>
              <span className="text-[var(--color-accent-light)]">
                jesus.
              </span>
            </a>

            <p className="mt-3 text-sm font-medium text-[var(--color-text)]">
              Full-Stack Developer & IT Consultant
            </p>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-7 text-[var(--color-muted)] md:mx-0">
              Building digital solutions and delivering technology that
              makes a difference.
            </p>
          </div>

          {/* Navigation */}
          <div className="text-center">
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text)]">
              Quick Links
            </h3>

            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-text)]">
              Connect With Me
            </h3>

            <div className="flex justify-center gap-4 md:justify-end">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent-light)]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

            <a
              href="mailto:cutytongy@gmail.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-light)] transition hover:gap-3"
            >
              Let's work together
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-[var(--color-border)]" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row">
          <p className="text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} akjesus. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
            Designed & built with
            <Heart
              size={13}
              className="fill-[var(--color-accent)] text-[var(--color-accent)]"
            />
            using React
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] transition hover:text-[var(--color-accent-light)]"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
