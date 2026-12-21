
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Monitor,
  ChevronDown,
  Check,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const themeOptions = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [themePreference, setThemePreference] = useState("system");
  const [systemTheme, setSystemTheme] = useState("dark");

  // Apply the selected theme preference
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: light)"
    );

    const savedTheme = localStorage.getItem("portfolio-theme");

    const initialPreference = ["system", "light", "dark"].includes(
      savedTheme
    )
      ? savedTheme
      : "system";

    const applyTheme = (preference, systemIsLight) => {
      const resolvedTheme =
        preference === "system"
          ? systemIsLight
            ? "light"
            : "dark"
          : preference;

      document.documentElement.classList.toggle(
        "light",
        resolvedTheme === "light"
      );

      return resolvedTheme;
    };

    setThemePreference(initialPreference);
    setSystemTheme(mediaQuery.matches ? "light" : "dark");

    applyTheme(initialPreference, mediaQuery.matches);

    const handleSystemThemeChange = (event) => {
      const newSystemTheme = event.matches ? "light" : "dark";

      setSystemTheme(newSystemTheme);

      if (initialPreference === "system" ||
          localStorage.getItem("portfolio-theme") === "system" ||
          !["light", "dark"].includes(
            localStorage.getItem("portfolio-theme")
          )) {
        document.documentElement.classList.toggle(
          "light",
          event.matches
        );
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };
  }, []);

  // Select a theme preference
  const selectTheme = (preference) => {
    setThemePreference(preference);
    setThemeMenuOpen(false);

    localStorage.setItem("portfolio-theme", preference);

    const resolvedTheme =
      preference === "system" ? systemTheme : preference;

    document.documentElement.classList.toggle(
      "light",
      resolvedTheme === "light"
    );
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

  const currentTheme =
    themePreference === "system" ? systemTheme : themePreference;

  const CurrentThemeIcon =
    themeOptions.find(
      (option) => option.value === themePreference
    )?.icon || Monitor;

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
          {/* Theme Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen(!themeMenuOpen)}
              aria-label={`Theme preference: ${themePreference}`}
              aria-expanded={themeMenuOpen}
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-3 py-2.5 text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]"
            >
              <CurrentThemeIcon size={18} />
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  themeMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {themeMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-44 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2 shadow-2xl">
                <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)]">
                  Appearance
                </p>

                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected =
                    themePreference === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => selectTheme(option.value)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition hover:bg-[var(--color-tertiary)]"
                      style={{
                        color: isSelected
                          ? "var(--color-accent-light)"
                          : "var(--color-text)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={17} />
                        {option.label}
                      </span>

                      {isSelected && <Check size={16} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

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
