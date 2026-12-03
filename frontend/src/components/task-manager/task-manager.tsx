"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AppHeader from "@/components/app-header/app-header";
import AuthPanel from "@/components/auth-panel/auth-panel";
import TaskFilters from "@/components/task-filters/task-filters";
import TaskForm from "@/components/task-form/task-form";
import TaskList from "@/components/task-list/task-list";
import TaskSummary from "@/components/task-summary/task-summary";
import { useTaskActions, useTasks } from "@/features/tasks/api/hooks";
import { clearSession, useSession } from "@/lib/auth/session";
import type { Task, TaskStatus } from "@/types";
import type { TaskInput } from "@/features/tasks/api/tasks";
import styles from './task-manager.module.css';

export default function TaskManager() {
  const user = useSession();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<TaskStatus | "all">("all");
  const [editor, setEditor] = useState<"new" | Task | null>(null);
  const [notice, setNotice] = useState("");
  const summary = useTasks(undefined, Boolean(user));
  const tasksQuery = useTasks(filter === "all" ? undefined : filter, Boolean(user));
  const actions = useTaskActions(
    (message) => {
      setEditor(null);
      setNotice(message);
    },
    (message) => setNotice(message),
  );

  function saveTask(input: TaskInput) {
    if (editor === "new") actions.create.mutate(input);
    else if (editor) actions.update.mutate({ id: editor.id, input });
  }

  function signOut() {
    clearSession();
    queryClient.removeQueries({ queryKey: ["tasks"] });
    setEditor(null);
  }

  if (!user) return <AuthPanel />;

  return (
    <main className={styles.shell}>
      <AppHeader user={user} onSignOut={signOut} />
      <div className={styles.dashboard}>
        <section className={styles.pageHeading}>
          <div>
            <h1>Мої завдання</h1>
            <p>Плануйте справи та стежте за виконанням.</p>
          </div>
          <button
            className="button button-primary"
            onClick={() => {
              setNotice("");
              setEditor("new");
            }}
          >
            ＋ Нове завдання
          </button>
        </section>
        <TaskSummary tasks={summary.data ?? []} />
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Список завдань</h2>
            <TaskFilters value={filter} onChange={setFilter} />
          </div>
          {notice && (
            <div className={styles.notice} role="status">
              {notice}
              <button
                aria-label="Закрити повідомлення"
                onClick={() => setNotice("")}
              >
                ×
              </button>
            </div>
          )}
          {editor && (
            <div className={styles.editorCard}>
              <div className={styles.editorHeading}>
                <h2>
                  {editor === "new" ? "Нове завдання" : "Редагування завдання"}
                </h2>
                <button
                  className={styles.closeButton}
                  aria-label="Закрити"
                  onClick={() => setEditor(null)}
                >
                  ×
                </button>
              </div>
              <TaskForm
                task={editor === "new" ? undefined : editor}
                busy={actions.create.isPending || actions.update.isPending}
                onSave={saveTask}
                onCancel={() => setEditor(null)}
              />
            </div>
          )}
          {tasksQuery.isPending ? (
            <div className={styles.stateCard}>Завантажуємо завдання…</div>
          ) : tasksQuery.isError ? (
            <div className={styles.stateCard}>
              <p className={styles.errorText}>{tasksQuery.error.message}</p>
              <button
                className="button button-secondary"
                onClick={() => void tasksQuery.refetch()}
              >
                Спробувати ще раз
              </button>
            </div>
          ) : (
            <TaskList
              tasks={tasksQuery.data ?? []}
              deleting={actions.remove.isPending}
              onEdit={(task) => {
                setNotice("");
                setEditor(task);
              }}
              onDelete={(task) => {
                if (window.confirm(`Видалити завдання «${task.title}»?`))
                  actions.remove.mutate(task.id);
              }}
            />
          )}
        </section>
      </div>
    </main>
  );
}
