import Image from "next/image";
import styles from "@/styles/pages/NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <Image
        src="/bulldozer.png"
        width={400}
        height={400}
        alt="Bulldozer"
        className={styles.image}
        priority
      />
      <h1 className={styles.title}>404 — Page Not Found</h1>
    </div>
  );
}
