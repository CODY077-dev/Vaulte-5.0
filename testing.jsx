// Testing & results — mirrors the dashboard model. Vocabulary: METRIC, UNIT, PARAMETER, BETTER IS, SELF/COACH.
const TU = { accent: '#2f6bff', tint: '#eef3ff', navy: '#14143c', body: '#6f7190', muted: '#9a9ab8', muted2: '#8a8ca8', card: '#f7f8fc', border: '#e0e3f0', onNavy: '#7ea2ff' };
const UNITS = VAULTE.TESTING_UNITS;
const nextUnit = (u) => UNITS[(UNITS.indexOf(u) + 1) % UNITS.length];
const newMetric = () => VAULTE.newMetric();

const toNum = (v) => {
  if (v == null || v === '') return null;
  const s = String(v).trim();
  const m = s.match(/^(\d+):(\d{1,2})(?:\.(\d))?$/);
  if (m) return parseInt(m[1], 10) * 60 + parseInt(m[2], 10) + (m[3] ? parseInt(m[3], 10) / 10 : 0);
  const n = parseFloat(s.replace(/[^0-9.]/g, ''));
  return isNaN(n) ? null : n;
};
const unitSuffix = (u) => u.startsWith('Time') ? 's' : u.includes('(m)') ? 'm' : u.includes('kg') ? 'kg' : u.includes('cm') ? 'cm' : u === 'Watts' ? 'w' : '';
const fmtDelta = (d, unit) => `${d > 0 ? '\u2212' : '+'}${Math.abs(d).toFixed(1)} ${unitSuffix(unit).toUpperCase()} ON YOUR PB`;
const metricLine = (m) => {
  const p = m.parameter ? m.parameter : 'the set parameter';
  const noun = m.unit.startsWith('Time') ? 'time' : m.unit.includes('(m)') ? 'distance' : m.unit.includes('kg') ? 'weight' : m.unit === 'Reps' ? 'reps' : m.unit === 'Watts' ? 'watts' : 'height';
  return `Athlete enters their ${noun} for ${p}. ${m.better === 'LOWER' ? 'Lower' : 'Higher'} is a better result \u2014 sets PBs and ranking.`;
};

// ---- Demo store (pre-populated so behaviour shows without a backend) ----
(function seed() {
  const roster = (typeof teamPlayers !== 'undefined' ? teamPlayers('kingsford') : []).map(p => p.name);
  const metrics = [
    { id: 'm1', name: '2 k Erg', unit: 'Time mm:ss.s', parameter: '2000 m', better: 'LOWER' },
    { id: 'm2', name: 'Broad Jump', unit: 'Distance (m)', parameter: 'Standing, best of 3', better: 'HIGHER' },
  ];
  const entries = {};
  const me = 'Sam O\u2019Connor';
  const seeded = roster.filter(n => n !== me).slice(0, Math.round(roster.length * 0.6));
  seeded.forEach((name, i) => {
    const base = 430 + (i * 7) % 60;
    entries[name] = {
      m1: { value: `${Math.floor(base / 60)}:${String(base % 60).padStart(2, '0')}.${i % 10}`, source: i === 2 || i === 5 ? 'coach' : 'self', date: '2026-06-02' },
      m2: { value: (2.1 + ((i * 13) % 9) / 20).toFixed(2), source: i === 5 ? 'coach' : 'self', date: '2026-06-02' },
    };
  });
  entries[me] = { m1: { value: '7:18.2', source: 'self', date: '2026-06-02' }, m2: { value: '2.35', source: 'self', date: '2026-06-02' } };
  window.TestingStore = {
    event: { id: 't1', type: 'testing', title: '2 km Erg Test', date: '2026-06-02', time: '5:30 PM', selfInput: true, metrics },
    entries,
    nudges: { [roster[roster.length - 1] || 'Ravi Singh']: 'Nudged 2h ago' },
    history: {
      [me]: [
        { date: '2026-06-02', m1: '7:18.2', m2: '2.35', source: 'self' },
        { date: '2026-05-12', m1: '7:22.3', m2: '2.28', source: 'self' },
        { date: '2026-04-14', m1: '7:31.0', m2: '2.21', source: 'coach' },
      ],
    },
    me,
  };
})();

