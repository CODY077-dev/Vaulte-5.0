// ============ Vaulte UI primitives ============
const { useState, useEffect, useRef } = React;

// --- Avatar: square with rounded corners, NEVER circular ---
function Avatar({ name, size = 40, rounded = 'rounded-2xl', className = '' }) {
  return (
    <div className={`${rounded} flex items-center justify-center font-black text-white shrink-0 ${className}`}
      style={{ width: size, height: size, background: avatarColor(name), fontSize: size * 0.34 }}>
      {initials(name)}
    </div>
  );
}

// --- Team crest tile ---
function Crest({ team, size = 48, rounded = 'rounded-2xl' }) {
  const t = typeof team === 'string' ? { name: team, color: avatarColor(team) } : team;
  const logo = (typeof getTeamLogo !== 'undefined' && t.id) ? getTeamLogo(t.id) : null;
  if (logo) {
    return <img src={logo} alt={t.name} className={`${rounded} object-cover shrink-0 border border-slate-100`} style={{ width: size, height: size }} />;
  }
  return (
    <div className={`${rounded} flex items-center justify-center shrink-0 relative overflow-hidden`}
      style={{ width: size, height: size, background: t.color }}>
      <div className="absolute inset-0 opacity-20" style={{ background: 'linear-gradient(135deg, #fff 0%, transparent 55%)' }} />
      <span className="font-black italic text-white relative" style={{ fontSize: size * 0.42 }}>{initials(t.name)}</span>
    </div>
  );
}

// --- Typography helpers ---
const PageHeading = ({ children }) => <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase italic leading-none">{children}</h1>;
const PageSubtitle = ({ children }) => <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">{children}</p>;
const SectionLabel = ({ children, count }) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{children}</span>
    {count != null && <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded-full leading-none">{count}</span>}
  </div>
);

// --- Buttons ---
function PrimaryBtn({ children, className = '', loading, ...p }) {
  return (
    <button {...p} className={`w-full h-12 rounded-2xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${className}`}>
      {loading && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
      {children}
    </button>
  );
}
const SecondaryBtn = ({ children, className = '', ...p }) => (
  <button {...p} className={`w-full h-12 rounded-2xl border-2 border-slate-200 font-bold text-sm text-slate-600 hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${className}`}>{children}</button>
);
const PillBtn = ({ children, active, className = '', ...p }) => (
  <button {...p} className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shrink-0 ${active ? 'bg-primary text-white shadow-sm' : 'bg-white text-slate-500 shadow-sm border border-slate-100'} ${className}`}>{children}</button>
);
const IconBtn = ({ children, className = '', ...p }) => (
  <button {...p} className={`w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 active:scale-95 transition-all shrink-0 ${className}`}>{children}</button>
);

// --- Badges ---
const RoleBadge = ({ children }) => <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">{children}</span>;
const StatusBadge = ({ status }) => {
  const map = { going: ['bg-green-100', 'text-green-700', 'Going'], absent: ['bg-red-100', 'text-red-700', 'Absent'], pending: ['bg-amber-100', 'text-amber-700', 'Pending'] };
  const [bg, tc, label] = map[status] || map.pending;
  return <span className={`${bg} ${tc} text-[10px] font-bold px-2 py-0.5 rounded-full`}>{label}</span>;
};

const EVENT_STYLE = {
  training: { bg: 'bg-blue-50', tc: 'text-blue-600', dot: '#2563eb', label: 'Training' },
  game: { bg: 'bg-red-50', tc: 'text-red-600', dot: '#dc2626', label: 'Game' },
  meeting: { bg: 'bg-purple-50', tc: 'text-purple-600', dot: '#9333ea', label: 'Meeting' },
  event: { bg: 'bg-amber-50', tc: 'text-amber-600', dot: '#d97706', label: 'Event' },
};

// --- Input ---
function Input({ icon: I, className = '', ...p }) {
  return (
    <div className="relative">
      {I && <I className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" size={16} />}
      <input {...p} className={`w-full h-14 bg-slate-50 rounded-2xl border border-slate-100 font-medium text-base text-slate-700 placeholder:text-slate-300 tracking-wide focus:ring-0 focus:outline-none focus:border-slate-300 transition-colors ${I ? 'pl-12 pr-4' : 'px-4'} ${className}`} style={{ fontSize: 16 }} />
    </div>
  );
}
const FieldLabel = ({ children }) => <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">{children}</label>;

// --- Modal: centered, dark header, close INSIDE header ---
function Modal({ title, onClose, action, footer, children }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4" >
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-[86%] flex flex-col bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
        <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
          <div className="relative z-10 flex items-center gap-3">
            <h3 className="flex-1 min-w-0 text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">{title}</h3>
            {action}
            <button onClick={onClose} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
          </div>
        </div>
        <div className="p-6 overflow-y-auto flex-1 no-scrollbar">{children}</div>
        {footer && <div className="p-4 border-t border-slate-100 shrink-0">{footer}</div>}
      </div>
    </div>
  );
}

// --- Action Sheet: bottom, ONLY for choose-action ---
function ActionSheet({ title, onClose, children }) {
  return (
    <div className="absolute inset-0 z-[60] flex items-end">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-full bg-white rounded-t-[2rem] shadow-2xl p-6 pb-8 anim-sheet">
        <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-5" />
        {title && <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center mb-4">{title}</h3>}
        <div className="space-y-3">{children}</div>
      </div>
    </div>
  );
}

// --- Toast ---
function Toast({ msg, kind = 'error' }) {
  if (!msg) return null;
  const cls = kind === 'error' ? 'bg-red-500 text-white' : 'bg-slate-900/90 text-white';
  return <div className={`absolute top-16 left-1/2 -translate-x-1/2 z-[80] ${cls} text-xs font-bold px-4 py-2 rounded-full shadow-lg anim-toast`}>{msg}</div>;
}

// --- Empty state ---
const Empty = ({ children }) => <div className="py-10 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">{children}</div>;

window.UI = {
  Avatar, Crest, PageHeading, PageSubtitle, SectionLabel, PrimaryBtn, SecondaryBtn, PillBtn, IconBtn,
  RoleBadge, StatusBadge, EVENT_STYLE, Input, FieldLabel, Modal, ActionSheet, Toast, Empty,
};
