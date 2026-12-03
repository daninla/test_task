import type { Task } from '@/types';
import styles from './task-summary.module.css';

export default function TaskSummary({ tasks }: { tasks: Task[] }) {
  const counts = {
    all: tasks.length,
    todo: tasks.filter(task => task.status === 'todo').length,
    inProgress: tasks.filter(task => task.status === 'in_progress').length,
    done: tasks.filter(task => task.status === 'done').length,
  };
  return (
    <section className={styles.grid} aria-label="Кількість завдань">
      <article className={styles.card}><span>Усього</span><strong>{counts.all}</strong></article>
      <article className={styles.card}><span>До виконання</span><strong>{counts.todo}</strong></article>
      <article className={styles.card}><span>У роботі</span><strong>{counts.inProgress}</strong></article>
      <article className={styles.card}><span>Завершено</span><strong>{counts.done}</strong></article>
    </section>
  );
}
