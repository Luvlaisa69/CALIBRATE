// ==========================================
// ESTADO GLOBAL Y PERSISTENCIA (LOCALSTORAGE)
// ==========================================
const STORAGE_KEY = 'calibrate_terminal_v2';

let state = loadState();
let liveMarketsCache = [];
let activeTrade = null;
let pendingEstimation = null;
let activeUpdateMarketId = null;
let chartInstances = {};
let cachedWorkingModel = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const base = {
    balance: 1000.00,
    geminiApiKey: '',
    personalMarkets: [],
    positions: [],
    history: [],
    equityHistory: [{ label: 'Inicio', value: 1000.00 }]
  };
  if (!saved) return base;
  const parsed = JSON.parse(saved);
  return { ...base, ...parsed };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateWalletUI();
}

function recordEquityPoint(labelText) {
  const invested = state.positions.reduce((acc, p) => acc + p.invested, 0);
  const totalEquity = Number((state.balance + invested).toFixed(2));
  state.equityHistory.push({
    label: labelText || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    value: totalEquity
  });
  if (state.equityHistory.length > 40) state.equityHistory.shift();
}

// ==========================================
// INICIALIZACIÓN Y NAVEGACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  updateWalletUI();
  setupNavigation();
  setupModals();
  setupPersonalMarketCreator();

  fetchPolymarketLive('', false);
  renderPersonalMarkets();
  renderPortfolio();
});

function updateWalletUI() {
  document.getElementById('balance-display').textContent = `$${state.balance.toFixed(2)}`;
  const invested = state.positions.reduce((acc, p) => acc + p.invested, 0);
  document.getElementById('invested-display').textContent = `$${invested.toFixed(2)}`;
  document.getElementById('open-count').textContent = state.positions.length;
}

function setupNavigation() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = btn.dataset.tab;
      document.getElementById(`tab-${target}`).classList.add('active');

      if (target === 'portfolio') {
        renderPortfolio();
        syncPolymarketPositions();
      }
      if (target === 'personal') renderPersonalMarkets();
    });
  });

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      fetchPolymarketLive(chip.dataset.query, true);
    });
  });

  document.getElementById('btn-search-live').addEventListener('click', () => {
    const q = document.getElementById('live-search').value.trim();
    fetchPolymarketLive(q, false);
  });

  document.getElementById('live-search').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = document.getElementById('live-search').value.trim();
      fetchPolymarketLive(q, false);
    }
  });

  document.getElementById('btn-sync-poly').addEventListener('click', () => {
    syncPolymarketPositions(true);
  });
}

// ==========================================
// CONEXIÓN 1: POLYMARKET GAMMA API
// ==========================================
async function fetchWithCorsFallback(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Direct fetch blocked');
    return await res.json();
  } catch {
    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
    const resProxy = await fetch(proxyUrl);
    return await resProxy.json();
  }
}

async function fetchPolymarketLive(query = '', isCategory = false) {
  const statusEl = document.getElementById('live-status');
  const gridEl = document.getElementById('live-grid');
  statusEl.innerHTML = '<span class="pulse-dot"></span> Sincronizando cuotas reales desde Polymarket...';
  gridEl.innerHTML = '';

  let baseUrl = '';
  if (isCategory && query) {
    const tagMap = { 'UFC': 'ufc', 'Football': 'soccer', 'Trump': 'politics', 'Bitcoin': 'crypto' };
    const tag = tagMap[query] || query.toLowerCase();
    baseUrl = `https://gamma-api.polymarket.com/events?closed=false&active=true&limit=50&tag_slug=${tag}&order=volume24hr&ascending=false`;
  } else if (query) {
    baseUrl = `https://gamma-api.polymarket.com/events?closed=false&active=true&limit=50&title=${encodeURIComponent(query)}`;
  } else {
    baseUrl = `https://gamma-api.polymarket.com/events?closed=false&active=true&limit=50&order=volume24hr&ascending=false`;
  }

  try {
    let data = await fetchWithCorsFallback(baseUrl);
    if (isCategory && (query === 'UFC' || query === 'Football') && (!Array.isArray(data) || data.length < 5)) {
      const sportsUrl = `https://gamma-api.polymarket.com/events?closed=false&active=true&limit=50&tag_slug=sports&order=volume24hr&ascending=false`;
      const sportsData = await fetchWithCorsFallback(sportsUrl);
      if (Array.isArray(sportsData)) data = [...(Array.isArray(data) ? data : []), ...sportsData];
    }

    liveMarketsCache = parsePolymarketEvents(data);
    renderLiveMarkets(liveMarketsCache);
    statusEl.innerHTML = `<span class="pulse-dot"></span> Conectado en vivo • ${liveMarketsCache.length} eventos activos`;
  } catch (err) {
    console.error(err);
    statusEl.textContent = 'Error de conexión con Polymarket. Verifica tu internet o intenta de nuevo.';
  }
}

