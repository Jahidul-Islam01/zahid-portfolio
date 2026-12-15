
"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Workflow", href: "#workflow" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const clickedSection = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);

      if (clickedSection.current) return;

      const threshold = Math.min(
        window.innerHeight * 0.3,
        220
      );

      let current = "";

      navLinks.forEach((link) => {
        const section = document.getElementById(
          link.href.slice(1)
        );

        if (
          section &&
          section.getBoundingClientRect().top <= threshold
        ) {
          current = link.href;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (atBottom && document.getElementById("contact")) {
        current = "#contact";
      }

      setActive(current);
    };

    const handleScrollEnd = () => {
      clickedSection.current = null;
      handleScroll();
    };

    const handleManualScroll = () => {
      clickedSection.current = null;
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }

      const scrollKeys = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
        " ",
      ];

      const tag = document.activeElement?.tagName;

      if (
        scrollKeys.includes(event.key) &&
        tag !== "INPUT" &&
        tag !== "TEXTAREA"
      ) {
        handleManualScroll();
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("scrollend", handleScrollEnd);

    window.addEventListener("wheel", handleManualScroll, {
      passive: true,
    });

    window.addEventListener("touchstart", handleManualScroll, {
      passive: true,
    });

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("wheel", handleManualScroll);
      window.removeEventListener("touchstart", handleManualScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Smooth navigation for every section
  const handleNavClick = (event, href) => {
    event.preventDefault();

    const section = document.getElementById(
      href.slice(1)
    );

    if (!section) return;

    clickedSection.current = href;

    setActive(href === "#home" ? "" : href);
    setMenuOpen(false);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main navigation"
        className={`pointer-events-auto mx-auto flex h-[64px] w-full max-w-[1160px] items-center justify-between gap-4 rounded-[20px] px-5 transition-all duration-300 sm:px-7 ${
          scrolled
            ? "border border-white/45 shadow-[0_8px_30px_rgba(20,43,73,0.07)]"
            : "border border-transparent shadow-none"
        }`}
        style={{
          backgroundColor: scrolled
            ? "rgba(255, 255, 255, 0.58)"
            : "transparent",

          backdropFilter: scrolled
            ? "blur(1px)"
            : "none",

          WebkitBackdropFilter: scrolled
            ? "blur(12px)"
            : "none",
        }}
      >
        {/* LOGO */}
        <a
          href="#home"
          onClick={(event) =>
            handleNavClick(event, "#home")
          }
          className="shrink-0 text-[23px] font-extrabold tracking-[-1.2px] text-[#142B49]"
        >
          Jahid
          <span className="text-[#008D99]">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) =>
                handleNavClick(event, link.href)
              }
              aria-current={
                active === link.href
                  ? "location"
                  : undefined
              }
              className={`group relative py-2 text-[13px] font-medium transition-colors duration-200 ${
                active === link.href
                  ? "text-[#008D99]"
                  : "text-[#526174] hover:text-[#008D99]"
              }`}
            >
              {link.name}

              {/* ACTIVE UNDERLINE */}
              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#008D99] transition-all duration-300 ${
                  active === link.href
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        {/* HIRE ME BUTTON */}
        <a
          href="#contact"
          onClick={(event) =>
            handleNavClick(event, "#contact")
          }
          className="hidden shrink-0 items-center gap-2 rounded-full bg-[#09162E] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#008D99] lg:inline-flex"
        >
          Hire Me
          <span aria-hidden="true">↗</span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5EE] bg-white/70 text-[#142B49] lg:hidden"
        >
          {menuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="pointer-events-auto mx-auto mt-2 w-full max-w-[1160px] rounded-[18px] border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) =>
                  handleNavClick(event, link.href)
                }
                aria-current={
                  active === link.href
                    ? "location"
                    : undefined
                }
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  active === link.href
                    ? "bg-[#E9F7F8] text-[#008D99]"
                    : "text-[#526174] hover:bg-[#F1F6FC]"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={(event) =>
                handleNavClick(event, "#contact")
              }
              className="mt-3 rounded-lg bg-[#09162E] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Hire Me ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
