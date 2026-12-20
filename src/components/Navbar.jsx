
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

function BrandMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <text
        x="4"
        y="35"
        fill="var(--color-text)"
        fontSize="31"
        fontWeight="800"
        letterSpacing="-3"
        fontFamily="Outfit, sans-serif"
      >
        ak
      </text>

      <path
        d="M3 32C12 7 37 3 44 13C39 25 21 39 5 39"
        stroke="#14B8A6"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState("dark");

  // Initialize and remember theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    const preferredTheme =
      savedTheme ||
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");

    setTheme(preferredTheme);
    document.documentElement.classList.toggle(
      "light",
      preferredTheme === "light"
    );
  }, []);

  // Change theme
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);

    document.documentElement.classList.toggle(
      "light",
      newTheme === "light"
    );

    localStorage.setItem("portfolio-theme", newTheme);
  };

  // Detect active section
  useEffect(() => {
    const updateActiveSection = () => {
      const activationPoint =
        window.scrollY + window.innerHeight * 0.35;

      let currentSection = "home";

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section && section.offsetTop <= activationPoint) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleNavigation = (href) => {
    setActiveSection(href.replace("#", ""));
    setMenuOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-navbar)] backdrop-blur-xl">
      <nav className="container mx-auto flex h-20 items-center justify-between px-5">
        {/* Brand */}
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

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.replace("#", "");

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={isActive ? "location" : undefined}
                className="relative py-2 text-sm font-medium transition-colors duration-300"
                style={{
                  color: isActive
                    ? "var(--color-accent-light)"
                    : "var(--color-muted)",
                }}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full transition-all duration-300 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0"
                  }`}
                  style={{
                    backgroundColor: "var(--color-accent)",
                  }}
                />
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-[var(--color-border)] p-2.5 text-[var(--color-text)] transition-all duration-300 hover:border-teal-500 hover:text-teal-500"
            aria-label={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[var(--color-text)] transition hover:bg-[var(--color-secondary)] md:hidden"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-secondary)] px-5 py-5 md:hidden">
          <div className="container mx-auto flex flex-col gap-5">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.replace("#", "");

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className="text-sm font-medium transition-colors duration-300"
                  style={{
                    color: isActive
                      ? "var(--color-accent-light)"
                      : "var(--color-muted)",
                  }}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
