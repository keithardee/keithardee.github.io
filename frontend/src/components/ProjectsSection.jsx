import { Expand, Github, Code, Award, Settings, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePortfolioSection } from "@/hooks/use-portfolio-section";

const TAB_ICONS = { projects: Code, certificates: Award, techstack: Settings };

const ProjectGallery = ({ project, expanded = false }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const hasCarousel = project.images.length > 2;

  useEffect(() => {
    if (!hasCarousel) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % project.images.length);
    }, 2500);

    return () => window.clearInterval(intervalId);
  }, [hasCarousel, project.images.length]);

  return (
    <div className={`group/gallery relative overflow-hidden bg-accent/20 ${
      expanded ? "h-[min(65vh,36rem)] rounded-lg" : "h-48 -mx-8 -mt-8 mb-6"
    }`}>
      {hasCarousel ? (
        project.images.map((image, imageIndex) => (
          <img
            key={image}
            src={image}
            alt={`${project.title} screenshot ${imageIndex + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              activeImageIndex === imageIndex ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            decoding="async"
            width="400"
            height="192"
          />
        ))
      ) : (
        <>
          <img
            src={project.images[0]}
            alt={`${project.title} screenshot`}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            loading="lazy"
            decoding="async"
            width="400"
            height="192"
          />
          {project.images[1] && (
            <img
              src={project.images[1]}
              alt={`${project.title} alternate screenshot`}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover/gallery:opacity-100"
              loading="lazy"
              decoding="async"
              width="400"
              height="192"
            />
          )}
        </>
      )}
    </div>
  );
};

const ProjectDetailsDialog = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocusedElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedElement?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      tabIndex={-1}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="my-auto max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-border bg-background p-5 text-foreground shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="project-dialog-title" className="text-2xl font-bold font-serif sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-foreground/60">Project overview</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-foreground/70 transition hover:bg-accent/40 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label="Close project details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ProjectGallery project={project} expanded />

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto]">
          <div className="space-y-5">
            <section>
              <h4 className="mb-2 text-lg font-semibold">What it does</h4>
              <p className="leading-relaxed text-foreground/75">{project.details}</p>
            </section>
            <section>
              <h4 className="mb-2 text-lg font-semibold">Key features</h4>
              <ul className="space-y-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-foreground/75">
                    <span className="mt-1 text-primary" aria-hidden="true">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
            {project.contribution && (
              <section>
                <h4 className="mb-2 text-lg font-semibold">My contribution</h4>
                <p className="leading-relaxed text-foreground/75">{project.contribution}</p>
              </section>
            )}
          </div>

          <aside className="space-y-4 md:w-56">
            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-foreground/60">Built with</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-sm border border-border bg-accent/30 px-2.5 py-1 text-xs text-foreground/75">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-accent/20 px-3 py-2 text-sm text-foreground/70">
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub repository: Private
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeProjectDetails = useCallback(() => setSelectedProject(null), []);
  const {
    activeTab,
    getTabProps,
    tabs,
    projects: projectsData,
    certificates: certificatesData,
    techStackFlat,
  } = usePortfolioSection();

  return (
    <section id="projects" className="section-padding relative bg-accent/5">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Portfolio <span className="text-primary">Showcase</span>
          </h2>
          <p className="section-subtitle max-w-3xl">
            Explore my journey through projects, certifications, and technical expertise.
            Each section represents a milestone in my continuous learning path.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12 px-2">
          {tabs.map((tab) => {
            const { isActive, onClick } = getTabProps(tab.id);
            const Icon = TAB_ICONS[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={onClick}
                aria-pressed={isActive}
                aria-label={`Show ${tab.label}`}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-accent/30 text-foreground/70 hover:bg-accent/50 border border-border"
                }`}
              >
                <Icon className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[600px]">
          {activeTab === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projectsData.map((project, index) => (
                <article
                  key={project.id}
                  className="elegant-card-hover overflow-hidden opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group block w-full p-8 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary/60"
                    aria-label={`View details for ${project.title}`}
                  >
                    <ProjectGallery project={project} />
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={`${project.id}-${tag}`}
                            className="rounded-sm border border-border bg-accent/30 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/70"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="rounded-sm border border-border bg-accent/30 px-3 py-1 text-xs text-foreground/60">
                            +{project.tags.length - 4} more
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold font-serif transition-colors duration-300 group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="text-sm font-light leading-relaxed text-foreground/70">
                        {project.description}
                      </p>
                      <span className="inline-flex items-center gap-2 pt-2 text-sm text-primary">
                        View project details <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                  <div className="mx-8 flex items-center gap-2 border-t border-border py-4 text-xs uppercase tracking-wider text-foreground/60">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub: <span className="font-semibold">Private</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "certificates" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certificatesData.map((cert, index) => (
                <article
                  key={cert.id}
                  className="elegant-card-hover group overflow-hidden opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden mb-6 -mx-8 -mt-8 bg-accent/30">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      width="400"
                      height="192"
                      fetchpriority={index < 3 ? "high" : "low"}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = "none";
                        const fallback = e.target.nextElementSibling;
                        if (fallback) fallback.classList.remove("hidden");
                      }}
                    />
                    <div className="absolute inset-0 hidden flex items-center justify-center bg-accent/50" aria-hidden="true">
                      <Award className="h-16 w-16 text-primary/70" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-accent/30 text-foreground/70 rounded-sm border border-border">
                        {cert.issuer}
                      </span>
                      <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-accent/30 text-foreground/70 rounded-sm border border-border">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-serif group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <p className="text-foreground/70 leading-relaxed font-light text-sm">
                      {cert.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === "techstack" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 opacity-0 animate-fade-in">
              {techStackFlat.map((tech, i) => (
                <div
                  key={`${tech.name}-${i}`}
                  className="elegant-card-hover group flex flex-col items-center justify-center gap-4 p-6 text-center"
                >
                  <div className="text-5xl transition-transform duration-300 group-hover:scale-110">
                    {tech.Icon === "img" ? (
                      <img
                        src={tech.src}
                        alt={tech.name}
                        className={tech.iconClass}
                        loading="lazy"
                      />
                    ) : (
                      <tech.Icon className={tech.iconClass} />
                    )}
                  </div>
                  <p className="text-sm text-foreground/70 font-medium uppercase tracking-wider">
                    {tech.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {selectedProject && (
        <ProjectDetailsDialog
          project={selectedProject}
          onClose={closeProjectDetails}
        />
      )}
    </section>
  );
};
