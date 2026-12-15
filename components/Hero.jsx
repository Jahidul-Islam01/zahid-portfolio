
import Image from "next/image";

function Icon({ type }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.483 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.34-3.369-1.34-.455-1.157-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.893 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.11-4.555-4.943 0-1.092.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.56 9.56 0 0 1 12 6.82c.85.004 1.705.115 2.504.337 1.91-1.294 2.748-1.025 2.748-1.025.546 1.377.203 2.394.1 2.647.64.699 1.027 1.591 1.027 2.683 0 3.843-2.339 4.687-4.566 4.935.359.31.679.92.679 1.855 0 1.338-.012 2.418-.012 2.746 0 .268.18.58.688.481A10 10 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.89a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.86H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.75 1.36-1.55 2.79-1.55 2.98 0 3.53 1.96 3.53 4.51v5.29Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Jahidul-Islam01",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/zahidul-islam-2010a6382",
    icon: "linkedin",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-gradient relative isolate overflow-hidden"
    >
      {/* Smooth transition into white sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white"
      />

      <div className="site-container relative grid min-w-0 items-center gap-12 pb-20 pt-[126px] sm:pt-[140px] xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-12 xl:pb-24 xl:pt-[150px]">

        {/* INTRODUCTION */}
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F1] bg-white/65 px-3.5 py-2 text-xs font-medium text-[#526174]">
            <span className="h-2 w-2 rounded-full bg-[#008D99]" />
            Full Stack Development & SEO
          </div>

          {/* NAME */}
          <h1 className="mt-7 max-w-[690px] text-[clamp(2.1rem,7.5vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.055em] text-[#09162E] sm:text-[56px] xl:text-[64px] 2xl:text-[70px]">
            Hi, I&apos;m{" "}
            <span className="text-[#008D99]">Jahidul</span>
            <span className="block text-[#008D99]">
              Islam
            </span>
          </h1>

          {/* PROFESSIONAL TITLE */}
          <h2 className="mt-5 text-[18px] font-semibold leading-snug text-[#142B49] sm:text-[21px]">
            Full Stack Developer & SEO Expert
          </h2>

          {/* SHORT INTRO */}
          <p className="mt-4 max-w-[550px] text-[15px] leading-[1.8] text-[#526174] sm:text-[17px]">
            I build fast, responsive web applications and help
            businesses grow through strategic SEO, engaging
            content, and effective digital optimisation.
          </p>

          {/* BUTTONS & SOCIALS */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#09162E] px-6 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#142B49]"
            >
              View Projects
              <span aria-hidden="true">&#8599;</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DCE5ED] bg-white/70 px-5 text-[14px] font-semibold text-[#142B49] transition-colors hover:border-[#008D99] hover:bg-white"
            >
              <span className="text-[#008D99]" aria-hidden="true">
                &#10022;
              </span>
              Hire Me
            </a>

            <div className="flex items-center gap-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#142B49] transition-colors hover:bg-white/75 hover:text-[#008D99]"
                >
                  <Icon type={social.icon} />
                </a>
              ))}

              <a
                href="mailto:engr.jahidulislam1@gmail.com"
                title="Send me an email"
                aria-label="Send me an email"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#142B49] transition-colors hover:bg-white/75 hover:text-[#008D99]"
              >
                <Icon type="email" />
              </a>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
            <div>
              <p className="text-[30px] font-extrabold leading-none tracking-tight text-[#09162E]">
                3<span className="text-[#008D99]">+</span>
              </p>
              <p className="mt-2 text-[13px] text-[#64748B]">
                Years of Experience
              </p>
            </div>

            <div>
              <p className="text-[30px] font-extrabold leading-none tracking-tight text-[#09162E]">
                20<span className="text-[#008D99]">+</span>
              </p>
              <p className="mt-2 text-[13px] text-[#64748B]">
                Projects Completed
              </p>
            </div>
          </div>
        </div>

        {/* PORTRAIT */}
        <div className="relative mx-auto w-full max-w-[315px] pb-8 sm:max-w-[360px] xl:ml-auto xl:max-w-[380px]">
          <div className="relative aspect-[4/4.7] overflow-hidden rounded-[23px] border-[5px] border-white bg-white shadow-[0_15px_45px_-25px_rgba(20,43,73,0.3)]">
            <Image
              src="/images/zahid.png"
              alt="Jahidul Islam - Full Stack Developer and SEO Expert"
              fill
              priority
              sizes="(max-width: 640px) 315px, (max-width: 1280px) 360px, 380px"
              className="object-cover object-[center_25%]"
            />
          </div>

          {/* FLOATING PROFESSIONAL BADGE */}
          <div className="absolute bottom-1 left-2 right-2 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-[0_8px_25px_rgba(20,43,73,0.1)] backdrop-blur-sm sm:left-0 sm:right-auto sm:max-w-[350px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              Currently
            </p>
            <p className="mt-1 text-[13px] font-bold leading-5 text-[#09162E]">
              Team Lead SEO & Operations
            </p>
            <p className="text-[12px] text-[#526174]">
              XY Digital Solution
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
