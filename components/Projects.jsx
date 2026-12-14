
import Image from "next/image";

const projects = [
  {
    description:
      "A responsive web application with interactive pages and a user-friendly browsing experience.",
    image: "/images/projects/project-1.png",
    imageAlt: "Dev Stack website screenshot",
    technologies: ["React.js", "Node.js"],
    live: "https://b-14-asseiment-5.vercel.app/",
    github:
      "https://github.com/Jahidul-Islam01/B-14-Asseiment-5",
  },
  {
    description:
      "A fitness-focused web application designed to help users explore and manage fitness-related activities.",
    image: "/images/projects/fit-track.png",
    imageAlt: "Fit Track website screenshot",
    technologies: ["React.js", "Node.js"],
    live: "https://fit-track-three-fawn.vercel.app/",
    github: "https://github.com/Jahidul-Islam01/fit-track",
  },
  {
    description:
      "A market price information website that helps users explore everyday product prices and compare rates.",
    image: "/images/projects/bazar-dor.png",
    imageAlt: "Bazar Dor website screenshot",
    technologies: ["React.js", "Node.js", "MongoDB"],
    live: "https://bazar-dor-khaki-eight.vercel.app/",
    github: "https://github.com/Jahidul-Islam01/bazar-dor",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DFE6EE] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B8D9DC] hover:shadow-[0_12px_30px_rgba(20,43,73,0.07)]">

      {/* Website Screenshot */}
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open live website: ${project.imageAlt}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#F3F6F9]"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      {/* Description, Technologies and Links */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Short Description */}
        <p className="text-[13px] leading-[1.8] text-[#64748B]">
          {project.description}
        </p>

        {/* Technology Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#DFE6EE] bg-[#F3F6F9] px-3 py-1.5 text-[11px] font-medium text-[#526174]"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-[#EDF1F5] pt-4"
             style={{ marginTop: "auto" }}
        >
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#008D99] transition-colors hover:text-[#142B49]"
          >
            Live Demo
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#526174] transition-colors hover:text-[#008D99]"
          >
            GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="site-container">

        {/* Section Heading */}
        <div className="max-w-[650px]">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 rounded-full bg-[#008D99]" />

            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#008D99]">
              My Projects
            </span>
          </div>

          <h2 className="mt-5 text-[32px] font-bold leading-[1.2] tracking-[-0.04em] text-[#142B49] sm:text-[38px] lg:text-[40px]">
            Featured Projects
          </h2>

          <p className="mt-4 text-[15px] leading-[1.8] text-[#64748B] sm:text-[16px]">
            A selection of my development projects,
            with live applications and source code
            available to explore.
          </p>
        </div>

        {/* Three Project Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.github}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