const tsRoster = () => (typeof teamPlayers !== 'undefined' ? teamPlayers('kingsford') : []);
const pbFor = (name, m) => {
  const hist = (window.TestingStore.history[name] || []).map(h => h[m.id]).filter(Boolean);
  const cur = (window.TestingStore.entries[name] || {})[m.id];
  const all = hist.concat(cur ? [cur.value] : []).map(v => ({ raw: v, n: toNum(v) })).filter(x => x.n != null);
  if (!all.length) return null;
  all.sort((a, b) => m.better === 'LOWER' ? a.n - b.n : b.n - a.n);
  const best = all[0];
  const rec = (window.TestingStore.history[name] || []).find(h => h[m.id] === best.raw);
  return { value: best.raw, n: best.n, date: rec ? rec.date : '2026-06-02' };
};
const rankFor = (name, m) => {
  const rows = Object.entries(window.TestingStore.entries).map(([n, e]) => ({ n, v: toNum(e[m.id] && e[m.id].value) })).filter(r => r.v != null);
  rows.sort((a, b) => m.better === 'LOWER' ? a.v - b.v : b.v - a.v);
  const i = rows.findIndex(r => r.n === name);
  return i < 0 ? null : { place: i + 1, of: rows.length };
};
const dLabel = (iso) => { try { return new Date(iso + 'T00:00:00').toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' }); } catch (e) { return iso; } };

function TLabel({ children }) {
  return <label className="block text-[11px] font-black uppercase italic tracking-[0.18em] px-1 mb-2" style={{ color: TU.navy }}>{children}</label>;
}
function SourcePill({ source }) {
  const self = source === 'self';
  return <span className="px-2 h-[18px] rounded-full flex items-center text-[7.5px] font-black uppercase tracking-[0.14em] shrink-0" style={self ? { background: '#e8efff', color: TU.accent } : { background: '#f1f1f6', color: '#7a7a9c' }}>{self ? 'Self' : 'Coach'}</span>;
}

// ---- 1. Event sheet: testing setup ----
function TestingSetup({ metrics, setMetrics, selfInput, setSelfInput }) {
  const patch = (i, k, v) => setMetrics(prev => prev.map((m, j) => j === i ? { ...m, [k]: v } : m));
  const input = "w-full h-11 bg-white rounded-2xl px-3.5 text-[13px] font-bold text-slate-800 focus:outline-none placeholder:text-slate-400";
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-2xl p-3.5" style={{ background: TU.card, border: `1.5px solid ${TU.border}` }}>
        <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#e8efff', color: TU.accent }}><Icons.Clipboard size={16} /></span>
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: TU.navy }}>Records a result</p>
          <p className="text-[10.5px] font-semibold leading-snug mt-1" style={{ color: TU.body }}>Testing always records a result — one log row per athlete.</p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-[11px] font-black uppercase italic tracking-[0.18em]" style={{ color: TU.navy }}>Metrics</span>
          <span className="text-[9px] font-black uppercase tracking-[0.14em]" style={{ color: TU.muted }}>{metrics.length} {metrics.length === 1 ? 'metric' : 'metrics'}</span>
        </div>
        <div className="space-y-2.5">
          {metrics.map((m, i) => (
            <div key={m.id} className="rounded-2xl p-3 space-y-2.5" style={{ background: TU.card, border: `1.5px solid ${TU.border}` }}>
              <div className="flex items-center gap-2">
                <input value={m.name} onChange={(e) => patch(i, 'name', e.target.value)} placeholder="Metric name — e.g. 2 k Erg" className={input} style={{ border: `1.5px solid ${TU.border}`, fontSize: 16 }} />
                <button type="button" disabled={metrics.length === 1} onClick={() => setMetrics(prev => prev.filter((_, j) => j !== i))} className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ color: metrics.length === 1 ? '#d5d8e6' : '#c1436b', background: '#fff', border: `1.5px solid ${TU.border}` }}><Icons.X size={13} /></button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <p className="text-[7.5px] font-black uppercase tracking-[0.18em] mb-1.5" style={{ color: TU.muted2 }}>Unit</p>
                  <button type="button" onClick={() => patch(i, 'unit', nextUnit(m.unit))} className="w-full h-11 rounded-2xl px-3 flex items-center justify-between bg-white" style={{ border: `1.5px solid ${TU.border}` }}>
                    <span className="text-[12px] font-bold truncate" style={{ color: TU.navy }}>{m.unit}</span>
                    <Icons.Repeat size={13} style={{ color: TU.accent }} />
                  </button>
                </div>
                <div>
                  <p className="text-[7.5px] font-black uppercase tracking-[0.18em] mb-1.5" style={{ color: TU.muted2 }}>Parameter</p>
                  <input value={m.parameter} onChange={(e) => patch(i, 'parameter', e.target.value)} placeholder="e.g. 2000 m" className={input} style={{ border: `1.5px solid ${TU.border}`, fontSize: 16 }} />
                </div>
              </div>
              <div>
                <p className="text-[7.5px] font-black uppercase tracking-[0.18em] mb-1.5" style={{ color: TU.muted2 }}>Better is</p>
                <div className="flex gap-2">
                  {['LOWER', 'HIGHER'].map(b => {
                    const on = m.better === b;
                    return <button key={b} type="button" onClick={() => patch(i, 'better', b)} className="flex-1 h-9 rounded-full text-[9px] font-black uppercase tracking-[0.16em]" style={on ? { background: TU.accent, color: '#fff' } : { background: '#fff', color: TU.muted2, border: `1.5px solid ${TU.border}` }}>{b}</button>;
                  })}
                </div>
              </div>
              <p className="text-[10.5px] font-semibold leading-snug pl-2.5" style={{ color: TU.body, borderLeft: `3px solid ${TU.accent}` }}>{metricLine(m)}</p>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setMetrics(prev => [...prev, newMetric()])} className="w-full mt-2.5 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase tracking-[0.16em]" style={{ border: `1.5px dashed #c3ccdd`, color: TU.accent }}><Icons.Plus size={14} />Add Metric</button>
      </div>

      <div className="rounded-2xl p-3.5" style={{ background: TU.navy }}>
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white">Athletes input their own data</p>
            <p className="text-[10.5px] font-semibold leading-snug mt-1.5" style={{ color: TU.onNavy }}>{selfInput ? 'Each athlete enters their own numbers on their phone. You can still enter or override any of them.' : 'Only coaches and managers can enter these numbers.'}</p>
          </div>
          <button type="button" onClick={() => setSelfInput(!selfInput)} className="w-11 h-6 rounded-full transition-all relative shrink-0" style={{ background: selfInput ? TU.accent : 'rgba(255,255,255,0.22)' }}>
            <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${selfInput ? 'left-5' : 'left-0.5'}`} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Shared navy sheet shell ----
function TSheet({ title, sub, onClose, children, footer }) {
  return (
    <div className="absolute inset-0 z-[62] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-[88%] flex flex-col bg-white rounded-[26px] shadow-2xl overflow-hidden anim-modal-solid">
        <div className="relative shrink-0 overflow-hidden" style={{ background: TU.navy, padding: '15px 16px 17px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: TU.accent, clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
          <div className="relative z-10 flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">{title}</h3>
              {sub && <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-2 truncate" style={{ color: TU.onNavy }}>{sub}</p>}
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={15} /></button>
          </div>
        </div>
        <div className="px-5 py-4 overflow-y-auto flex-1 no-scrollbar">{children}</div>
        {footer && <div className="p-4 shrink-0 bg-white" style={{ borderTop: `1.5px solid #e8edf4` }}>{footer}</div>}
      </div>
    </div>
  );
}

