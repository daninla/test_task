export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="welcome-card">
        <p className="eyebrow">TASK MANAGER</p>
        <h1>Рабочее пространство задач</h1>
        <p className="intro">Основа приложения готова. Здесь появятся список задач, фильтр по статусу и управление задачами.</p>
        <div className="status-row" aria-label="Статусы задач">
          <span>К выполнению</span><span>В работе</span><span>Готово</span>
        </div>
      </section>
    </main>
  );
}
