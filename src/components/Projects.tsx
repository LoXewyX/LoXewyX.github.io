import {
  projects,
  projectFilters,
  type Project,
  type ProjectCategory,
} from '@/data/content';
import { Icon } from './Icon';
import { SectionTag } from './SectionTag';

export type ProjectFilter = 'Todos' | ProjectCategory;

interface ProjectsProps {
  filter: ProjectFilter;
  onFilter: (filter: ProjectFilter) => void;
}

function countFor(filter: ProjectFilter) {
  if (filter === 'Todos') return projects.length;
  return projects.filter((project) => project.category === filter).length;
}

function ProjectCard({
  project,
  index,
  featured,
  animationIndex,
}: {
  project: Project;
  index: number;
  featured: boolean;
  animationIndex: number;
}) {
  return (
    <article
      class={`project-card ${featured ? 'project-card--featured' : ''}`}
      style={{ animationDelay: `${Math.min(animationIndex, 6) * 65}ms` }}
    >
      <a
        class="project-card__link"
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver el proyecto ${project.title} en GitHub (se abre en una pestaña nueva)`}
      >
        <div class="project-card__media">
          <img
            src={project.image}
            alt={project.imageAlt}
            width="1184"
            height="880"
            loading="lazy"
            decoding="async"
            data-parallax="0.07"
          />
          <span class="project-card__shade" aria-hidden="true" />
          <span class="project-card__scan" aria-hidden="true" />
          <div class="project-card__meta" aria-hidden="true">
            <span class="project-card__index">{String(index + 1).padStart(2, '0')}</span>
            <span class="project-card__category">{project.category}</span>
          </div>
        </div>

        <div class="project-card__body">
          {featured ? <span class="project-card__eyebrow">Proyecto destacado</span> : null}
          <div class="project-card__title-row">
            <h3>{project.title}</h3>
            <span class="project-card__arrow" aria-hidden="true">
              <Icon name="arrowUpRight" size={19} />
            </span>
          </div>
          <p class="project-card__description">{project.description}</p>
          <ul class="tech-list" aria-label={`Tecnologías de ${project.title}`}>
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <span class="project-card__cta">
            Ver código
            <Icon name="arrowRight" size={15} />
          </span>
        </div>
      </a>
    </article>
  );
}

export function Projects({ filter, onFilter }: ProjectsProps) {
  const showFeatured = filter === 'Todos';
  const visibleProjects = showFeatured
    ? projects
    : projects.filter((project) => project.category === filter);
  const featuredProject = showFeatured ? projects.find((project) => project.featured) : undefined;
  const gridProjects = featuredProject
    ? visibleProjects.filter((project) => project.id !== featuredProject.id)
    : visibleProjects;

  return (
    <section id="proyectos" class="section projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="projects__head" data-reveal>
          <div>
            <SectionTag index="02" label="Proyectos" />
            <h2 id="projects-title" class="section-title">
              Sistemas <span class="accent-text">desplegados.</span>
            </h2>
          </div>
          <p class="section-copy">
            Una selección de proyectos reales: web, Android, Python y lenguajes propios. Todo
            el código está abierto en GitHub.
          </p>
        </div>

        <div class="projects__toolbar" data-reveal>
          <div class="projects__filters" role="group" aria-label="Filtrar proyectos por categoría">
            {projectFilters.map((option) => (
              <button
                key={option}
                type="button"
                class={`filter-btn ${filter === option ? 'is-active' : ''}`}
                aria-pressed={filter === option}
                onClick={() => onFilter(option)}
              >
                <span>{option}</span>
                <span class="filter-btn__count">{String(countFor(option)).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <p class="projects__result" role="status" aria-live="polite">
            {String(visibleProjects.length).padStart(2, '0')}{' '}
            {visibleProjects.length === 1 ? 'sistema visible' : 'sistemas visibles'}
          </p>
        </div>

        <div class="projects__content" key={filter}>
          {featuredProject ? (
            <ProjectCard
              project={featuredProject}
              index={projects.findIndex((project) => project.id === featuredProject.id)}
              featured
              animationIndex={0}
            />
          ) : null}

          <div class="projects__grid">
            {gridProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={projects.findIndex((item) => item.id === project.id)}
                featured={false}
                animationIndex={index + (featuredProject ? 1 : 0)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
