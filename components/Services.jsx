
const services = [
  {
    title: "Full Stack Web Development",
    description:
      "I build modern, responsive websites and web applications with clean interfaces, reliable functionality, and user-friendly experiences.",
    icon: "code",
  },
  {
    title: "Search Engine Optimisation (SEO)",
    description:
      "I improve website visibility through keyword research, technical SEO, on-page optimisation, and effective search strategies.",
    icon: "search",
  },
  {
    title: "SEO Content Writing",
    description:
      "I create engaging, search-focused website and blog content that matches user intent and supports organic growth.",
    icon: "writing",
  },
];

function ServiceIcon({ type }) {
  const commonProps = {
    width: 25,
    height: 25,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "code") {
    return (
      <svg {...commonProps}>
        <path d="m8 5-6 7 6 7" />
        <path d="m16 5 6 7-6 7" />
        <path d="m14 3-4 18" />
      </svg>
    );
  }

  if (type === "search") {
    return (
      <svg {...commonProps}>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
        <path d="m8 11 2 2 4-5" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M12 20h9" />
      <path d="M15.5 4.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4 9.5-9.5Z" />
      <path d="M4 4h7" />
      <path d="M4 8h5" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="site-container">

        {/* Section Heading */}
        <div className="max-w-[780px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#008D99]">
            Services
          </p>

          <h2 className="mt-4 text-[34px] font-bold leading-[1.15] tracking-[-0.045em] text-[#09162E] sm:text-[44px] lg:text-[40px]">
            Digital Solutions for Real Growth
          </h2>

          <p className="mt-4 max-w-[680px] text-[15px] leading-[1.75] text-[#64748B] sm:text-[16px]">
            From full stack development to SEO and content
            writing, I help businesses build a stronger
            online presence.
          </p>
        </div>

        {/* Three Responsive Service Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {services.map((service) => (
            <article
              key={service.title}
              className="flex h-full flex-col rounded-[22px] border border-[#DFE6EE] bg-white p-6 transition-all duration-300 hover:border-[#B8D9DC] hover:shadow-[0_8px_24px_rgba(20,43,73,0.05)] sm:p-7 lg:min-h-[240px] lg:p-8"
            >

              {/* Service Icon */}
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[18px] bg-[#EAF6F6] text-[#008D99]">
                <ServiceIcon type={service.icon} />
              </div>

              {/* Service Title */}
              <h3 className="mt-7 text-[18px] font-semibold leading-[1.4] tracking-[-0.02em] text-[#09162E] sm:text-[19px]">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="mt-3 text-[14px] leading-[1.75] text-[#64748B]">
                {service.description}
              </p>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
