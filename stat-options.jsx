// stat-options.jsx — 3 design directions for the dashboard stat strip
const { useState } = React;

/* ---------- Lucide-style icons ---------- */
const Svg = ({ size = 22, stroke = 2, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const IUsers = (p) => <Svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Svg>;
const IActivity = (p) => <Svg {...p}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></Svg>;
const IMegaphone = (p) => <Svg {...p}><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></Svg>;
const IMessage = (p) => <Svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></Svg>;

/* ---------- Stat data ---------- */
const STATS = [
  { key: 'team',   label: 'Team Size',          value: '7',            Icon: IUsers,     tint: '#10b981', soft: '#ecfdf5' },
  { key: 'att',    label: 'Avg Attendance',     value: '85%',          Icon: IActivity,  tint: '#3b82f6', soft: '#eff6ff' },
  { key: 'ann',    label: 'Latest Announcement', value: 'Bus Departure', Icon: IMegaphone, tint: '#f59e0b', soft: '#fffbeb' },
  { key: 'msg',    label: 'Unread Messages',    value: '5',            Icon: IMessage,   tint: '#a855f7', soft: '#faf5ff' },
];

const Lbl = ({ children, dark }) => (
  <p className={`text-[10px] font-black uppercase tracking-[0.16em] leading-tight ${dark ? 'text-white/45' : 'text-slate-400'}`}>{children}</p>
);

/* ================================================================
   CURRENT — reference (matches the screenshot)
================================================================ */
function Current() {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar">
      {STATS.map(({ key, label, value, Icon, tint, soft }) => (
        <div key={key} className="shrink-0 w-[150px] bg-white rounded-3xl shadow-sm px-4 pt-6 pb-5 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{ background: soft, color: tint }}>
            <Icon size={24} />
          </div>
          <Lbl>{label}</Lbl>
          <p className="mt-2 text-2xl font-black italic tracking-tight text-slate-900 leading-none">{value}</p>
        </div>
      ))}
    </div>
  );
}

/* ================================================================
   OPTION A — Compact 2×2 grid, left-aligned icon tiles
   Info-dense, no scroll, fits the whole strip in view.
================================================================ */
function OptionA() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {STATS.map(({ key, label, value, Icon, tint, soft }) => (
        <div key={key} className="bg-white rounded-2xl shadow-sm p-3.5 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: soft, color: tint }}>
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <Lbl>{label}</Lbl>
            <p className="mt-1 text-xl font-black italic tracking-tight text-slate-900 leading-none truncate">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================================================================
   OPTION B — Unified navy hero panel, segmented 2×2
   Premium, on-brand. Big white italic values, colored icon dots.
================================================================ */
function OptionB() {
  return (
    <div className="rounded-3xl p-1 shadow-lg shadow-primary/25" style={{ background: '#0a004f' }}>
      <div className="grid grid-cols-2">
        {STATS.map(({ key, label, value, Icon, tint }, i) => (
          <div key={key}
            className={`p-4 flex flex-col gap-3 ${i % 2 === 0 ? 'border-r border-white/10' : ''} ${i < 2 ? 'border-b border-white/10' : ''}`}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${tint}26`, color: tint }}>
                <Icon size={16} />
              </div>
              <Lbl dark>{label}</Lbl>
            </div>
            <p className="text-2xl font-black italic tracking-tight text-white leading-none truncate">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================================================================
   OPTION C — Editorial scroll row, top accent + corner icon
   Polished take on the current row: value-forward, left-aligned,
   thin colored top rule and a quiet icon in the corner.
================================================================ */
function OptionC() {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pt-1">
      {STATS.map(({ key, label, value, Icon, tint }) => (
        <div key={key} className="shrink-0 w-[148px] bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="h-1.5 w-full" style={{ background: tint }} />
          <div className="p-4">
            <div className="flex items-start justify-between mb-5">
              <Lbl>{label}</Lbl>
              <div className="shrink-0" style={{ color: tint }}><Icon size={18} /></div>
            </div>
            <p className="text-[26px] font-black italic tracking-tight text-slate-900 leading-none truncate">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Frame: mobile dashboard slice ---------- */
function Frame({ children }) {
  return (
    <div className="w-full h-full bg-slate-50 px-4 py-6">
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <h1 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 leading-none">Home</h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Dashboard</p>
        </div>
        <div className="px-4 py-1.5 rounded-full bg-white shadow-sm border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500">My Profile</div>
      </div>
      {children}
    </div>
  );
}

function App() {
  return (
    <DesignCanvas title="Stat Strip — Options" subtitle="Coach dashboard · pick a direction or mix">
      <DCSection id="opts" title="Stat Strip Directions" subtitle="393px mobile slice — current + 3 options">
        <DCArtboard id="current" label="Current" width={393} height={300}>
          <Frame><Current /></Frame>
        </DCArtboard>
        <DCArtboard id="a" label="A · 2×2 Compact Grid" width={393} height={300}>
          <Frame><OptionA /></Frame>
        </DCArtboard>
        <DCArtboard id="b" label="B · Navy Hero Panel" width={393} height={300}>
          <Frame><OptionB /></Frame>
        </DCArtboard>
        <DCArtboard id="c" label="C · Editorial Scroll Row" width={393} height={300}>
          <Frame><OptionC /></Frame>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