// ---- 2. Athlete: enter your result ----
function AthleteResultSheet({ event, athlete, onClose, onToast }) {
  const S = window.TestingStore;
  const ev = event || S.event;
  const me = athlete || S.me;
  const existing = S.entries[me] || {};
  const [vals, setVals] = React.useState(() => { const o = {}; ev.metrics.forEach(m => { o[m.id] = existing[m.id] ? existing[m.id].value : ''; }); return o; });
  const reopen = ev.metrics.some(m => existing[m.id]);
  const save = () => {
    const next = { ...(S.entries[me] || {}) };
    ev.metrics.forEach(m => { if (String(vals[m.id]).trim()) next[m.id] = { value: String(vals[m.id]).trim(), source: 'self', date: ev.date }; });
    S.entries[me] = next;
    onToast && onToast('Result saved \u2713', 'success');
    onClose && onClose();
  };
  const anyFilled = ev.metrics.some(m => String(vals[m.id]).trim());
  return (
    <TSheet title="Enter Your Result" sub={ev.title} onClose={onClose}
      footer={<button onClick={save} disabled={!anyFilled} className="w-full h-13 py-4 rounded-full text-[11px] font-black uppercase tracking-[0.16em] active:scale-[0.98] transition-all" style={anyFilled ? { background: TU.navy, color: '#fff' } : { background: '#e2e8f0', color: '#94a3b8' }}>{reopen ? 'Update My Result' : 'Save My Result'}</button>}>
      <p className="text-[10.5px] font-semibold leading-snug pl-2.5 mb-4" style={{ color: TU.body, borderLeft: `4px solid ${TU.accent}` }}>Only you see these — your coach sees the squad; you see yours.</p>
      <div className="space-y-4">
        {ev.metrics.map(m => {
          const pb = pbFor(me, m);
          const cur = toNum(vals[m.id]);
          const delta = pb && cur != null ? (m.better === 'LOWER' ? pb.n - cur : cur - pb.n) : null;
          return (
            <div key={m.id} className="rounded-2xl p-3.5" style={{ background: TU.card, border: `1.5px solid ${TU.border}` }}>
              <p className="text-[13px] font-black uppercase italic tracking-[0.02em]" style={{ color: TU.navy }}>{m.name}</p>
              <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-1" style={{ color: TU.muted2 }}>{m.parameter} · {m.better} is better</p>
              {m.unit.startsWith('Time') ? (
                <TimeEntry value={vals[m.id]} onChange={(v) => setVals(o => ({ ...o, [m.id]: v }))} />
              ) : (
                <input value={vals[m.id]} onChange={(e) => setVals(o => ({ ...o, [m.id]: e.target.value }))} placeholder={m.unit.includes('(m)') ? '2.35' : '0'} className="w-full mt-3 h-12 bg-white rounded-2xl px-3.5 text-[16px] font-black text-slate-900 focus:outline-none placeholder:text-slate-300" style={{ border: `1.5px solid ${TU.border}`, fontSize: 16 }} />
              )}
              <div className="flex items-center justify-between gap-2 mt-3">
                <span className="text-[8.5px] font-black uppercase tracking-[0.14em]" style={{ color: TU.muted }}>{pb ? `PB ${pb.value} · ${dLabel(pb.date)}` : 'No PB yet'}</span>
                {delta != null && delta !== 0 && (
                  <span className="px-2 h-[19px] rounded-full flex items-center text-[8px] font-black uppercase tracking-[0.12em]" style={delta > 0 ? { background: '#f1f8e2', color: '#5c7a10' } : { background: '#f1f1f6', color: '#7a7a9c' }}>{fmtDelta(delta, m.unit)}</span>
                )}
              </div>
            </div>
          );
        })}
        <p className="text-[10.5px] font-semibold" style={{ color: TU.body }}>You can update these any time.</p>
      </div>
    </TSheet>
  );
}

