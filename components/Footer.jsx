
const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#E5EBF1] bg-white">
      <div className="site-container">
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:gap-6 md:py-8 md:text-left">

          {/* Brand Logo */}
          <a
            href="#home"
            aria-label="Zahid - Back to top"
            className="shrink-0 text-[24px] font-extrabold tracking-[-0.06em] text-[#142B49] transition-opacity hover:opacity-80"
          >
            Zahid
            <span className="text-[#008D99]">.</span>
          </a>

          {/* Footer Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-[#526174] transition-colors duration-200 hover:text-[#008D99]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-[12px] leading-[1.6] text-[#8291A3]">
            © {new Date().getFullYear()} Zahid.
            <span className="hidden sm:inline">
              {" "}All rights reserved.
            </span>
          </p>

        </div>
      </div>
    </footer>
  );
}
