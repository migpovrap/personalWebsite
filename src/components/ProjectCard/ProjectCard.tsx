import Image from "next/image";
import styles from "@/styles/components/ProjectCard.module.css";
import { Project } from "@/types/Projects";
import { AiFillStar } from "react-icons/ai";
import { BsGlobe } from "react-icons/bs";
import { languageIconMap } from "@/lib/DevIconMap";
import Tag from "@/components/ProjectCard/Tag";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const iconSrc = languageIconMap[project.language] || languageIconMap["Unknown"];

  return (
    <div className={styles.card}>
      <a
        className={styles.stretchedLink}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open repository ${project.git_name}`}
      />
      <div className={styles.link}>
        <div className={styles.content}>
          <div className={styles.header}>
            <div>
              <h3 className={styles.title}>{project.name}</h3>
              <h6 className={styles.gitName}>{project.git_name}</h6>
            </div>
            <div className={styles.meta}>
              <div className={styles.star}>
                <AiFillStar /> {project.stargazers_count}
              </div>
            </div>
          </div>
          <p className={styles.description}>{project.description || 'No description available'}</p>
          <div className={styles.footer}>
            <div className={styles.iconContainer}>
              <Image src={iconSrc} alt={`${project.language} icon`} width={20} height={20} className={styles.languageIcon} />
            </div>
            {project.homepage_url && (
              <div className={styles.iconContainer}>
                <a
                  className={styles.iconLink}
                  href={project.homepage_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsGlobe className={styles.icon} />
                </a>
              </div>
            )}
            <div className={styles.tags}>
              {project.tags?.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
