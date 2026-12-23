import { projects } from "@/lib/projects";
import styles from "@/styles/pages/Projects.module.css";
import ProjectCard from "@/components/ProjectCard/ProjectCard";

export default function Projects() {
  return (
    <div className={styles.container}>
      <div className={styles.flexLayout}>
        {projects.map((project) => (
          <ProjectCard key={project.git_name} project={project} />
        ))}
      </div>
    </div>
  );
}
