
const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
  },
  {
    title: "Development Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
    ],
  },
  {
    title: "SEO & Digital Strategy",
    skills: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Keyword Research",
      "SEO Content Writing",
      "Google Analytics",
      "Microsoft Clarity",
      "SEMrush",
      "Ahrefs",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">

        {/* Left-Aligned Section Heading */}
        <div className="max-w-[650px]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#008D99]" />

            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
              My Expertise
            </span>
          </div>

          <h2 className="mt-5 text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[38px] lg:text-[40px]">
            Skills &amp; Technologies
          </h2>

          <p className="mt-4 text-[15px] leading-[1.8] text-[#64748B] sm:text-[16px]">
            A combination of development technologies and SEO
            expertise to build effective digital experiences.
          </p>
        </div>

        {/* Four Skill Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-[22px] border border-[#DFE6EE] bg-white p-6 transition-colors duration-200 hover:border-[#B8D9DC] sm:p-7"
            >
              <h3 className="text-[18px] font-semibold text-[#142B49] sm:text-[20px]">
                {group.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-[#DFE6EE] bg-[#F3F6F9] px-3.5 py-2 text-[12px] font-medium leading-[1.3] text-[#142B49] transition-colors duration-200 hover:border-[#A9D7DA] hover:bg-[#ECF8F8] sm:text-[13px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
