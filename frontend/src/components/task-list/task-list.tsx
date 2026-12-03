import type { Task } from "@/types";
import styles from './task-list.module.css';

const labels = {
  todo: "До виконання",
  in_progress: "У роботі",
  done: "Завершено",
} as const;

export default function TaskList({
  tasks,
  onEdit,
  onDelete,
  deleting,
}: {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  deleting: boolean;
}) {
  if (!tasks.length)
    return (
      <div className={styles.empty}>
        <h2>Завдань поки немає</h2>
        <p>Додайте завдання, щоб почати планування.</p>
      </div>
    );
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <article className={styles.card} key={task.id}>
          <div className={styles.copy}>
            <h3 className={task.status === "done" ? styles.completed : ""}>
              {task.title}
            </h3>
            {task.description && <p>{task.description}</p>}
            <span className={`${styles.badge} ${styles[task.status]}`}>
              {labels[task.status]}
            </span>
          </div>
          <div className={styles.actions}>
            <button
              className="button button-secondary"
              onClick={() => onEdit(task)}
            >
              Змінити
            </button>
            <button
              className="button button-danger"
              disabled={deleting}
              onClick={() => onDelete(task)}
            >
              Видалити
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
