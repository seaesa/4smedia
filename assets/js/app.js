// Client runtime for tournament pages: rebuilds the page from data on every state change.
import { model, page, setImages, SLUG_TAB, url, customCSV } from './render.js';

const root = document.getElementById('app');
const id = Number(root.dataset.id);
// Clicks on buttons before the data arrives are queued and replayed once handlers exist.
const early = [];
const queue = e => { const b = e.target.closest('button,[role=button]'); if (b && root.contains(b)) early.push(b); };
root.addEventListener('click', queue, true);
const { D, S, img } = await fetch(`/assets/data/t${id}.json`).then(r => r.json());
setImages(img);

const parse = path => {
  const [, , , a, b] = path.replace(/\/+$/, '').split('/');
  const st = { tab: 'Lịch thi đấu', matchId: null, teamId: null, playerId: null };
  if (a === 'tran-dau') st.matchId = Number(b);
  else if (a === 'doi-bong' && b) Object.assign(st, { tab: 'Đội bóng', teamId: Number(b) });
  else if (a === 'cau-thu') Object.assign(st, { tab: 'Đội bóng', playerId: Number(b) });
  else if (a) st.tab = SLUG_TAB[a] || st.tab;
  return st;
};

let st = { ...parse(location.pathname), mode: 'round', query: '', cards: {}, view: 'cards', customDay: 'all' };

function render() {
  const active = document.activeElement, sel = active?.id ? '#' + active.id : active?.dataset?.card ? `[data-card="${active.dataset.card}"]` : null;
  const caret = active?.selectionStart;
  const M = model(D, S, st);
  root.innerHTML = page(M);
  if (sel) { const el = root.querySelector(sel); if (el) { el.focus(); if (caret != null && el.setSelectionRange) try { el.setSelectionRange(caret, caret); } catch {} } }
  return M;
}
const set = patch => { st = { ...st, ...patch }; render(); };
const go = (path, patch = {}, keepScroll = true) => {
  history.pushState(null, '', path);
  const y = scrollY;
  set({ ...parse(path), ...patch });
  if (keepScroll) scrollTo(0, y);
};

addEventListener('popstate', () => set({ ...parse(location.pathname), scorer: null }));

root.addEventListener('click', e => {
  const t = e.target.closest('a,button,[data-match],.modal-backdrop');
  if (!t) return;
  const d = t.dataset;
  if (t.matches('.modal-backdrop') && e.target !== t) return;
  if (d.tab) { e.preventDefault(); return go(t.getAttribute('href'), { search: st.search, menu: false }); }
  if (d.go) return void (location.href = d.go);
  if (d.home !== undefined) return void (location.href = '/');
  if (d.tabGo) return go(url(id, d.tabGo), { menu: false });
  if (d.dock) { go(d.dock); return document.getElementById('op-tabs-area')?.scrollIntoView({ behavior: 'smooth' }); }
  if (d.search !== undefined) { set({ search: !st.search, tab: 'Lịch thi đấu', round: '*', matchId: null, teamId: null, playerId: null }); history.replaceState(null, '', url(id, 'Lịch thi đấu')); return st.search && root.querySelector('#op-query')?.focus(); }
  if (d.menu !== undefined) return set({ menu: !st.menu });
  if (d.mode) return set({ mode: d.mode, round: undefined, group: '' });
  if (d.round) return set({ round: d.round, group: '' });
  if (d.group !== undefined) return set({ group: d.group });
  if (d.rank) return set({ rankGroup: d.rank });
  if (d.view) return set({ view: d.view });
  if (d.scorer) return set({ scorer: d.scorer });
  if (d.match) return go(url(id, null, 'tran-dau', d.match));
  if (d.closeBtn !== undefined || d.close !== undefined) return st.scorer ? set({ scorer: null }) : go(url(id, 'Lịch thi đấu'));
  if (d.export) {
    const [name, rows] = customCSV(model(D, S, st), d.export);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = name; a.click(); return;
  }
  if (d.print !== undefined) return print();
});

root.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-match][role=button]')) { e.preventDefault(); go(url(id, null, 'tran-dau', e.target.dataset.match)); }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (st.matchId || st.scorer)) st.scorer ? set({ scorer: null }) : go(url(id, 'Lịch thi đấu'));
});

root.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'op-query') return set({ query: t.value });
  if (t.dataset.card) return set({ cards: { ...st.cards, [t.dataset.card]: t.value } });
  if (t.dataset.customDay !== undefined) return set({ customDay: t.value });
});

root.removeEventListener('click', queue, true);
early.forEach(b => b.isConnected && b.click());