function TimeEntry({ value, onChange }) {
  const parts = (() => { const m = String(value || '').match(/^(\d*):?(\d*)\.?(\d*)$/); return m ? { mm: m[1] || '', ss: m[2] || '', t: m[3] || '' } : { mm: '', ss: '', t: '' }; })();
  const set = (k, v) => {
    const p = { ...parts, [k]: v.replace(/[^0-9]/g, '').slice(0, k === 'mm' ? 2 : k === 'ss' ? 2 : 1) };
    onChange(`${p.mm || '0'}:${(p.ss || '0').padStart(2, '0')}.${p.t || '0'}`);
  };
  const box = "h-12 rounded-2xl bg-white text-center text-[18px] font-black text-slate-900 focus:outline-none placeholder:text-slate-300";
  return (
    <div className="flex items-center gap-2 mt-3">
      <input value={parts.mm} onChange={(e) => set('mm', e.target.value)} placeholder="mm" inputMode="numeric" className={box + ' w-14'} style={{ border: `1.5px solid ${TU.border}`, fontSize: 18 }} />
      <span className="text-[16px] font-black" style={{ color: TU.muted }}>:</span>
      <input value={parts.ss} onChange={(e) => set('ss', e.target.value)} placeholder="ss" inputMode="numeric" className={box + ' w-14'} style={{ border: `1.5px solid ${TU.border}`, fontSize: 18 }} />
      <span className="text-[16px] font-black" style={{ color: TU.muted }}>.</span>
      <input value={parts.t} onChange={(e) => set('t', e.target.value)} placeholder="s" inputMode="numeric" className={box + ' w-11'} style={{ border: `1.5px solid ${TU.border}`, fontSize: 18 }} />
    </div>
  );
}

