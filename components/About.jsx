
const expertise = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building responsive interfaces and functional web applications using modern technologies.",
  },
  {
    number: "02",
    title: "SEO & Content Strategy",
    description:
      "Improving search visibility through keyword research, content optimisation, and SEO strategies.",
  },
  {
    number: "03",
    title: "Team Leadership & Operations",
    description:
      "Coordinating workflows, managing priorities, and supporting effective project delivery.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* LEFT: SECTION HEADING */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#008D99]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
                About Me
              </span>
            </div>

            <h2 className="mt-5 max-w-[470px] text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[38px] lg:text-[40px]">
              Building Digital
              <span className="block text-[#008D99]">
                Experiences That Matter.
              </span>
            </h2>

            <p className="mt-5 max-w-[420px] text-[15px] leading-[1.85] text-[#64748B]">
              Combining technical development skills with
              search-focused digital strategies to build
              meaningful and effective online experiences.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-[#E5EBF1] bg-[#F8FAFC] px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F5F5] text-[#008D99]">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="7" width="18" height="14" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <path d="M3 12a17 17 0 0 0 18 0" />
                </svg>
              </span>

              <div>
                <p className="text-[11px] font-medium text-[#64748B]">
                  Currently working as
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-[#142B49]">
                  Team Lead SEO & Operations
                </p>
                <p className="text-[12px] text-[#526174]">
                  XY Digital Solution
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: BIO & EXPERTISE */}
          <div className="min-w-0">
            <p className="text-[16px] leading-[1.9] text-[#526174]">
              I'm <strong className="font-semibold text-[#142B49]">
                Jahidul Islam
              </strong>, a Full Stack Developer and SEO Expert
              passionate about creating functional websites
              and helping businesses strengthen their online
              presence.
            </p>

            <p className="mt-4 text-[16px] leading-[1.9] text-[#526174]">
              My work brings together web development, SEO,
              content strategy, and digital optimisation.
              Alongside building web applications, I focus on
              improving user experience, search visibility,
              and practical business outcomes.
            </p>

            <div className="mt-8">
              <h3 className="mb-4 text-[15px] font-bold text-[#142B49]">
                What I Focus On
              </h3>

              <div className="divide-y divide-[#E8EDF2] border-y border-[#E8EDF2]">
                {expertise.map((item) => (
                  <div
                    key={item.number}
                    className="flex items-start gap-4 py-4 sm:gap-5"
                  >
                    <span className="mt-0.5 shrink-0 text-[12px] font-bold text-[#008D99]">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="text-[14px] font-semibold text-[#142B49]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[13px] leading-[1.75] text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
