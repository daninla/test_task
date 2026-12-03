import type { TaskStatus } from "@/types";
import styles from './task-filters.module.css';

const options: Array<{ label: string; value: TaskStatus | "all" }> = [
  { label: "Усі", value: "all" },
  { label: "До виконання", value: "todo" },
  { label: "У роботі", value: "in_progress" },
  { label: "Завершені", value: "done" },
];

export default function TaskFilters({
  value,
  onChange,
}: {
  value: TaskStatus | "all";
  onChange: (value: TaskStatus | "all") => void;
}) {
  return (
    <div className={styles.filters} role="group" aria-label="Фільтр завдань">
      {options.map((option) => (
        <button
          key={option.value}
          className={`${styles.chip} ${value === option.value ? styles.active : ""}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
