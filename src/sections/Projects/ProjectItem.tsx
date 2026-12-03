import { TagList } from '../../components/TagList/TagList';
import { visibleDemoLink } from '../../lib/projects';
import { PROJECT_STATUS_LABELS, type Project } from '../../types/project';
import styles from './Projects.module.css';

interface ProjectItemProps {
  project: Project;
}

export function ProjectItem({ project }: ProjectItemProps) {
  const demo = visibleDemoLink(project);
  const titleId = `project-${project.slug}`;

  return (
    <article className={styles.item} aria-labelledby={titleId}>
      <div className={styles.media}>
        {project.media ? (
          <img
            src={project.media.src}
            alt={project.media.alt}
            width={project.media.width}
            height={project.media.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <p className={styles.mediaPlaceholder}>Screenshots coming with the update</p>
        )}
      </div>

      <div className={styles.body}>
        <h3 id={titleId} className={styles.title}>
          {project.title}
        </h3>
        <p className={styles.status} data-status={project.status}>
          {PROJECT_STATUS_LABELS[project.status]}
        </p>
        <p className={styles.summary}>{project.summary}</p>
        <TagList tags={project.tags} label={`${project.title} is built with`} />
        <p className={styles.links}>
          {project.links.repo && (
            <a href={project.links.repo} target="_blank" rel="noreferrer">
              View code<span className="visually-hidden"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer">
              Open live demo<span className="visually-hidden"> of {project.title} (opens in a new tab)</span>
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
