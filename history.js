// history.js — Historial persistente compartido para CALIBRATE
const CalibrateHistory = (() => {
  const KEY = "calibrate_bet_history_v1";
  let currentFilter = "ALL";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 60)));
  }

  function injectStyles() {
    if (document.getElementById("cal-hist-styles")) return;
    const style = document.createElement("style");
    style.id = "cal-hist-styles";
    style.textContent = `
      .hist-wrap { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--border); }
      .hist-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-family: var(--font-mono); font-size: 0.78rem; font-weight: 700; }
      .hist-filters { display: flex; gap: 6px; margin-bottom: 10px; }
      .hist-fbtn { flex: 1; background: var(--bg-card); border: 1px solid var(--border); color: var(--text-muted); font-family: var(--font-mono); font-size: 0.66rem; padding: 4px 6px; border-radius: 4px; cursor: pointer; }
      .hist-fbtn.active { border-color: var(--accent); color: var(--text-primary); background: var(--accent-dim); }
      .hist-list { max-height: 240px; overflow-y: auto; display: flex; flex-direction: column; gap: 7px; }
      .hist-item { background: var(--bg-card); border: 1px solid var(--border); border-left: 3px solid var(--border); border-radius: 6px; padding: 8px 10px; font-family: var(--font-mono); font-size: 0.72rem; }
      .hist-item.win { border-left-color: var(--green); }
      .hist-item.lose { border-left-color: var(--red); }
      .hist-top { display: flex; justify-content: space-between; margin-bottom: 3px; }
      .hist-mod { font-size: 0.64rem; color: var(--text-muted); }
      .hist-pnl.win { color: var(--green); font-weight: 700; }
      .hist-pnl.lose { color: var(--red); font-weight: 700; }
      .hist-desc { color: var(--text-primary); font-family: var(--font-sans); font-size: 0.78rem; margin-bottom: 3px; }
      .hist-meta { display: flex; justify-content: space-between; font-size: 0.66rem; color: var(--text-muted); }
    `;
    document.head.appendChild(style);
  }

  function add({ module, title, stake, odd, payout }) {
    const list = load();
    const net = +(payout - stake).toFixed(2);
    const now = new Date();
    const time = now.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    list.unshift({
      id: Date.now(),
      module, // "VIRTUALES" o "CASINO"
      title,
      stake: +stake.toFixed(2),
      odd: odd ? +odd.toFixed(2) : null,
      payout: +payout.toFixed(2),
      net,
      won: net >= 0,
      time
    });
    save(list);
    render();
  }

  function clear() {
    localStorage.removeItem(KEY);
    render();
  }

  function setFilter(f) {
    currentFilter = f;
    render();
  }

  function render() {
    injectStyles();
    const container = document.getElementById("history-widget");
    if (!container) return;

    const all = load();
    const filtered = currentFilter === "ALL" ? all : all.filter(i => i.module === currentFilter);

    const itemsHtml = filtered.length === 0
      ? `<div style="color:var(--text-muted);font-size:0.76rem;text-align:center;padding:14px 0;">Sin apuestas registradas aún.</div>`
      : filtered.map(item => `
          <div class="hist-item ${item.won ? "win" : "lose"}">
            <div class="hist-top">
              <span class="hist-mod">${item.module} · ${item.time}</span>
              <span class="hist-pnl ${item.won ? "win" : "lose"}">${item.net >= 0 ? "+" : ""}$${item.net.toFixed(2)}</span>
            </div>
            <div class="hist-desc">${item.title}</div>
            <div class="hist-meta">
              <span>Apuesta: $${item.stake.toFixed(2)}${item.odd ? ` (@${item.odd})` : ""}</span>
              <span>Retorno: $${item.payout.toFixed(2)}</span>
            </div>
          </div>
        `).join("");

    container.innerHTML = `
      <div class="hist-wrap">
        <div class="hist-head">
          <span>HISTORIAL DE APUESTAS (${all.length})</span>
          <button class="btn-ghost" style="padding:2px 7px;font-size:0.65rem;" onclick="CalibrateHistory.clear()">LIMPIAR</button>
        </div>
        <div class="hist-filters">
          <button class="hist-fbtn ${currentFilter === "ALL" ? "active" : ""}" onclick="CalibrateHistory.setFilter('ALL')">TODO</button>
          <button class="hist-fbtn ${currentFilter === "VIRTUALES" ? "active" : ""}" onclick="CalibrateHistory.setFilter('VIRTUALES')">VIRTUALES</button>
          <button class="hist-fbtn ${currentFilter === "CASINO" ? "active" : ""}" onclick="CalibrateHistory.setFilter('CASINO')">CASINO</button>
        </div>
        <div class="hist-list">${itemsHtml}</div>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", render);
  return { add, clear, setFilter, render };
})();