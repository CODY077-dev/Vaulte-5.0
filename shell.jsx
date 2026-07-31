// ============ App shell: iPhone frame, status bar, floating bottom nav ============
const { useState: useStateShell } = React;

// iOS status bar (inside the screen, top)
function StatusBar({ dark }) {
  const c = dark ? 'text-white' : 'text-slate-900';
  return (
    <div className={`h-12 px-7 flex items-end pb-1.5 justify-between shrink-0 select-none ${c}`}>
      <span className="text-[15px] font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="4.5" width="3" height="7.5" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity="0.35"/></svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><path d="M8.5 2.2c2.6 0 5 1 6.8 2.6l1.4-1.6A12 12 0 0 0 8.5.2 12 12 0 0 0 .3 3.2l1.4 1.6A10 10 0 0 1 8.5 2.2Z"/><path d="M8.5 6c1.5 0 2.9.6 3.9 1.5l1.4-1.5A8 8 0 0 0 8.5 3.8 8 8 0 0 0 3.2 6l1.4 1.5A5.6 5.6 0 0 1 8.5 6Z"/><path d="M8.5 9.4 11 7a3.6 3.6 0 0 0-5 0l2.5 2.4Z"/></svg>
        {/* battery */}
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor"/><rect x="24" y="4" width="1.6" height="5" rx="0.8" fill="currentColor" opacity="0.4"/></svg>
      </div>
    </div>
  );
}

// Navy "V" masthead — compact halftone-energy header (direction D1). Includes the (white) status bar.
function VHeader({ title, subtitle, left, right, height = 116 }) {
  const uid = React.useId().replace(/[:]/g, '');
  return (
    <div className="relative shrink-0" style={{ height }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 390 116" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id={`clip-${uid}`}><path d="M0,0 H390 V98 L0,110 Z"/></clipPath>
          <radialGradient id={`rg-${uid}`} cx="0.85" cy="0.05" r="0.95"><stop offset="0" stopColor="#2f6bff" stopOpacity="0.95"/><stop offset="1" stopColor="#2f6bff" stopOpacity="0"/></radialGradient>
          <linearGradient id={`fd-${uid}`} x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#0a004f" stopOpacity="0"/><stop offset="0.6" stopColor="#0a004f"/></linearGradient>
        </defs>
        <g clipPath={`url(#clip-${uid})`}>
          <rect width="390" height="116" fill="#0a004f"/>
          <g transform="translate(228,-32) scale(0.63)" opacity="0.2"><path d={VAULTE.V_PATH} fill="#2f6bff"/></g>
          <rect width="390" height="116" fill={`url(#fd-${uid})`}/>
          <rect width="390" height="116" fill={`url(#rg-${uid})`} opacity="0.45"/>
          <polygon points="0,107 390,95 390,98 0,110" fill="#2f6bff"/>
        </g>
      </svg>
      <div className="relative z-10">
        <StatusBar dark />
        <div className="px-6 -mt-0.5 flex justify-between items-start gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {left}
            <div className="min-w-0">
              <h1 className="text-2xl font-black text-white tracking-tight uppercase italic leading-none">{title}</h1>
              {subtitle && <p className="text-[10px] font-bold text-white/55 uppercase tracking-[0.2em] mt-1.5">{subtitle}</p>}
            </div>
          </div>
          {right}
        </div>
      </div>
    </div>
  );
}

// Section title band — navy bar anchored to the left screen edge, angled-cut right
// end, with halftone dot texture (matching the header) and electric speed-stripe
// accents. Optional count chip + action slot.
// Designed to live inside a px-4 container; the -ml-4 makes it bleed to the edge.
function SectionBar({ label, count, action }) {
  return (
    <div className="relative flex items-end justify-between gap-3" style={{ minHeight: 28 }}>
      <span className="absolute left-0 bottom-0" style={{ right: 2, height: 3, background: '#2f6bff', clipPath: 'polygon(0 0, 100% 0, calc(100% - 6px) 100%, 0 100%)' }}></span>
      <span className="relative text-[15px] font-black uppercase italic tracking-[0.05em] text-primary leading-none whitespace-nowrap" style={{ paddingBottom: 8 }}>
        {label}
      </span>
      <div className="flex items-center gap-2 shrink-0" style={{ marginBottom: 4 }}>
        {count != null && count > 0 && (
          <span className="min-w-[22px] h-[22px] px-1.5 rounded-full flex items-center justify-center bg-primary text-white text-[11px] font-black">{count}</span>
        )}
        {action}
      </div>
    </div>
  );
}

// Floating pill bottom nav — matches repo Navigation.tsx exactly
function BottomNav({ tabs, active, onChange }) {
  return (
    <div className="absolute bottom-5 left-0 right-0 flex justify-center z-50 px-4 pointer-events-none">
      <nav className="pointer-events-auto rounded-[26px] p-2 flex items-stretch gap-1 shadow-2xl shadow-black/40 w-full max-w-sm justify-between" style={{ background: '#0a004f' }}>
        {tabs.map((t) => {
          const I = Icons[t.icon];
          const on = active === t.id;
          return (
            <button key={t.id} onClick={() => onChange(t.id)}
              className={`relative flex-1 basis-0 min-w-0 flex flex-col items-center justify-center gap-1 px-1 py-2 transition-all duration-200 ${on ? 'bg-white rounded-[13px] shadow-md shadow-black/20' : 'active:scale-95'}`}>
              <div className="relative">
                <I size={21} className={on ? 'text-primary' : 'text-[#e8e6f0]/70'} />
                {t.id === 'chat' && t.badge > 0 && (
                  <span className="absolute -top-2 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-red-500 text-white text-[8.5px] font-black flex items-center justify-center">{t.badge > 99 ? '99+' : t.badge}</span>
                )}
              </div>
              <span className={`text-[8px] font-black uppercase tracking-[0.1em] leading-none ${on ? 'text-primary' : 'text-[#e8e6f0]/70'}`}>{t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// iPhone 16 frame wrapper. children = the 393x852 screen content.
function PhoneFrame({ children, framed }) {
  if (!framed) {
    return (
      <div className="w-full max-w-md mx-auto bg-white relative overflow-hidden" style={{ height: 852, maxHeight: '100dvh' }}>
        {children}
      </div>
    );
  }
  return (
    <div className="relative" style={{ width: 393 + 12, height: 852 + 12 }}>
      <div className="absolute inset-0 rounded-[3.4rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden">
        <div className="relative w-full h-full bg-white overflow-hidden rounded-[2.9rem]">
          {children}
          {/* Dynamic Island */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-full z-[90] flex items-center justify-end pr-3">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-slate-900/30 rounded-full z-[90]" />
        </div>
      </div>
    </div>
  );
}

window.Shell = { StatusBar, BottomNav, PhoneFrame, VHeader, SectionBar };