// ---- 3 + 4. Coach view: progress, entered / not yet, squad entries ----
function CoachTestingSheet({ event, onClose, onToast }) {
  const S = window.TestingStore;
  const ev = event || S.event;
  const roster = tsRoster();
  const [, force] = React.useState(0);
  const [table, setTable] = React.useState(false);
  const has = (name) => ev.metrics.some(m => (S.entries[name] || {})[m.id]);
  const entered = roster.filter(p => has(p.name));
  const notYet = roster.filter(p => !has(p.name));
  const pct = roster.length ? Math.round(entered.length / roster.length * 100) : 0;
  const setVal = (name, m, v) => {
    const next = { ...(S.entries[name] || {}) };
    if (String(v).trim()) next[m.id] = { value: String(v).trim(), source: 'coach', date: ev.date };
    else delete next[m.id];
    S.entries[name] = next; force(n => n + 1);
  };
  return (
    <TSheet title={ev.title} sub={`${dLabel(ev.date)} · Testing`} onClose={onClose}
      footer={<button onClick={() => setTable(t => !t)} className="w-full py-4 rounded-full text-[11px] font-black uppercase tracking-[0.16em] active:scale-[0.98] transition-all" style={{ background: TU.navy, color: '#fff' }}>{table ? 'Done' : 'Enter For Someone'}</button>}>
      <div className="rounded-2xl p-3.5 mb-4" style={{ background: TU.card, border: `1.5px solid ${TU.border}` }}>
        <div className="flex items-baseline justify-between">
          <p className="text-[13px] font-black uppercase italic" style={{ color: TU.navy }}>{entered.length} of {roster.length} entered</p>
          <span className="text-[11px] font-black" style={{ color: TU.accent }}>{pct}%</span>
        </div>
        <div className="h-2 rounded-full mt-2.5 overflow-hidden" style={{ background: '#e4e5ef' }}><span className="block h-full rounded-full" style={{ width: pct + '%', background: TU.accent }} /></div>
        <div className="flex gap-2 mt-3">
          <span className="px-2.5 h-[20px] rounded-full flex items-center text-[8px] font-black uppercase tracking-[0.14em]" style={{ background: '#f1f1f6', color: '#7a7a9c' }}>{ev.metrics.length} {ev.metrics.length === 1 ? 'metric' : 'metrics'}</span>
          {ev.selfInput && <span className="px-2.5 h-[20px] rounded-full flex items-center text-[8px] font-black uppercase tracking-[0.14em]" style={{ background: '#e8efff', color: TU.accent }}>Self-input on</span>}
        </div>
      </div>

      {table ? (
        <div>
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-black uppercase italic tracking-[0.18em]" style={{ color: TU.navy }}>Squad Entries</span>
            <span className="text-[9px] font-black uppercase tracking-[0.14em]" style={{ color: TU.muted }}>{entered.length} of {roster.length} entered</span>
          </div>
          {ev.selfInput && <span className="px-2.5 h-[20px] rounded-full inline-flex items-center text-[8px] font-black uppercase tracking-[0.14em] mb-2" style={{ background: '#e8efff', color: TU.accent }}>Self-input on</span>}
          {ev.metrics.map(m => (
            <div key={m.id} className="mb-4">
              <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mb-1.5" style={{ color: TU.muted2 }}>{m.name} · {m.parameter}</p>
              {roster.map((p, i) => {
                const e = (S.entries[p.name] || {})[m.id];
                return (
                  <div key={p.name} className="flex items-center gap-2.5 py-2" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                    <TAvatar name={p.name} />
                    <span className="flex-1 min-w-0 text-[12px] font-black text-slate-900 truncate">{p.name}</span>
                    <input value={e ? e.value : ''} onChange={(ev2) => setVal(p.name, m, ev2.target.value)} placeholder="–" className="w-[74px] h-9 rounded-xl bg-white text-center text-[12.5px] font-black text-slate-900 focus:outline-none placeholder:text-slate-300 shrink-0" style={{ border: `1.5px solid ${TU.border}`, fontSize: 16 }} />
                    {e ? <SourcePill source={e.source} /> : <span className="w-[38px] shrink-0" />}
                  </div>
                );
              })}
            </div>
          ))}
          <p className="text-[10.5px] font-semibold leading-snug pl-2.5" style={{ color: TU.body, borderLeft: `4px solid ${TU.accent}` }}>Self-reported entries are flagged, not held for approval — type over any value and it becomes coach-entered.</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] font-black uppercase italic tracking-[0.18em]" style={{ color: TU.navy }}>Entered</span>
              <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
              <span className="text-[9px] font-black" style={{ color: TU.muted }}>{entered.length}</span>
            </div>
            {entered.map((p, i) => (
              <div key={p.name} className="flex items-center gap-2.5 py-2.5" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                <TAvatar name={p.name} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-black text-slate-900 truncate">{p.name}</p>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.14em] mt-0.5" style={{ color: TU.muted2 }}>{ev.metrics.map(m => { const e = (S.entries[p.name] || {})[m.id]; return e ? `${m.name} ${e.value}` : null; }).filter(Boolean).join(' · ')}</p>
                </div>
                <SourcePill source={(ev.metrics.map(m => (S.entries[p.name] || {})[m.id]).find(Boolean) || {}).source} />
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] font-black uppercase italic tracking-[0.18em]" style={{ color: TU.navy }}>Not Yet</span>
              <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
              <span className="text-[9px] font-black" style={{ color: TU.muted }}>{notYet.length}</span>
            </div>
            {notYet.map((p, i) => (
              <div key={p.name} className="flex items-center gap-2.5 py-2.5" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                <TAvatar name={p.name} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-black text-slate-900 truncate">{p.name}</p>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.14em] mt-0.5" style={{ color: TU.muted2 }}>{S.nudges[p.name] || 'Reminder sent 24h after test'}</p>
                </div>
                <button onClick={() => { S.nudges[p.name] = 'Nudged just now'; force(n => n + 1); onToast && onToast(`Nudged ${p.name}`, 'info'); }} className="h-7 px-3 rounded-full text-[8px] font-black uppercase tracking-[0.14em] shrink-0 active:scale-95 transition-all" style={{ border: `1.5px solid ${TU.navy}`, color: TU.navy }}>Nudge</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </TSheet>
  );
}

function TAvatar({ name }) {
  const ini = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return <span className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[9px] font-black text-white shrink-0" style={{ background: TU.navy }}>{ini}</span>;
}

// ---- 5. Profile: testing ----
function ProfileTesting({ athlete, onToast }) {
  const S = window.TestingStore;
  const ev = S.event;
  const me = athlete || S.me;
  const hist = (S.history[me] || []);
  return (
    <div className="space-y-4">
      {ev.metrics.map(m => {
        const cur = (S.entries[me] || {})[m.id];
        const pb = pbFor(me, m);
        const rank = rankFor(me, m);
        const series = hist.slice().reverse().filter(h => h.date !== (cur && cur.date)).map(h => toNum(h[m.id])).filter(v => v != null).concat(cur ? [toNum(cur.value)].filter(v => v != null) : []);
        const min = Math.min(...series), max = Math.max(...series), span = (max - min) || 1;
        const pts = series.map((v, i) => `${(i / Math.max(1, series.length - 1)) * 100},${28 - ((v - min) / span) * 24}`).join(' ');
        return (
          <div key={m.id} className="rounded-2xl p-3.5" style={{ background: TU.card, border: `1.5px solid ${TU.border}` }}>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[13px] font-black uppercase italic" style={{ color: TU.navy }}>{m.name}</p>
                <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-1" style={{ color: TU.muted2 }}>{m.parameter} · {m.better} is better</p>
              </div>
              {rank && <span className="px-2 h-[19px] rounded-full flex items-center text-[8px] font-black uppercase tracking-[0.12em] shrink-0" style={{ background: '#e8efff', color: TU.accent }}>{`${rank.place}${rank.place === 1 ? 'st' : rank.place === 2 ? 'nd' : rank.place === 3 ? 'rd' : 'th'} of ${rank.of}`}</span>}
            </div>
            <div className="flex items-end gap-4 mt-3">
              <div>
                <p className="text-[20px] font-black italic leading-none" style={{ color: TU.navy }}>{cur ? cur.value : '—'}</p>
                <p className="text-[8px] font-black uppercase tracking-[0.16em] mt-1.5" style={{ color: TU.muted }}>Latest{cur ? ` · ${dLabel(cur.date)}` : ''}</p>
              </div>
              {pb && (
                <div>
                  <p className="flex items-center gap-1.5 text-[13px] font-black italic" style={{ color: '#5c7a10' }}><Icons.Trophy size={13} />{pb.value}</p>
                  <p className="text-[8px] font-black uppercase tracking-[0.16em] mt-1.5" style={{ color: TU.muted }}>PB · {dLabel(pb.date)}</p>
                </div>
              )}
              {series.length > 1 && (
                <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="flex-1 h-8"><polyline points={pts} fill="none" stroke={TU.accent} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
              )}
            </div>
            <div className="mt-3 pt-2.5" style={{ borderTop: '1px solid #e8edf4' }}>
              {hist.filter(h => h[m.id]).map(h => (h.date === (cur && cur.date) ? { ...h, [m.id]: cur.value, source: cur.source } : h)).map((h, i) => (
                <button key={h.date} onClick={() => onToast && onToast('Edit entry', 'info')} className="w-full flex items-center gap-2.5 py-2 text-left active:opacity-70 transition-opacity" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                  <span className="text-[10.5px] font-black uppercase tracking-[0.12em] w-[54px] shrink-0" style={{ color: TU.muted }}>{dLabel(h.date)}</span>
                  <span className="flex-1 text-[12.5px] font-black text-slate-900">{h[m.id]}</span>
                  <span className="text-[8px] font-black uppercase tracking-[0.14em]" style={{ color: h.source === 'self' ? TU.accent : '#7a7a9c' }}>{h.source === 'self' ? 'Self-entered' : 'Coach-entered'}</span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- 6. Missing-result notification (24h after end time) ----
function TestingNudgeBanner({ onOpen }) {
  const S = window.TestingStore;
  const missing = S.event.metrics.some(m => !(S.entries[S.me] || {})[m.id]);
  if (!missing) return null;
  return (
    <button onClick={onOpen} className="w-full flex items-center gap-3 rounded-2xl p-3.5 text-left active:scale-[0.99] transition-all" style={{ background: TU.navy }}>
      <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}><Icons.Bell size={16} /></span>
      <p className="flex-1 text-[11.5px] font-bold text-white leading-snug">Your {S.event.title} result is still missing — tap to add it.</p>
      <Icons.ChevronRight size={15} style={{ color: TU.onNavy }} />
    </button>
  );
}

Object.assign(window, { TSheet, TestingSetup, AthleteResultSheet, CoachTestingSheet, ProfileTesting, TestingNudgeBanner, TestingUnits: UNITS, newMetric });
