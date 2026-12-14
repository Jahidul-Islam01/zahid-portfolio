
const workflowSteps = [
  {
    number: "01",
    title: "Research & Audit",
    description:
      "I start by understanding the website, target audience, competitors, search intent, and existing SEO opportunities.",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    description:
      "I organise keywords, content priorities, page improvements, and practical actions into a structured SEO plan.",
  },
  {
    number: "03",
    title: "Content & Implementation",
    description:
      "I create or refine SEO content, improve page structure, update metadata, and implement relevant on-page changes.",
  },
  {
    number: "04",
    title: "Review, Tracking & Optimisation",
    description:
      "I review published content, internal links, and search performance, track key results, and report findings and next priorities.",
  },
];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">

        {/* Section Heading */}
        <div className="max-w-[650px]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#008D99]" />

            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
              My Workflow
            </span>
          </div>

          <h2 className="mt-5 text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[38px] lg:text-[40px]">
            How I Work
          </h2>

          <p className="mt-4 text-[15px] leading-[1.8] text-[#64748B] sm:text-[16px]">
            A structured approach to research, planning,
            implementation, and continuous optimisation
            for effective digital results.
          </p>
        </div>

        {/* Workflow Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => (
            <div
              key={step.number}
              className="group flex h-full flex-col rounded-[22px] border border-[#DFE6EE] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8D9DC] hover:shadow-[0_10px_28px_rgba(20,43,73,0.06)]"
            >
              {/* Step Number */}
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6F6] text-[15px] font-bold text-[#008D99]">
                  {step.number}
                </span>

                <span
                  aria-hidden="true"
                  className="text-[20px] font-light text-[#B0BFCE] transition-colors group-hover:text-[#008D99]"
                >
                  ↗
                </span>
              </div>

              {/* Card Content */}
              <h3 className="mt-7 text-[18px] font-semibold leading-[1.4] text-[#142B49]">
                {step.title}
              </h3>

              <p className="mt-3 text-[13px] leading-[1.85] text-[#64748B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
