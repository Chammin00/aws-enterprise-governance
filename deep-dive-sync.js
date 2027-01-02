/* AWS Study Suite — Deep Dive Coaching Queue & Live PC Sync (window.DeepDive)
   Works 100% offline in Android APKs / ZIPs via localStorage AND syncs live to
   g:\My Drive\Antigravity\Projects\aws\deep-dive-queue.json whenever served over HTTP(S) LAN/localhost. */
(function () {
  'use strict';
  if (window.DeepDive) return;

  const STORAGE_KEY = 'aws_deep_dive_queue_v1';
  const API_URL = '/api/deep-dive';
  const listeners = new Set();

  let state = loadLocal();
  let syncStatus = 'offline'; // 'synced' | 'syncing' | 'offline'
  let drawerEl = null;
  let drawerFilter = 'all';

  function canUseApi() {
    try {
      const proto = window.location.protocol;
      const host = window.location.hostname;
      if (proto !== 'http:' && proto !== 'https:') return false;
      if (host === 'appassets.androidplatform.net' || host === 'localhost' && window.Capacitor) return false;
      return true;
    } catch (_) {
      return false;
    }
  }

  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object' && raw.items && typeof raw.items === 'object') return raw;
    } catch (_) {}
    return { version: 1, updatedAt: new Date().toISOString(), lastReviewedAt: null, items: {} };
  }

  function saveLocal() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function notify() {
    updateFloatingBadges();
    renderDrawerIfOpen();
    listeners.forEach(fn => { try { fn(state); } catch (_) {} });
  }

  async function pullFromServer() {
    if (!canUseApi()) { syncStatus = 'offline'; notify(); return; }
    try {
      const res = await fetch(API_URL, { cache: 'no-store' });
      if (!res.ok) { syncStatus = 'offline'; notify(); return; }
      const remote = await res.json();
      if (remote && remote.items && typeof remote.items === 'object') {
        // Merge remote + local keeping newest per item; if remote has deletions when remote.updatedAt is newer, respect remote
        const localCount = Object.keys(state.items || {}).length;
        const remoteCount = Object.keys(remote.items || {}).length;
        const remoteNewer = !state.updatedAt || (remote.updatedAt && remote.updatedAt >= state.updatedAt);
        if (remoteNewer) {
          state = remote;
          saveLocal();
        } else if (localCount > 0 && remoteCount === 0) {
          await pushToServer({ action: 'replace', items: state.items });
        } else {
          state.items = { ...remote.items, ...state.items };
          state.lastReviewedAt = remote.lastReviewedAt || state.lastReviewedAt;
          saveLocal();
          await pushToServer({ action: 'replace', items: state.items });
        }
        syncStatus = 'synced';
        notify();
      }
    } catch (_) {
      syncStatus = 'offline';
      notify();
    }
  }

  async function pushToServer(payload) {
    if (!canUseApi()) { syncStatus = 'offline'; notify(); return; }
    syncStatus = 'syncing';
    notify();
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const remote = await res.json();
        if (remote && remote.items) {
          state = remote;
          saveLocal();
        }
        syncStatus = 'synced';
      } else {
        syncStatus = 'offline';
      }
    } catch (_) {
      syncStatus = 'offline';
    }
    notify();
  }

  function injectStyles() {
    if (document.getElementById('dd-sync-styles')) return;
    const st = document.createElement('style');
    st.id = 'dd-sync-styles';
    st.textContent = `
      .dd-check-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 8px;
        border-radius: 999px;
        border: 1px solid #384352;
        background: rgba(22, 27, 34, 0.92);
        color: #9ba7b4;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        flex-shrink: 0;
        transition: all 0.14s ease;
        line-height: 1.2;
      }
      .dd-check-pill:hover { border-color: #d29922; color: #f0f6fc; }
      .dd-check-pill input[type="checkbox"] {
        accent-color: #ff9900;
        width: 13px;
        height: 13px;
        margin: 0;
        cursor: pointer;
      }
      .dd-check-pill.checked {
        border-color: #ff9900;
        background: rgba(255, 153, 0, 0.16);
        color: #ffb84d;
      }
      .dd-check-pill.compact {
        padding: 2px 7px;
        font-size: 10.5px;
      }
      .dd-btn-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-color: rgba(255, 153, 0, 0.5) !important;
        color: #ffb84d !important;
      }
      .dd-btn-badge.has-items {
        background: rgba(255, 153, 0, 0.14) !important;
      }
      .dd-drawer-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(1, 4, 9, 0.72);
        z-index: 9998;
        display: none;
        justify-content: flex-end;
      }
      .dd-drawer-backdrop.open { display: flex; }
      .dd-drawer {
        width: min(560px, 96vw);
        height: 100vh;
        background: #0d1117;
        border-left: 1px solid #30363d;
        display: flex;
        flex-direction: column;
        color: #f0f6fc;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        box-shadow: -12px 0 36px rgba(0,0,0,0.55);
      }
      .dd-drawer-head {
        padding: 16px 18px;
        border-bottom: 1px solid #30363d;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        background: #161b22;
      }
      .dd-drawer-head h2 { font-size: 16px; margin: 0 0 3px; color: #f0f6fc; }
      .dd-drawer-head p { font-size: 12px; margin: 0; color: #8b949e; }
      .dd-sync-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 600;
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid #30363d;
        background: #1c222b;
        color: #8b949e;
      }
      .dd-sync-pill.synced { border-color: #2ea043; color: #3fb950; background: rgba(46,160,67,0.14); }
      .dd-sync-pill.offline { border-color: #d29922; color: #d29922; background: rgba(210,153,34,0.12); }
      .dd-drawer-bar {
        padding: 10px 18px;
        border-bottom: 1px solid #30363d;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        background: #11161d;
      }
      .dd-tab-row { display: flex; gap: 6px; flex-wrap: wrap; }
      .dd-mini-btn {
        background: #1c222b;
        color: #f0f6fc;
        border: 1px solid #30363d;
        border-radius: 6px;
        padding: 5px 10px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .dd-mini-btn:hover { border-color: #ff9900; }
      .dd-mini-btn.active { background: #ff9900; color: #0d1117; border-color: #ff9900; }
      .dd-mini-btn.danger:hover { border-color: #f85149; color: #f85149; }
      .dd-drawer-body {
        flex: 1;
        overflow-y: auto;
        padding: 14px 18px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .dd-item-card {
        background: #161b22;
        border: 1px solid #30363d;
        border-left: 3px solid #ff9900;
        border-radius: 8px;
        padding: 12px 13px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .dd-item-card.kind-question { border-left-color: #58a6ff; }
      .dd-item-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .dd-tag {
        font-size: 10.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        background: #1c222b;
        border: 1px solid #30363d;
        color: #8b949e;
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      }
      .dd-tag.match { color: #ffb84d; border-color: rgba(255,153,0,0.45); }
      .dd-tag.question { color: #58a6ff; border-color: rgba(88,166,255,0.45); }
      .dd-item-title { font-size: 13.5px; font-weight: 700; color: #f0f6fc; line-height: 1.4; }
      .dd-item-desc { font-size: 12.5px; color: #c9d1d9; line-height: 1.45; }
      .dd-item-tip { font-size: 12px; color: #8b949e; line-height: 1.4; }
      .dd-empty {
        text-align: center;
        padding: 36px 18px;
        color: #8b949e;
        font-size: 13px;
        border: 1px dashed #30363d;
        border-radius: 10px;
      }
      .dd-drawer-foot {
        padding: 12px 18px;
        border-top: 1px solid #30363d;
        background: #161b22;
        font-size: 12px;
        color: #8b949e;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
    `;
    document.head.appendChild(st);
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function list(kind, exam) {
    return Object.values(state.items || {})
      .filter(it => (!kind || it.kind === kind) && (!exam || it.exam === exam))
      .sort((a, b) => String(b.addedAt || '').localeCompare(String(a.addedAt || '')));
  }

  function count(kind, exam) {
    return list(kind, exam).length;
  }

  function isChecked(id) {
    return Boolean(state.items && state.items[id]);
  }

  function toggle(item, forceVal) {
    if (!item || !item.id) return false;
    const currently = isChecked(item.id);
    const next = typeof forceVal === 'boolean' ? forceVal : !currently;
    if (next) {
      const now = new Date().toISOString();
      state.items[item.id] = {
        ...item,
        addedAt: (state.items[item.id] && state.items[item.id].addedAt) || now,
        updatedAt: now
      };
      saveLocal();
      if (window.SonicSFX) window.SonicSFX.play('checkpoint');
      pushToServer({ action: 'upsert', item: state.items[item.id] });
    } else {
      delete state.items[item.id];
      saveLocal();
      if (window.SonicSFX) window.SonicSFX.play('jump');
      pushToServer({ action: 'remove', id: item.id });
    }
    notify();
    return next;
  }

  function remove(id) {
    if (!id || !state.items[id]) return;
    delete state.items[id];
    saveLocal();
    pushToServer({ action: 'remove', id });
    notify();
  }

  function clearAll() {
    state.items = {};
    saveLocal();
    pushToServer({ action: 'clear' });
    notify();
  }

  function createCheckbox(item, opts) {
    injectStyles();
    const o = opts || {};
    const label = document.createElement('label');
    const checked = isChecked(item.id);
    label.className = 'dd-check-pill' + (o.compact ? ' compact' : '') + (checked ? ' checked' : '');
    label.title = 'Add to Deep Dive Coaching Queue for targeted memorization review';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = checked;

    const span = document.createElement('span');
    span.textContent = o.label || 'Deep Dive';

    label.appendChild(input);
    label.appendChild(span);

    const stop = (e) => { e.stopPropagation(); };
    label.addEventListener('click', stop);
    label.addEventListener('mousedown', stop);
    label.addEventListener('pointerdown', stop);
    input.addEventListener('click', stop);
    input.addEventListener('change', (e) => {
      e.stopPropagation();
      const nowChecked = toggle(item, input.checked);
      label.classList.toggle('checked', nowChecked);
      if (typeof o.onChange === 'function') o.onChange(nowChecked, item);
    });
    return label;
  }

  function exportSummaryText() {
    const all = list();
    if (!all.length) return 'Deep Dive Queue is empty.';
    const lines = [`AWS Deep Dive Coaching Queue (${all.length} items):`];
    const qs = all.filter(x => x.kind === 'question');
    const ms = all.filter(x => x.kind === 'matching');
    if (qs.length) {
      lines.push('\n--- QUESTIONS ---');
      qs.forEach((q, i) => {
        lines.push(`${i + 1}. [${q.exam || 'AWS'} ${q.domain || ''} ${q.task || ''} Q${q.qid || ''}] ${q.prompt}`);
        if (q.answers) lines.push(`   Correct: ${Array.isArray(q.answers) ? q.answers.join(', ') : q.answers}`);
      });
    }
    if (ms.length) {
      lines.push('\n--- MATCHING ITEMS ---');
      ms.forEach((m, i) => {
        lines.push(`${i + 1}. [${m.exam || 'AWS'} / ${m.deckName || m.deckId || ''}] ${m.term} => ${m.def}`);
      });
    }
    return lines.join('\n');
  }

  function ensureDrawer() {
    injectStyles();
    if (drawerEl) return drawerEl;
    const bg = document.createElement('div');
    bg.className = 'dd-drawer-backdrop';
    bg.id = 'ddDrawerBackdrop';
    bg.innerHTML = `
      <div class="dd-drawer" role="dialog" aria-label="Deep Dive Coaching Queue">
        <div class="dd-drawer-head">
          <div>
            <h2>Deep Dive Coaching Queue</h2>
            <p>Check slow questions or matching items — reviewed on your next prompt &amp; continuous check.</p>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="dd-sync-pill" id="ddSyncBadge">Checking...</span>
            <button class="dd-mini-btn" id="ddCloseBtn" type="button">Close</button>
          </div>
        </div>
        <div class="dd-drawer-bar">
          <div class="dd-tab-row" id="ddFilterRow">
            <button class="dd-mini-btn active" data-ddf="all" type="button">All (0)</button>
            <button class="dd-mini-btn" data-ddf="question" type="button">Questions (0)</button>
            <button class="dd-mini-btn" data-ddf="matching" type="button">Matching (0)</button>
          </div>
          <div class="dd-tab-row">
            <button class="dd-mini-btn" id="ddCopyBtn" type="button">Copy List</button>
            <button class="dd-mini-btn danger" id="ddClearBtn" type="button">Clear All</button>
          </div>
        </div>
        <div class="dd-drawer-body" id="ddDrawerBody"></div>
        <div class="dd-drawer-foot">
          <span id="ddFooterHint">Live saved to <code>deep-dive-queue.json</code> on PC.</span>
          <span id="ddUpdatedMeta"></span>
        </div>
      </div>
    `;
    bg.addEventListener('click', (e) => { if (e.target === bg) closeDrawer(); });
    document.body.appendChild(bg);
    drawerEl = bg;

    bg.querySelector('#ddCloseBtn').onclick = closeDrawer;
    bg.querySelectorAll('[data-ddf]').forEach(btn => {
      btn.onclick = () => { drawerFilter = btn.dataset.ddf; renderDrawer(); };
    });
    bg.querySelector('#ddCopyBtn').onclick = async () => {
      const txt = exportSummaryText();
      try {
        if (window.RhelStudyBridge && typeof window.RhelStudyBridge.copyText === 'function') {
          window.RhelStudyBridge.copyText(txt);
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(txt);
        }
        const b = bg.querySelector('#ddCopyBtn');
        b.textContent = 'Copied!';
        setTimeout(() => { b.textContent = 'Copy List'; }, 1400);
      } catch (_) {}
    };
    bg.querySelector('#ddClearBtn').onclick = () => {
      if (!count()) return;
      if (confirm('Clear all items from your Deep Dive Coaching Queue?')) clearAll();
    };
    return bg;
  }

  function renderDrawer() {
    if (!drawerEl) return;
    const all = list();
    const qs = all.filter(x => x.kind === 'question');
    const ms = all.filter(x => x.kind === 'matching');

    const badge = drawerEl.querySelector('#ddSyncBadge');
    if (badge) {
      badge.className = 'dd-sync-pill ' + (syncStatus === 'synced' ? 'synced' : 'offline');
      badge.textContent = syncStatus === 'synced' ? 'Live Synced to PC' : syncStatus === 'syncing' ? 'Syncing...' : 'Offline Local Queue';
    }
    const hint = drawerEl.querySelector('#ddFooterHint');
    if (hint) {
      hint.innerHTML = syncStatus === 'synced'
        ? 'Auto-saved to <code>deep-dive-queue.json</code> — ready for AI review on your next prompt.'
        : 'Saved locally on device — connect on home LAN (port 8842) or tap <strong>Copy List</strong> to paste in chat.';
    }
    const meta = drawerEl.querySelector('#ddUpdatedMeta');
    if (meta) {
      meta.textContent = state.lastReviewedAt ? `Last AI review: ${state.lastReviewedAt.slice(0, 10)}` : 'Awaiting next AI review';
    }

    drawerEl.querySelectorAll('[data-ddf]').forEach(btn => {
      const f = btn.dataset.ddf;
      btn.classList.toggle('active', f === drawerFilter);
      btn.textContent = f === 'all' ? `All (${all.length})` : f === 'question' ? `Questions (${qs.length})` : `Matching (${ms.length})`;
    });

    const shown = drawerFilter === 'all' ? all : all.filter(x => x.kind === drawerFilter);
    const body = drawerEl.querySelector('#ddDrawerBody');
    if (!shown.length) {
      body.innerHTML = `<div class="dd-empty">No items checked in your Deep Dive Queue yet.<br><br>Check the <strong>Deep Dive</strong> box on any matching card or practice exam question you want extra coaching and memory tricks on.</div>`;
      return;
    }

    body.innerHTML = '';
    shown.forEach(it => {
      const card = document.createElement('div');
      card.className = `dd-item-card kind-${it.kind}`;
      const isQ = it.kind === 'question';
      const title = isQ ? (it.prompt || `Question ${it.qid}`) : (it.term || 'Matching Item');
      const desc = isQ
        ? `Correct: ${Array.isArray(it.answers) ? it.answers.join(', ') : (it.answers || '')}${it.rationale ? ' — ' + it.rationale : ''}`
        : (it.def || '');
      const tip = !isQ && it.tip ? `Key Takeaway: ${it.tip}` : '';
      const subTag = isQ ? `${it.exam || 'AWS'} · ${it.domain || ''} ${it.task || ''} · Q${it.qid || ''}` : `${it.exam || 'AWS'} · ${it.deckName || it.deckId || ''}`;
      card.innerHTML = `
        <div class="dd-item-top">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <span class="dd-tag ${isQ ? 'question' : 'match'}">${isQ ? 'QUESTION' : 'MATCHING'}</span>
            <span class="dd-tag">${escHtml(subTag)}</span>
          </div>
          <button class="dd-mini-btn danger" type="button" data-dd-rm="${escHtml(it.id)}">Mark Mastered</button>
        </div>
        <div class="dd-item-title">${escHtml(title)}</div>
        ${desc ? `<div class="dd-item-desc">${escHtml(desc)}</div>` : ''}
        ${tip ? `<div class="dd-item-tip">${escHtml(tip)}</div>` : ''}
      `;
      card.querySelector('[data-dd-rm]').onclick = () => remove(it.id);
      body.appendChild(card);
    });
  }

  function renderDrawerIfOpen() {
    if (drawerEl && drawerEl.classList.contains('open')) renderDrawer();
  }

  function openDrawer(defaultFilter) {
    if (defaultFilter) drawerFilter = defaultFilter;
    ensureDrawer();
    drawerEl.classList.add('open');
    pullFromServer();
    renderDrawer();
  }

  function closeDrawer() {
    if (drawerEl) drawerEl.classList.remove('open');
  }

  function updateFloatingBadges() {
    const total = count();
    const qCnt = count('question');
    const mCnt = count('matching');
    document.querySelectorAll('[data-dd-count="all"]').forEach(el => { el.textContent = total; });
    document.querySelectorAll('[data-dd-count="question"]').forEach(el => { el.textContent = qCnt; });
    document.querySelectorAll('[data-dd-count="matching"]').forEach(el => { el.textContent = mCnt; });
    document.querySelectorAll('[data-dd-btn]').forEach(btn => {
      const k = btn.dataset.ddBtn || 'all';
      const n = k === 'all' ? total : count(k);
      btn.classList.toggle('has-items', n > 0);
    });
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      state = loadLocal();
      notify();
    }
  });

  window.DeepDive = {
    isChecked,
    toggle,
    remove,
    clearAll,
    list,
    count,
    createCheckbox,
    openDrawer,
    closeDrawer,
    exportSummaryText,
    syncNow: pullFromServer,
    getSyncStatus: () => syncStatus,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { injectStyles(); pullFromServer(); });
  } else {
    injectStyles();
    pullFromServer();
  }
})();
