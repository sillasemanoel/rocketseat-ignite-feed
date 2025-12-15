import { PencilLine } from "@phosphor-icons/react";
import { Avatar } from "./Avatar";
import coverImage from "../assets/cover.jpeg";

import styles from "./Sidebar.module.css";

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <img
        className={styles.cover}
        src={coverImage}
      />

      <div className={styles.profile}>
        <Avatar src="https://github.com/sillasemanoel.png" />

        <strong>Sillas Emanoel</strong>
        <span>Full Stack Next.js Developer</span>
      </div>

      <footer>
        <a href="#">
          <PencilLine size={20} />
          Editar seu perfil
        </a>
      </footer>
    </aside>
  );
}
