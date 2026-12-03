"use client";

import type { SubmitEvent } from "react";
import type { Task, TaskStatus } from "@/types";
import type { TaskInput } from "@/features/tasks/api/tasks";
import styles from './task-form.module.css';

const statuses: Array<{ label: string; value: TaskStatus }> = [
  { label: "До виконання", value: "todo" },
  { label: "У роботі", value: "in_progress" },
  { label: "Завершено", value: "done" },
];

export default function TaskForm({
  task,
  busy,
  onSave,
  onCancel,
}: {
  task?: Task;
  busy: boolean;
  onSave: (input: TaskInput) => void;
  onCancel: () => void;
}) {
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    onSave({
      title: String(values.get("title")).trim(),
      description: String(values.get("description")).trim(),
      status: values.get("status") as TaskStatus,
    });
  }
  return (
    <form className={styles.form} onSubmit={submit}>
      <label>
        Назва
        <input
          name="title"
          defaultValue={task?.title}
          placeholder="Напишіть назву завдання"
          maxLength={200}
          required
          autoFocus
        />
      </label>
      <label>
        Опис
        <textarea
          name="description"
          defaultValue={task?.description}
          placeholder="Додайте опис (необов’язково)"
          rows={3}
        />
      </label>
      <label>
        Статус
        <select name="status" defaultValue={task?.status ?? "todo"}>
          {statuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.actions}>
        <button
          type="button"
          className="button button-secondary"
          onClick={onCancel}
        >
          Скасувати
        </button>
        <button className="button button-primary" disabled={busy}>
          {busy ? "Зберігаємо…" : task ? "Зберегти" : "Додати завдання"}
        </button>
      </div>
    </form>
  );
}
