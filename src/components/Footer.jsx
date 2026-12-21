
import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaTwitter, FaFacebook } from "react-icons/fa";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-secondary)]">
      <div className="container mx-auto px-5 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
          href="#home"
          onClick={() => handleNavigation("#home")}
          aria-label="akjesus - Home"
          className="flex items-center gap-2"
        >

          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-[var(--color-text)]">ak</span>
            <span className="text-[var(--color-accent-light)]">
              jesus
            </span>
            <span className="text-[var(--color-accent-light)]">.</span>
          </span>
        </a>

            <p className="mt-3 text-sm text-[var(--color-muted)]">
              Full-Stack Developer & ICT Engineer 
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-4">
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

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/akjesus"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.twitter.com/akjesus01"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="https://www.facebook.com/akjesus"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
            >
              <FaFacebook size={18} />
            </a>
          </div>
        </div>

        <div className="my-10 h-px bg-[var(--color-border)]" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
            Designed & built with
            <Heart
              size={13}
              className="fill-[var(--color-accent)] text-[var(--color-accent)]"
            />
            and React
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
