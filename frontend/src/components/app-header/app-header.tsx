import type { User } from "@/types";
import styles from './app-header.module.css';

export default function AppHeader({
  user,
  onSignOut,
}: {
  user: User;
  onSignOut: () => void;
}) {
  return (
    <header className={styles.header}>
      <a className={styles.wordmark} href="#">
        Мої завдання
      </a>
      <div className={styles.account}>
        <span className={styles.email}>{user.email}</span>
        <button className="button button-secondary" onClick={onSignOut}>
          Вийти
        </button>
      </div>
    </header>
  );
}
