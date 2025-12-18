import React, { useEffect } from "react";

export default function App() {
  const TG_USERNAME = "lianta85"; // ← твой ник без @

  const openTg = () => {
    window.open(`https://t.me/${TG_USERNAME}`, "_blank", "noopener,noreferrer");
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    // страховка от горизонтального скролла даже если в index.css что-то осталось
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
    return () => {
      document.documentElement.style.overflowX = "";
      document.body.style.overflowX = "";
    };
  }, []);

  const C = {
    brick: "#c23b16",
    teal: "#17997f",
    plum: "#482a38",
    amber: "#ed950a",
    rose: "#f66478",
    white: "#ffffff",
  };

  const page = {
    width: "100%",
    minHeight: "100vh",
    overflowX: "hidden",
    color: C.white,
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    background:
      "radial-gradient(1200px 700px at 12% 18%, rgba(23,153,127,0.85), transparent 60%)," +
      "radial-gradient(900px 600px at 82% 28%, rgba(246,100,120,0.70), transparent 58%)," +
      "radial-gradient(1000px 700px at 55% 85%, rgba(237,149,10,0.45), transparent 55%)," +
      `linear-gradient(135deg, ${C.teal} 0%, ${C.plum} 55%, ${C.rose} 100%)`,
  };

  const wrap = {
    width: "100%",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "24px 18px 70px",
  };

  const glass = {
    background: "rgba(255,255,255,0.14)",
    border: "1px solid rgba(255,255,255,0.22)",
    borderRadius: 28,
    backdropFilter: "blur(16px)",
    boxShadow: "0 18px 50px rgba(0,0,0,0.30)",
  };

  const buttonPrimary = {
    appearance: "none",
    border: "none",
    cursor: "pointer",
    color: "#1b0d10",
    fontWeight: 800,
    borderRadius: 999,
    padding: "14px 20px",
    background: `linear-gradient(135deg, ${C.amber}, ${C.rose})`,
    boxShadow: "0 12px 28px rgba(0,0,0,0.25)",
    whiteSpace: "nowrap",
  };

  const buttonGhost = {
    appearance: "none",
    cursor: "pointer",
    color: C.white,
    fontWeight: 700,
    borderRadius: 999,
    padding: "12px 16px",
    background: "rgba(0,0,0,0.14)",
    border: "1px solid rgba(255,255,255,0.22)",
    whiteSpace: "nowrap",
  };

  const chip = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(0,0,0,0.16)",
    border: "1px solid rgba(255,255,255,0.18)",
    fontSize: 13,
    fontWeight: 650,
    whiteSpace: "nowrap",
  };

  const section = {
    ...glass,
    padding: "22px",
    marginTop: 18,
  };

  const h1 = {
    fontSize: "clamp(34px, 4.2vw, 56px)",
    lineHeight: 1.04,
    letterSpacing: "-0.02em",
    margin: 0,
  };

  const h2 = {
    fontSize: "clamp(22px, 2.2vw, 28px)",
    margin: 0,
    letterSpacing: "-0.01em",
  };

  const p = {
    margin: 0,
    opacity: 0.92,
    lineHeight: 1.55,
    fontSize: 16,
  };

  const grid2 = {
    display: "grid",
    gridTemplateColumns: "1.25fr 0.75fr",
    gap: 18,
    alignItems: "stretch",
  };

  const card = {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.20)",
    borderRadius: 18,
    padding: "16px 16px",
    boxShadow: "0 14px 34px rgba(0,0,0,0.18)",
  };

  const miniLabel = {
    fontSize: 12,
    opacity: 0.85,
    marginBottom: 6,
  };

  return (
    <div style={page}>
      {/* простая адаптация для узких экранов */}
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        a { color: inherit; text-decoration: none; }

        @media (max-width: 920px) {
          .grid2 { grid-template-columns: 1fr !important; }
          .topbar { flex-wrap: wrap !important; gap: 10px !important; }
          .nav { width: 100% !important; justify-content: center !important; }
          .heroBtns { flex-wrap: wrap !important; }
        }
      `}</style>

      <div style={wrap}>
        {/* HEADER */}
        <div className="topbar" style={{ ...glass, padding: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 240 }}>
            <div
              aria-hidden="true"
              style={{
                width: 40,
                height: 40,
                borderRadius: 14,
                background:
                  "linear-gradient(135deg, rgba(23,153,127,0.9), rgba(246,100,120,0.85))",
                boxShadow: "0 12px 26px rgba(0,0,0,0.25)",
              }}
            />
            <div>
              <div style={{ fontWeight: 900, letterSpacing: "-0.01em" }}>
                Русский без паники
              </div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>
                ЕГЭ • ОГЭ • ВПР • онлайн
              </div>
            </div>
          </div>

          <div className="nav" style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
            <button style={buttonGhost} onClick={() => scrollToId("about")}>
              🧑‍🏫 Обо мне
            </button>
            <button style={buttonGhost} onClick={() => scrollToId("program")}>
              📚 Программа
            </button>
            <button style={buttonGhost} onClick={() => scrollToId("benefits")}>
              ✅ Плюсы
            </button>
          </div>

          <button style={buttonPrimary} onClick={openTg}>
            Записаться на курс
          </button>
        </div>

        {/* HERO */}
        <div style={section}>
          <div className="grid2" style={grid2}>
            <div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
                <span style={chip}>🎯 Подготовка к ЕГЭ/ОГЭ</span>
                <span style={chip}>🧩 Понятно и структурно</span>
                <span style={chip}>💻 7 лет онлайн</span>
              </div>

              <h1 style={h1}>Русский без паники</h1>

              <div style={{ height: 10 }} />

              <p style={{ ...p, fontSize: 17, maxWidth: 680 }}>
                Спокойно разбираем правила, учимся писать сочинения и готовимся к
                экзамену так, чтобы в день X было уверенно, а не страшно.
              </p>

              <div style={{ height: 18 }} />

              <div className="heroBtns" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button style={buttonPrimary} onClick={openTg}>
                  Записаться на курс
                </button>
                <button style={buttonGhost} onClick={() => scrollToId("program")}>
                  Смотреть программу ↓
                </button>
              </div>
            </div>

            <div style={{ ...card, padding: 18 }}>
              <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 10 }}>
                Быстрые цифры
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                <div style={card}>
                  <div style={miniLabel}>Опыт</div>
                  <div style={{ fontWeight: 900, fontSize: 22 }}>20+ лет</div>
                </div>
                <div style={card}>
                  <div style={miniLabel}>Онлайн</div>
                  <div style={{ fontWeight: 900, fontSize: 22 }}>7 лет</div>
                </div>
                <div style={card}>
                  <div style={miniLabel}>Средний балл ЕГЭ</div>
                  <div style={{ fontWeight: 900, fontSize: 22 }}>89</div>
                </div>
                <div style={card}>
                  <div style={miniLabel}>Формат</div>
                  <div style={{ fontWeight: 900, fontSize: 18 }}>
                    Только индивидуально
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <div id="about" style={section}>
          <h2 style={h2}>Обо мне</h2>
          <div style={{ height: 12 }} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
            <div style={card}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>
                Гафарова Наталья Николаевна
              </div>
              <div style={{ opacity: 0.9, marginTop: 6 }}>
                Красноярск — Самара — Москва
              </div>
              <div style={{ height: 10 }} />
              <p style={p}>
                Классическая методика в обрамлении новейших онлайн-технологий и
                авторских приёмов. Помогаю увидеть «ловушки» ЕГЭ и перестать в них
                попадать.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              <div style={card}>
                <div style={miniLabel}>Фокус</div>
                <div style={{ fontWeight: 900 }}>ЕГЭ / ОГЭ</div>
              </div>
              <div style={card}>
                <div style={miniLabel}>Скорость</div>
                <div style={{ fontWeight: 900 }}>Разбор «по полочкам»</div>
              </div>
              <div style={card}>
                <div style={miniLabel}>Связь</div>
                <div style={{ fontWeight: 900 }}>Telegram</div>
              </div>
            </div>
          </div>
        </div>

        {/* PROGRAM */}
        <div id="program" style={section}>
          <h2 style={h2}>Программа</h2>
          <div style={{ height: 12 }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Орфография</div>
              <p style={p}>
                Алгоритмы, «сигналы» и типовые ловушки. Не зубрёжка, а система.
              </p>
            </div>

            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Пунктуация</div>
              <p style={p}>
                Шаблоны для сложных случаев + тренировки на реальных формулировках.
              </p>
            </div>

            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Сочинение</div>
              <p style={p}>
                План, аргументация, композиция, речевые ошибки, критерии — спокойно и
                пошагово.
              </p>
            </div>

            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Стратегия экзамена</div>
              <p style={p}>
                Как распределять время, где «дешёвые» баллы, как не терять баллы на
                оформлении.
              </p>
            </div>
          </div>
        </div>

        {/* BENEFITS */}
        <div id="benefits" style={section}>
          <h2 style={h2}>Почему это работает</h2>
          <div style={{ height: 12 }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Индивидуально</div>
              <p style={p}>
                Темп и задания — под конкретного ученика и его пробелы.
              </p>
            </div>

            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Чёткая система</div>
              <p style={p}>
                Правила — в виде алгоритмов, чтобы применять, а не вспоминать наугад.
              </p>
            </div>

            <div style={card}>
              <div style={{ fontWeight: 900, marginBottom: 8 }}>Контроль прогресса</div>
              <p style={p}>
                Мини-диагностики, работа над ошибками и понятные цели по неделям.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div id="cta" style={section}>
          <div className="grid2" style={{ ...grid2, alignItems: "center" }}>
            <div>
              <h2 style={h2}>Готовы начать?</h2>
              <div style={{ height: 10 }} />
              <p style={{ ...p, maxWidth: 720 }}>
                Напишите в Telegram — обсудим цель, уровень и удобное расписание.
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button style={{ ...buttonPrimary, padding: "14px 22px" }} onClick={openTg}>
                Написать в Telegram
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div style={{ marginTop: 18, paddingBottom: 18, opacity: 0.88, fontSize: 13 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div>© {new Date().getFullYear()} «Русский без паники»</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span style={chip}>📍 Красноярск — Самара — Москва</span>
              <button style={buttonGhost} onClick={openTg}>💬 Telegram: @{TG_USERNAME}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