function parsePolymarketEvents(events) {
  const parsed = [];
  const seenEventIds = new Set();
  if (!Array.isArray(events)) return parsed;

  for (const ev of events) {
    if (!ev.markets || ev.markets.length === 0 || seenEventIds.has(ev.id)) continue;

    const activeSub = [];
    for (const m of ev.markets) {
      if (m.closed || !m.outcomePrices) continue;
      let prices;
      try { prices = typeof m.outcomePrices === 'string' ? JSON.parse(m.outcomePrices) : m.outcomePrices; } catch { continue; }
      const p0 = parseFloat(prices[0]);
      const p1 = parseFloat(prices[1]);
      if (isNaN(p0) || isNaN(p1)) continue;

      let outcomes = ['Yes', 'No'];
      try {
        if (m.outcomes) {
          const rawOut = typeof m.outcomes === 'string' ? JSON.parse(m.outcomes) : m.outcomes;
          if (Array.isArray(rawOut) && rawOut.length >= 2) outcomes = rawOut;
        }
      } catch {}
      activeSub.push({ m, p0, p1, outcomes });
    }

    if (activeSub.length === 0) continue;

    if (activeSub.length > 1) {
      const options = activeSub
        .filter(item => item.p0 >= 0.02 && item.p0 <= 0.98)
        .map(item => ({
          id: String(item.m.id),
          rawMarketId: String(item.m.id),
          outcomeIdx: 0,
          label: item.m.groupItemTitle || item.m.question || item.outcomes[0],
          price: item.p0
        }))
        .sort((a, b) => b.price - a.price)
        .slice(0, 5);

      if (options.length >= 2) {
        seenEventIds.add(ev.id);
        parsed.push({
          id: String(ev.id),
          isMulti: true,
          title: ev.title,
          volume: Number(ev.volume || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
          endDate: ev.endDate ? ev.endDate.split('T')[0] : 'Abierto',
          options
        });
      }
    } else {
      const item = activeSub[0];
      if (item.p0 < 0.02 || item.p0 > 0.98) continue;
      const isYesNo = item.outcomes[0].toLowerCase() === 'yes';

      seenEventIds.add(ev.id);
      parsed.push({
        id: String(item.m.id),
        isMulti: false,
        title: isYesNo ? (item.m.question || ev.title) : ev.title,
        volume: Number(item.m.volume || ev.volume || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
        endDate: item.m.endDate ? item.m.endDate.split('T')[0] : 'Abierto',
        options: [
          { id: `${item.m.id}_0`, rawMarketId: String(item.m.id), outcomeIdx: 0, label: isYesNo ? 'SÍ' : item.outcomes[0], price: item.p0 },
          { id: `${item.m.id}_1`, rawMarketId: String(item.m.id), outcomeIdx: 1, label: isYesNo ? 'NO' : item.outcomes[1], price: item.p1 }
        ]
      });
    }
  }
  return parsed;
}

function renderLiveMarkets(markets) {
  const grid = document.getElementById('live-grid');
  grid.innerHTML = '';

  if (markets.length === 0) {
    grid.innerHTML = '<p class="hint">No se encontraron mercados activos con ese filtro.</p>';
    return;
  }

  markets.forEach(m => {
    const card = document.createElement('div');
    card.className = 'market-card';

    let bodyHtml = '';
    if (!m.isMulti && m.options.length === 2) {
      const o0 = m.options[0];
      const o1 = m.options[1];
      bodyHtml = `
        <div class="card-actions">
          <button class="btn-yes" onclick="openTradeModal('POLYMARKET', '${m.id}', 0)">${o0.label} ${(o0.price * 100).toFixed(0)}% ($${o0.price.toFixed(2)})</button>
          <button class="btn-no" onclick="openTradeModal('POLYMARKET', '${m.id}', 1)">${o1.label} ${(o1.price * 100).toFixed(0)}% ($${o1.price.toFixed(2)})</button>
        </div>
      `;
    } else {
      const rows = m.options.map((opt, idx) => `
        <div class="outcome-row">
          <span class="outcome-name" title="${opt.label}">${opt.label}</span>
          <span class="outcome-pct">${(opt.price * 100).toFixed(1)}%</span>
          <button class="btn-buy-opt" onclick="openTradeModal('POLYMARKET', '${m.id}', ${idx})">$${opt.price.toFixed(2)}</button>
        </div>
      `).join('');
      bodyHtml = `<div class="outcomes-list">${rows}</div>`;
    }

    card.innerHTML = `
      <div class="card-meta">
        <span>VOL: ${m.volume}</span>
        <span>CIERRE: ${m.endDate}</span>
      </div>
      <div class="card-title">${m.title}</div>
      ${bodyHtml}
    `;
    grid.appendChild(card);
  });
  if (window.lucide) lucide.createIcons();
}

// ==========================================
// LIQUIDACIÓN AUTOMÁTICA DE POLYMARKET
// ==========================================
async function syncPolymarketPositions(showFeedback = false) {
  const polyPositions = state.positions.filter(p => p.source === 'POLYMARKET' && p.rawMarketId);
  const statusEl = document.getElementById('sync-status');

  if (polyPositions.length === 0) {
    if (showFeedback) statusEl.textContent = 'No hay posiciones abiertas de Polymarket para sincronizar.';
    return;
  }

  statusEl.textContent = `Verificando ${polyPositions.length} posición(es) en vivo en Polymarket...`;
  let settledCount = 0;

  for (let i = state.positions.length - 1; i >= 0; i--) {
    const pos = state.positions[i];
    if (pos.source !== 'POLYMARKET' || !pos.rawMarketId) continue;

    try {
      const url = `https://gamma-api.polymarket.com/markets/${pos.rawMarketId}`;
      const m = await fetchWithCorsFallback(url);
      if (!m || !m.outcomePrices) continue;

      const prices = typeof m.outcomePrices === 'string' ? JSON.parse(m.outcomePrices) : m.outcomePrices;
      const idx = pos.outcomeIdx ?? 0;
      const livePrice = parseFloat(prices[idx]);

      if (!isNaN(livePrice)) {
        pos.lastLivePrice = livePrice;
      }

      if (m.closed === true && !isNaN(livePrice)) {
        const won = livePrice >= 0.95;
        const payout = won ? pos.shares : 0;
        state.balance += payout;

        state.history.unshift({
          ...pos,
          outcome: won ? 'GANADA (AUTO)' : 'PERDIDA (AUTO)',
          won,
          payout,
          pnl: payout - pos.invested
        });

        state.positions.splice(i, 1);
        recordEquityPoint('Liquidación');
        settledCount++;
      }
    } catch (e) {
      console.warn('Error verificando mercado:', pos.rawMarketId, e);
    }
  }

  saveState();
  renderPortfolio();
  statusEl.textContent = settledCount > 0
    ? `Sincronizado • ${settledCount} mercado(s) liquidado(s) automáticamente.`
    : `Sincronizado en vivo • Precios actualizados (${new Date().toLocaleTimeString()}).`;
}

// ==========================================
// CONEXIÓN 2: GEMINI API (AUTODETECCIÓN DE MODELO)
// ==========================================
async function getAvailableGeminiModel(apiKey) {
  if (cachedWorkingModel) return cachedWorkingModel;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Error listando modelos (${res.status})`);
  }

  const data = await res.json();
  const validModels = (data.models || []).filter(m =>
    Array.isArray(m.supportedGenerationMethods) &&
    m.supportedGenerationMethods.includes('generateContent') &&
    !m.name.includes('embedding') &&
    !m.name.includes('imagen') &&
    !m.name.includes('veo')
  );

  const preferred =
    validModels.find(m => m.name.includes('flash-lite')) ||
    validModels.find(m => m.name.includes('flash')) ||
    validModels[0];

  if (!preferred) throw new Error('Tu API Key no tiene modelos compatibles activos.');
  cachedWorkingModel = preferred.name.replace('models/', '');
  console.log('Modelo Gemini detectado:', cachedWorkingModel);
  return cachedWorkingModel;
}

async function callGemini(promptText) {
  const apiKey = (state.geminiApiKey || '').trim();
  if (!apiKey) {
    alert('Primero configura tu API Key de Google AI Studio en el botón de llave arriba a la derecha.');
    document.getElementById('api-modal').classList.remove('hidden');
    return null;
  }

  const model = await getAvailableGeminiModel(apiKey);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.3 }
      })
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      cachedWorkingModel = null;
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('La respuesta no trajo un JSON válido.');
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error(`El servidor tardó demasiado usando (${model}). Revisa tu conexión o DNS.`);
    }
    throw err;
  }
}

function getParsedOptionsInput() {
  const raw = document.getElementById('new-options').value.trim();
  if (!raw) return ['SÍ', 'NO'];
  const list = raw.split(',').map(s => s.trim()).filter(Boolean);
  return list.length >= 2 ? list : ['SÍ', 'NO'];
}

function setupPersonalMarketCreator() {
  document.getElementById('btn-estimate-gemini').addEventListener('click', async () => {
    const q = document.getElementById('new-q').value.trim();
    const ctx = document.getElementById('new-context').value.trim();
    const optionLabels = getParsedOptionsInput();
    if (!q) return alert('Escribe primero la pregunta del mercado.');

    const btn = document.getElementById('btn-estimate-gemini');
    btn.textContent = 'Analizando...';
    btn.disabled = true;

    try {
      const prompt = `Eres un calibrador probabilístico experto estilo Superforecasting / Thinking in Bets.
Pregunta: "${q}"
Opciones posibles: ${JSON.stringify(optionLabels)}
Contexto: "${ctx || 'Sin contexto adicional'}"
Asigna una probabilidad a cada opción de modo que la suma total sea exactamente 1.00.
Devuelve ÚNICAMENTE un JSON válido sin texto extra:
{
  "probabilities": [${optionLabels.map(() => (1 / optionLabels.length).toFixed(2)).join(', ')}],
  "rationale": "Explicación concisa en español (máximo 2 frases) justificando el reparto."
}`;
      const result = await callGemini(prompt);
      if (!result) return;

      if (Array.isArray(result.probabilities) && result.probabilities.length === optionLabels.length) {
        const sum = result.probabilities.reduce((a, b) => a + b, 0) || 1;
        const normalized = result.probabilities.map(p => Math.max(0.02, p / sum));
        const normSum = normalized.reduce((a, b) => a + b, 0);
        const finalProbs = normalized.map(p => p / normSum);

        pendingEstimation = {
          options: optionLabels.map((label, i) => ({ label, prob: finalProbs[i] })),
          rationale: result.rationale || 'Estimación calculada.'
        };

        const preview = document.getElementById('gemini-preview');
        preview.classList.remove('hidden');
        document.getElementById('ai-prob-list').innerHTML = pendingEstimation.options
          .map(o => `${o.label}: <strong>${(o.prob * 100).toFixed(1)}%</strong>`)
          .join(' • ');
        document.getElementById('ai-rationale').textContent = pendingEstimation.rationale;
      } else {
        alert('Gemini respondió con un formato inesperado. Intenta de nuevo.');
      }
    } catch (e) {
      alert(`Error Gemini: ${e.message}`);
      console.error(e);
    } finally {
      btn.innerHTML = '<i data-lucide="sparkles"></i> Estimar IA';
      btn.disabled = false;
      if (window.lucide) lucide.createIcons();
    }
  });

  document.getElementById('btn-create-market').addEventListener('click', () => {
    const q = document.getElementById('new-q').value.trim();
    const ctx = document.getElementById('new-context').value.trim();
    const deadline = document.getElementById('new-deadline').value || 'Sin fecha';
    const optionLabels = getParsedOptionsInput();
    if (!q) return alert('Escribe la pregunta del evento.');

    let options, rationale;
    if (pendingEstimation && pendingEstimation.options.length === optionLabels.length) {
      options = pendingEstimation.options.map((o, idx) => ({ id: `opt_${idx}`, label: o.label, weight: o.prob * 100 }));
      rationale = pendingEstimation.rationale;
    } else {
      const equalWeight = 100 / optionLabels.length;
      options = optionLabels.map((label, idx) => ({ id: `opt_${idx}`, label, weight: equalWeight }));
      rationale = 'Cuotas iniciales equiprobables.';
    }

    const totalW = options.reduce((a, b) => a + b.weight, 0);
    const initialLeadProb = Number(((options[0].weight / totalW) * 100).toFixed(1));

    const newMarket = {
      id: 'pm_' + Date.now(),
      title: q,
      context: ctx,
      deadline,
      options,
      rationale,
      priceHistory: [{ label: 'Inicio', value: initialLeadProb }],
      createdAt: new Date().toISOString().split('T')[0]
    };

    state.personalMarkets.unshift(newMarket);
    saveState();
    renderPersonalMarkets();

    document.getElementById('new-q').value = '';
    document.getElementById('new-options').value = '';
    document.getElementById('new-context').value = '';
    document.getElementById('gemini-preview').classList.add('hidden');
    pendingEstimation = null;
  });
}

function getPersonalOptionPrices(market) {
  if (!market.options && typeof market.yesPool === 'number') {
    const total = market.yesPool + market.noPool;
    market.options = [
      { id: 'opt_0', label: 'SÍ', weight: (market.noPool / total) * 100 },
      { id: 'opt_1', label: 'NO', weight: (market.yesPool / total) * 100 }
    ];
  }
  const totalWeight = market.options.reduce((acc, o) => acc + o.weight, 0) || 1;
  return market.options.map(o => ({ id: o.id, label: o.label, price: o.weight / totalWeight }));
}

function renderPersonalMarkets() {
  const grid = document.getElementById('personal-grid');
  grid.innerHTML = '';

  if (state.personalMarkets.length === 0) {
    grid.innerHTML = '<p class="hint">Aún no has creado mercados personales. Usa el panel izquierdo para crear el primero.</p>';
    return;
  }

  state.personalMarkets.forEach(m => {
    const pricedOptions = getPersonalOptionPrices(m);
    const isBinary = pricedOptions.length === 2 && pricedOptions[0].label === 'SÍ';

    let optionsHtml = '';
    if (isBinary) {
      const o0 = pricedOptions[0], o1 = pricedOptions[1];
      optionsHtml = `
        <div class="card-actions">
          <button class="btn-yes" onclick="openTradeModal('PERSONAL', '${m.id}', 0)">SÍ ${(o0.price * 100).toFixed(0)}% ($${o0.price.toFixed(2)})</button>
          <button class="btn-no" onclick="openTradeModal('PERSONAL', '${m.id}', 1)">NO ${(o1.price * 100).toFixed(0)}% ($${o1.price.toFixed(2)})</button>
        </div>
      `;
    } else {
      const rows = pricedOptions.map((opt, idx) => `
        <div class="outcome-row">
          <span class="outcome-name">${opt.label}</span>
          <span class="outcome-pct">${(opt.price * 100).toFixed(1)}%</span>
          <button class="btn-buy-opt" onclick="openTradeModal('PERSONAL', '${m.id}', ${idx})">$${opt.price.toFixed(2)}</button>
        </div>
      `).join('');
      optionsHtml = `<div class="outcomes-list">${rows}</div>`;
    }

    const resolveButtons = pricedOptions.map((opt, idx) => `
      <button class="btn-secondary pill" style="font-size:0.74rem; padding: 0.4rem 0.75rem;" onclick="resolvePersonalMarket('${m.id}', ${idx})">Ganó: ${opt.label}</button>
    `).join('');

    const card = document.createElement('div');
    card.className = 'market-card';
    card.innerHTML = `
      <div class="card-meta">
        <span>PERSONAL • ${pricedOptions.length} OPCIONES</span>
        <span>LÍMITE: ${m.deadline}</span>
      </div>
      <div class="card-title">${m.title}</div>
      <p class="hint">${m.rationale}</p>
      <div class="mini-chart-wrap"><canvas id="chart-${m.id}"></canvas></div>
      ${optionsHtml}
      <div class="personal-tools">
        <button class="btn-secondary pill" style="font-size:0.74rem; padding: 0.4rem 0.8rem;" onclick="openBayesianUpdate('${m.id}')">
          <i data-lucide="sparkles"></i> Actualizar IA
        </button>
        ${resolveButtons}
      </div>
    `;
    grid.appendChild(card);

    renderPersonalSparkline(m, pricedOptions[0]);
  });
  if (window.lucide) lucide.createIcons();
}

function renderPersonalSparkline(market, leadOption) {
  const canvasId = `chart-${market.id}`;
  const ctx = document.getElementById(canvasId);
  if (!ctx || typeof Chart === 'undefined') return;
  if (chartInstances[canvasId]) chartInstances[canvasId].destroy();

  const history = market.priceHistory && market.priceHistory.length > 0
    ? market.priceHistory
    : [{ label: 'Inicio', value: Number((leadOption.price * 100).toFixed(1)) }];

  const labels = history.length === 1 ? [history[0].label, 'Ahora'] : history.map(h => h.label);
  const data = history.length === 1 ? [history[0].value, history[0].value] : history.map(h => h.value);

  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: `% ${leadOption.label}`,
        data,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.14)',
        borderWidth: 2,
        fill: true,
        tension: 0.35,
        pointRadius: 2.5,
        pointBackgroundColor: '#60a5fa'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b', font: { size: 10 }, stepSize: 50 } }
      }
    }
  });
}

// ==========================================
// OPERACIONES Y ACTUALIZACIÓN BAYESIANA
// ==========================================
function openTradeModal(source, marketId, optionIndex) {
  let market, options;
  if (source === 'POLYMARKET') {
    market = liveMarketsCache.find(m => m.id === marketId);
    if (!market) return;
    options = market.options;
  } else {
    market = state.personalMarkets.find(m => m.id === marketId);
    if (!market) return;
    options = getPersonalOptionPrices(market);
  }

  activeTrade = { source, marketId, title: market.title, options, selectedIndex: optionIndex };
  document.getElementById('modal-source').textContent = source;
  document.getElementById('modal-title').textContent = market.title;

  const container = document.getElementById('modal-outcomes-container');
  container.innerHTML = options.map((opt, idx) => `
    <button class="outcome-btn ${idx === optionIndex ? 'active' : ''}" onclick="selectTradeOption(${idx})">
      <span>${opt.label}</span>
      <strong>${(opt.price * 100).toFixed(1)}% ($${opt.price.toFixed(2)})</strong>
    </button>
  `).join('');

  updateTradeSummary();
  document.getElementById('trade-modal').classList.remove('hidden');
}

function selectTradeOption(idx) {
  activeTrade.selectedIndex = idx;
  document.querySelectorAll('#modal-outcomes-container .outcome-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });
  updateTradeSummary();
}

function updateTradeSummary() {
  const amount = parseFloat(document.getElementById('trade-amount').value) || 0;
  const opt = activeTrade.options[activeTrade.selectedIndex];
  const shares = amount / opt.price;
  const roi = ((shares - amount) / amount) * 100;

  document.getElementById('calc-shares').textContent = shares.toFixed(2);
  document.getElementById('calc-payout').textContent = `$${shares.toFixed(2)}`;
  document.getElementById('calc-roi').textContent = isFinite(roi) ? `+${roi.toFixed(1)}%` : '+0%';
}

function executeTrade() {
  const amount = parseFloat(document.getElementById('trade-amount').value);
  if (!amount || amount <= 0) return alert('Ingresa un monto válido.');
  if (amount > state.balance) return alert('Saldo insuficiente.');

  const opt = activeTrade.options[activeTrade.selectedIndex];
  const shares = amount / opt.price;
  state.balance -= amount;

  if (activeTrade.source === 'PERSONAL') {
    const pm = state.personalMarkets.find(m => m.id === activeTrade.marketId);
    if (pm && pm.options[activeTrade.selectedIndex]) {
      pm.options[activeTrade.selectedIndex].weight += amount * 0.4;
      const updated = getPersonalOptionPrices(pm);
      if (!pm.priceHistory) pm.priceHistory = [];
      pm.priceHistory.push({ label: 'Trade', value: Number((updated[0].price * 100).toFixed(1)) });
    }
  }

  state.positions.push({
    posId: 'pos_' + Date.now(),
    source: activeTrade.source,
    marketId: activeTrade.marketId,
    rawMarketId: opt.rawMarketId || null,
    outcomeIdx: opt.outcomeIdx ?? 0,
    optionId: opt.id,
    optionIndex: activeTrade.selectedIndex,
    title: activeTrade.title,
    sideLabel: opt.label,
    entryPrice: opt.price,
    lastLivePrice: opt.price,
    invested: amount,
    shares: shares,
    date: new Date().toISOString().split('T')[0]
  });

  saveState();
  renderPersonalMarkets();
  renderPortfolio();
  document.getElementById('trade-modal').classList.add('hidden');
}

function openBayesianUpdate(marketId) {
  const pm = state.personalMarkets.find(m => m.id === marketId);
  if (!pm) return;
  activeUpdateMarketId = marketId;
  document.getElementById('update-title').textContent = pm.title;
  document.getElementById('update-info').value = '';
  document.getElementById('update-result').classList.add('hidden');
  document.getElementById('update-modal').classList.remove('hidden');
}

async function runBayesianUpdate() {
  const pm = state.personalMarkets.find(m => m.id === activeUpdateMarketId);
  const newInfo = document.getElementById('update-info').value.trim();
  if (!pm || !newInfo) return alert('Escribe la nueva información primero.');

  const currentOpts = getPersonalOptionPrices(pm);
  const btn = document.getElementById('btn-run-update');
  btn.textContent = 'Recalculando...';
  btn.disabled = true;

  try {
    const prompt = `Actualización Bayesiana de probabilidad.
Evento: "${pm.title}"
Cuotas actuales: ${JSON.stringify(currentOpts.map(o => ({ opcion: o.label, prob: Number(o.price.toFixed(2)) })))}
Nueva información: "${newInfo}"
Recalcula las probabilidades para las ${pm.options.length} opciones de modo que sumen exactamente 1.00.
Devuelve SOLO un JSON válido sin texto extra:
{ "probabilities": [${pm.options.map(() => (1 / pm.options.length).toFixed(2)).join(', ')}], "analysis": "Breve análisis en español." }`;

    const res = await callGemini(prompt);
    if (!res) return;

    if (Array.isArray(res.probabilities) && res.probabilities.length === pm.options.length) {
      const sum = res.probabilities.reduce((a, b) => a + b, 0) || 1;
      const normalized = res.probabilities.map(p => Math.max(0.02, p / sum));
      const normSum = normalized.reduce((a, b) => a + b, 0);

      pm.options.forEach((opt, i) => { opt.weight = (normalized[i] / normSum) * 100; });
      pm.rationale = res.analysis || pm.rationale;

      const updated = getPersonalOptionPrices(pm);
      if (!pm.priceHistory) pm.priceHistory = [];
      pm.priceHistory.push({ label: 'Bayes IA', value: Number((updated[0].price * 100).toFixed(1)) });

      saveState();
      renderPersonalMarkets();

      const summary = updated.map(o => `${o.label}: ${(o.price * 100).toFixed(1)}%`).join(' • ');
      const resBox = document.getElementById('update-result');
      resBox.classList.remove('hidden');
      resBox.innerHTML = `<strong>Nuevas cuotas: ${summary}</strong><br>${pm.rationale}`;
    } else {
      alert('Gemini respondió con un formato inesperado. Intenta de nuevo.');
      console.warn('Respuesta recibida:', res);
    }
  } catch (e) {
    alert(`Error Gemini: ${e.message}`);
    console.error(e);
  } finally {
    btn.innerHTML = '<i data-lucide="sparkles"></i> Recalcular Cuotas con Gemini';
    btn.disabled = false;
    if (window.lucide) lucide.createIcons();
  }
}

function resolvePersonalMarket(marketId, winningIndex) {
  const idx = state.personalMarkets.findIndex(m => m.id === marketId);
  if (idx === -1) return;
  const market = state.personalMarkets[idx];
  const winnerLabel = market.options[winningIndex]?.label || 'Ganador';
  if (!confirm(`¿Confirmas que la opción ganadora fue "${winnerLabel}"?`)) return;

  const remaining = [];
  state.positions.forEach(pos => {
    if (pos.marketId === marketId) {
      const won = pos.optionIndex === winningIndex || pos.sideLabel === winnerLabel;
      const payout = won ? pos.shares : 0;
      state.balance += payout;
      state.history.unshift({ ...pos, outcome: winnerLabel, won, payout, pnl: payout - pos.invested });
    } else {
      remaining.push(pos);
    }
  });

  state.positions = remaining;
  state.personalMarkets.splice(idx, 1);
  recordEquityPoint('Resuelto');
  saveState();
  renderPersonalMarkets();
  renderPortfolio();
}

// ==========================================
// PORTAFOLIO, KPIs Y GRÁFICAS (CHART.JS)
// ==========================================
function renderPortfolio() {
  const list = document.getElementById('positions-list');
  const histList = document.getElementById('history-list');
  list.innerHTML = '';
  histList.innerHTML = '';

  let totalCurrentPosValue = 0;

  if (state.positions.length === 0) {
    list.innerHTML = '<p class="hint">No tienes posiciones abiertas actualmente.</p>';
  }

  state.positions.forEach(pos => {
    let currentPrice = pos.lastLivePrice || pos.entryPrice;

    if (pos.source === 'POLYMARKET') {
      const m = liveMarketsCache.find(x => x.id === pos.marketId);
      if (m) {
        const opt = m.options.find(o => o.id === pos.optionId) || m.options[pos.optionIndex];
        if (opt) currentPrice = opt.price;
      }
    } else {
      const pm = state.personalMarkets.find(x => x.id === pos.marketId);
      if (pm) {
        const prices = getPersonalOptionPrices(pm);
        if (prices[pos.optionIndex]) currentPrice = prices[pos.optionIndex].price;
      }
    }

    const currentValue = pos.shares * currentPrice;
    totalCurrentPosValue += currentValue;
    const pnl = currentValue - pos.invested;
    const pnlClass = pnl >= 0 ? 'green' : 'red';

    const row = document.createElement('div');
    row.className = 'pos-row';
    row.innerHTML = `
      <div class="pos-info">
        <h4>${pos.title}</h4>
        <div class="pos-meta">
          [${pos.source}] OPCIÓN: <strong>${pos.sideLabel}</strong> • 
          ${pos.shares.toFixed(2)} acc @ $${pos.entryPrice.toFixed(2)} (Actual: $${currentPrice.toFixed(2)})
        </div>
      </div>
      <div class="pos-metrics">
        <div>
          <div class="stat-label">VALOR ACTUAL</div>
          <div>$${currentValue.toFixed(2)} <span class="${pnlClass}">(${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)})</span></div>
        </div>
        <button class="btn-secondary pill" onclick="cashOutPosition('${pos.posId}', ${currentValue})">Vender</button>
      </div>
    `;
    list.appendChild(row);
  });

  if (state.history.length === 0) {
    histList.innerHTML = '<p class="hint">Aún no hay mercados resueltos en tu historial.</p>';
  } else {
    state.history.forEach(h => {
      const pnlClass = h.pnl >= 0 ? 'green' : 'red';
      const row = document.createElement('div');
      row.className = 'pos-row';
      row.innerHTML = `
        <div class="pos-info">
          <h4>${h.title}</h4>
          <div class="pos-meta">Apostaste: ${h.sideLabel} (@ ${(h.entryPrice * 100).toFixed(0)}%) • Resultado: ${h.outcome}</div>
        </div>
        <div class="pos-metrics">
          <span class="${pnlClass}">${h.pnl >= 0 ? '+' : ''}$${h.pnl.toFixed(2)}</span>
        </div>
      `;
      histList.appendChild(row);
    });
  }

  updatePortfolioAnalytics(totalCurrentPosValue);
  if (window.lucide) lucide.createIcons();
}

function updatePortfolioAnalytics(openValue) {
  const totalEquity = state.balance + openValue;
  const roiPct = ((totalEquity - 1000) / 1000) * 100;

  document.getElementById('kpi-equity').textContent = `$${totalEquity.toFixed(2)}`;
  const roiEl = document.getElementById('kpi-roi');
  roiEl.textContent = `${roiPct >= 0 ? '+' : ''}${roiPct.toFixed(1)}% ROI total`;
  roiEl.className = `kpi-sub ${roiPct >= 0 ? 'green' : 'red'}`;

  const resolved = state.history.filter(h => typeof h.won === 'boolean');
  document.getElementById('kpi-resolved-count').textContent = `${resolved.length} resuelto(s)`;

  if (resolved.length > 0) {
    const wins = resolved.filter(r => r.won).length;
    document.getElementById('kpi-winrate').textContent = `${((wins / resolved.length) * 100).toFixed(0)}%`;

    const brierSum = resolved.reduce((acc, r) => {
      const actual = r.won ? 1 : 0;
      return acc + Math.pow(r.entryPrice - actual, 2);
    }, 0);
    document.getElementById('kpi-brier').textContent = (brierSum / resolved.length).toFixed(3);
  } else {
    document.getElementById('kpi-winrate').textContent = '--%';
    document.getElementById('kpi-brier').textContent = '--';
  }

  renderEquityChart(totalEquity);
  renderCalibrationChart(resolved);
}

function renderEquityChart(currentEquity) {
  const ctx = document.getElementById('equity-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  if (chartInstances.equity) chartInstances.equity.destroy();

  const hist = [...state.equityHistory, { label: 'Actual', value: Number(currentEquity.toFixed(2)) }];

  chartInstances.equity = new Chart(ctx, {
    type: 'line',
    data: {
      labels: hist.map(h => h.label),
      datasets: [{
        label: 'Patrimonio ($)',
        data: hist.map(h => h.value),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.14)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointRadius: 3,
        pointBackgroundColor: '#34d399'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 11 } } },
        y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#94a3b8', callback: v => `$${v}` } }
      }
    }
  });
}

function renderCalibrationChart(resolved) {
  const ctx = document.getElementById('calibration-chart');
  if (!ctx || typeof Chart === 'undefined') return;
  if (chartInstances.calibration) chartInstances.calibration.destroy();

  const buckets = [0, 0, 0, 0, 0];
  const wins = [0, 0, 0, 0, 0];

  resolved.forEach(r => {
    const idx = Math.min(4, Math.floor(r.entryPrice * 5));
    buckets[idx]++;
    if (r.won) wins[idx]++;
  });

  const actualFreq = buckets.map((count, i) => count > 0 ? Number(((wins[i] / count) * 100).toFixed(1)) : null);

  chartInstances.calibration = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['10%', '30%', '50%', '70%', '90%'],
      datasets: [
        {
          label: 'Calibración Perfecta',
          data: [10, 30, 50, 70, 90],
          borderColor: 'rgba(148, 163, 184, 0.4)',
          borderDash: [5, 5],
          borderWidth: 1.5,
          pointRadius: 0
        },
        {
          label: 'Tu Acierto Real (%)',
          data: actualFreq,
          borderColor: '#3b82f6',
          backgroundColor: '#60a5fa',
          borderWidth: 2.5,
          spanGaps: true,
          pointRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#64748b' } },
        y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#94a3b8', callback: v => `${v}%` } }
      }
    }
  });
}

function cashOutPosition(posId, value) {
  const idx = state.positions.findIndex(p => p.posId === posId);
  if (idx === -1) return;
  const pos = state.positions[idx];

  state.balance += value;
  state.history.unshift({ ...pos, outcome: 'VENDIDA', payout: value, pnl: value - pos.invested });
  state.positions.splice(idx, 1);
  recordEquityPoint('Venta');
  saveState();
  renderPortfolio();
}

// ==========================================
// CONFIGURACIÓN DE MODALES
// ==========================================
function setupModals() {
  document.getElementById('trade-amount').addEventListener('input', updateTradeSummary);
  document.getElementById('btn-confirm-trade').addEventListener('click', executeTrade);
  document.getElementById('close-trade').addEventListener('click', () => document.getElementById('trade-modal').classList.add('hidden'));

  document.getElementById('btn-run-update').addEventListener('click', runBayesianUpdate);
  document.getElementById('close-update').addEventListener('click', () => document.getElementById('update-modal').classList.add('hidden'));

  document.getElementById('btn-settings').addEventListener('click', () => {
    document.getElementById('gemini-key-input').value = state.geminiApiKey;
    document.getElementById('api-modal').classList.remove('hidden');
  });
  document.getElementById('close-api').addEventListener('click', () => document.getElementById('api-modal').classList.add('hidden'));
  document.getElementById('btn-save-api').addEventListener('click', () => {
    state.geminiApiKey = document.getElementById('gemini-key-input').value.trim();
    cachedWorkingModel = null;
    saveState();
    document.getElementById('api-modal').classList.add('hidden');
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    if (confirm('¿Reiniciar tu saldo a $1,000 y borrar posiciones e historial?')) {
      state.balance = 1000;
      state.positions = [];
      state.history = [];
      state.equityHistory = [{ label: 'Inicio', value: 1000 }];
      saveState();
      renderPortfolio();
    }
  });
}