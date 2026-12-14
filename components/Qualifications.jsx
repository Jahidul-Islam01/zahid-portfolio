
const journey = [
  {
    year: "2022",
    title: "Started Coding",
    description:
      "Began my web development journey by learning HTML, CSS, and JavaScript fundamentals. Focused on building a strong foundation in coding and responsive web design.",
  },
  {
    year: "2023",
    title: "Frontend with React",
    description:
      "Expanded my frontend skills with React.js, reusable components, state management, and responsive interfaces while building interactive web applications.",
  },
  {
    year: "2024",
    title: "Full Stack Development & SEO",
    description:
      "Advanced into Node.js, Express.js, REST APIs, and database integration. Alongside development, I began learning SEO fundamentals and Canva design.",
  },
  {
    year: "2025",
    title: "SEO, Content & Digital Strategy",
    description:
      "Deepened my SEO knowledge through keyword research, technical and on-page SEO, content writing, and optimisation. Gained more practical experience in digital strategies.",
  },
  {
    year: "2026",
    title: "Team Lead SEO & Operations",
    description:
      "Leading SEO strategy and operations at XY Digital Solution. Coordinating team workflows, managing project priorities, and supporting effective digital growth strategies.",
  },
];

export default function Qualifications() {
  return (
    <section
      id="journey"
      className="scroll-mt-24 bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="site-container">

        {/* Section Heading */}
        <div className="max-w-[650px]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#008D99]" />

            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
              My Journey
            </span>
          </div>

          <h2 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[36px] lg:text-[40px]">
            My Professional Journey
          </h2>

          <p className="mt-3 text-[14px] leading-[1.65] text-[#64748B] sm:text-[15px]">
            From learning web development to developing
            digital skills and leading SEO operations,
            each year has shaped my professional growth.
          </p>
        </div>

        {/* Compact Timeline */}
        <div className="relative mt-6 lg:mt-8">

          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[9px] top-3 w-px bg-[#DFE6EE] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="relative">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={item.year}
                  className="relative grid grid-cols-[18px_minmax(0,1fr)] gap-x-5 py-2 sm:py-2.5 lg:grid-cols-[minmax(0,1fr)_70px_minmax(0,1fr)] lg:gap-x-0"
                >

                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[9px] top-[15px] z-10 h-[12px] w-[12px] -translate-x-1/2 rounded-full border-[2px] border-white bg-[#39B966] shadow-[0_0_0_1px_#B8D9DC] sm:top-[17px] lg:left-1/2"
                  />

                  {/* Timeline Content */}
                  <div
                    className={`col-start-2 min-w-0 ${
                      isLeft
                        ? "lg:col-start-1 lg:pr-8 lg:text-right"
                        : "lg:col-start-3 lg:pl-8 lg:text-left"
                    }`}
                  >

                    {/* Year */}
                    <span className="text-[12px] font-bold tracking-[0.2em] text-[#008D99] sm:text-[13px]">
                      {item.year}
                    </span>

                    {/* Title */}
                    <h3 className="mt-1.5 text-[17px] font-bold leading-[1.35] tracking-tight text-[#09162E] sm:text-[18px]">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#64748B]">
                      {item.description}
                    </p>

                  </div>
                </li>
              );
            })}
          </ol>
        </div>

      </div>
    </section>
  );
}
