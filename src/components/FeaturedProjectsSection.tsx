import { COPY, FEATURED_PROJECTS, type FeaturedProject, type Language } from '../data/elamesData';

interface FeaturedProjectsSectionProps {
  language: Language;
  onSelectProject: (project: FeaturedProject) => void;
  onViewAllProjects: () => void;
}

export function FeaturedProjectsSection({
  language,
  onSelectProject,
  onViewAllProjects,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projects" className="mb-16 lg:mb-20">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xs lg:text-sm font-medium uppercase tracking-[0.06em] text-[#25372F]">
            {COPY.sections.featuredProjects[language]}
          </h2>

          <button
            type="button"
            onClick={onViewAllProjects}
            className="text-xs font-medium text-[#25372F] pb-1 border-b border-[#25372F] hover:opacity-70 transition-opacity whitespace-nowrap"
          >
            {COPY.cta.viewAllProjects[language]}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group relative h-[330px] sm:h-[380px] lg:h-[420px] w-full overflow-hidden bg-[#EFEBE3] text-start rounded-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25372F]"
            >
              <img
                src={project.image}
                alt={project.title[language]}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/15 to-black/55" />

              <div className="absolute inset-x-7 bottom-7 text-white z-10">
                <h3 className="text-sm lg:text-lg font-medium leading-snug mb-1.5">
                  {project.title[language]}
                </h3>
                <p className="text-xs lg:text-sm font-normal text-white/90">
                  {project.meta[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
