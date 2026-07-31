// ============ Home + Supporter Home — matched to repo Home.tsx ============
const { Modal, Avatar: Av, Crest: Cr, PrimaryBtn: PBtn, SecondaryBtn: SBtn, Input: HInput, FieldLabel: HFL } = UI;

const PRIMARY = '#0a004f';

// Day-card event type styling (from repo)
const DAY_EVENT_STYLE = {
  match:    { bg: 'rgba(255,255,255,0.08)', fg: '#a0b8ff', label: 'Match', icon: 'Trophy' },
  game:     { bg: 'rgba(255,255,255,0.08)', fg: '#a0b8ff', label: 'Match', icon: 'Trophy' },
  training: { bg: 'rgba(59,130,246,0.15)', fg: '#3b82f6', label: 'Training', icon: 'Activity' },
  meeting:  { bg: 'rgba(245,158,11,0.12)', fg: '#f59e0b', label: 'Meeting', icon: 'Users' },
  event:    { bg: 'rgba(168,85,247,0.15)', fg: '#a855f7', label: 'Event', icon: 'PartyPopper' },
  custom:   { bg: 'rgba(245,158,11,0.18)', fg: '#f59e0b', label: 'Custom', icon: 'Edit' },
  testing:  { bg: 'rgba(20,184,166,0.18)', fg: '#14b8a6', label: 'Testing', icon: 'Clipboard' },
};
const dayStyle = (t) => DAY_EVENT_STYLE[t] || DAY_EVENT_STYLE.event;

// Light-tinted tile style for white backgrounds (This Week popup) — matches Home schedule cards
const LIGHT_TILE = {
  match:    { bg: '#eff6ff', fg: '#2563eb', label: 'Match', icon: 'Trophy' },
  game:     { bg: '#eff6ff', fg: '#2563eb', label: 'Match', icon: 'Trophy' },
  training: { bg: '#eff6ff', fg: '#2563eb', label: 'Training', icon: 'Activity' },
  meeting:  { bg: '#fff7ed', fg: '#f97316', label: 'Meeting', icon: 'Users' },
  event:    { bg: '#faf5ff', fg: '#a855f7', label: 'Event', icon: 'PartyPopper' },
  custom:   { bg: '#fffbeb', fg: '#f59e0b', label: 'Custom', icon: 'Edit' },
  testing:  { bg: '#f0fdfa', fg: '#14b8a6', label: 'Testing', icon: 'Clipboard' },
};
const lightTile = (t) => LIGHT_TILE[t] || LIGHT_TILE.event;

const fmtSubtitle = (ev) => {
  if (!ev) return 'No upcoming event';
  const wd = new Date(ev.date).toLocaleDateString('en-NZ', { weekday: 'long' });
  return `${ev.title}  ·  ${wd}${ev.time ? '  ' + ev.time : ''}`;
};

// ---- Expandable event card inside the dark day card ----
function DayEventCard({ ev, onRsvp, onLocation }) {
  const [open, setOpen] = React.useState(false);
  const st = lightTile(ev.type);
  const I = Icons[st.icon];
  const team = TEAMS.find(t => t.id === ev.team);
  const going = team ? team.going : 0;
  const absent = team ? team.absent : 0;
  const ratio = (going + absent) ? going / (going + absent) : 1;
  const dotColor = ev.rsvp === 'going' ? '#10b981' : ev.rsvp === 'absent' ? '#f43f5e' : ratio >= 0.75 ? '#10b981' : ratio >= 0.4 ? '#f59e0b' : '#f43f5e';
  return (
    <div className="rounded-2xl bg-white overflow-hidden border transition-all" style={{ borderColor: open ? st.fg + '55' : st.fg + '2e' }}>
      <button onClick={() => setOpen(!open)} className="w-full p-2.5 flex items-center gap-3 text-left active:bg-slate-50/60">
        <div className="relative w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center shrink-0" style={{ borderColor: st.fg, color: st.fg }}>
          <I size={19} />
          <span className="text-[7px] font-black uppercase tracking-[0.08em] leading-none mt-0.5">{st.label}</span>
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ background: dotColor }} />
        </div>
        <div className="flex-1 min-w-0">
          {team && (
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] truncate" style={{ color: st.fg }}>{team.name}</span>
            </div>
          )}
          <p className="text-[14px] font-black text-slate-900 uppercase tracking-tight leading-tight mt-0.5 truncate">{ev.title}</p>
          <div className="flex items-center gap-3 text-slate-400 mt-1">
            <span className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0"><Icons.Clock size={10} />{ev.time}</span>
            {ev.location && (
              <span onClick={(e) => { e.stopPropagation(); onLocation(ev); }} className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.14em] truncate min-w-0 cursor-pointer"><Icons.Pin size={10} className="shrink-0" />{ev.location}</span>
            )}
          </div>
        </div>
        <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} style={{ borderColor: st.fg + '55', color: st.fg }}><Icons.ChevronDown size={14} /></div>
      </button>
      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-3 anim-expand">
          <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.18em] pt-2.5">
            <span className="text-emerald-600 flex items-center gap-1"><Icons.Check size={9} stroke={3} />{going} Going</span>
            <span className="text-rose-500">· {absent} Out</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => onRsvp(ev.id, 'going')}
              className={`h-9 rounded-xl text-[9px] font-black uppercase tracking-[0.18em] text-white active:scale-95 transition-all ${ev.rsvp === 'going' ? 'bg-emerald-500' : 'bg-blue-600'}`}>
              {ev.rsvp === 'going' ? <span className="flex items-center justify-center gap-1"><Icons.Check size={10} stroke={3} />Going</span> : "I'm Going"}
            </button>
            <button onClick={() => onRsvp(ev.id, 'absent')}
              className={`h-9 rounded-xl text-[9px] font-black uppercase tracking-[0.18em] active:scale-95 transition-all ${ev.rsvp === 'absent' ? 'bg-rose-500 text-white' : 'text-slate-600 bg-white border border-slate-200'}`}>
              {ev.rsvp === 'absent' ? <span className="flex items-center justify-center gap-1"><Icons.Check size={10} stroke={3} />Absent</span> : "Can't Make It"}
            </button>
          </div>
          {ev.rsvp === 'absent' && ev.reason && (
            <div className="px-3 py-2 bg-rose-50 rounded-xl border border-rose-100">
              <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest mb-0.5">Reason:</p>
              <p className="text-[10px] font-medium text-rose-400 italic">"{ev.reason}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---- Dark slate-900 day card with radial glow ----
function DayCard({ date, dayEvents, onPrev, onNext, onRsvp, onLocation, canAdd, onAdd }) {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const monthLabel = date.toLocaleDateString('en-NZ', { month: 'long', day: 'numeric', year: 'numeric' });
  return (
    <div className="relative px-4">
      <div className="rounded-[28px] overflow-hidden relative bg-white border-2 border-primary/40 shadow-[0_8px_30px_-16px_rgba(10,0,79,0.25)]">
        <div className="relative flex items-center justify-between px-3 py-3.5" style={{ background: '#0a004f' }}>
          <button onClick={onPrev} className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white active:scale-95 transition-all"><Icons.ChevronLeft size={18} /></button>
          <div className="text-center">
            <p className="text-[20px] font-black text-white uppercase italic tracking-tight leading-none">{weekday}</p>
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] mt-1.5" style={{ color: '#7ea2ff' }}>{monthLabel.toUpperCase()}</p>
          </div>
          <button onClick={onNext} className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white active:scale-95 transition-all"><Icons.ChevronRight size={18} /></button>
        </div>
        <div style={{ height: 3, background: '#2f6bff' }}></div>
        <div className="relative p-3 space-y-2">
          {dayEvents.length > 0 ? (
            dayEvents.map(ev => <DayEventCard key={ev.id} ev={ev} onRsvp={onRsvp} onLocation={onLocation} />)
          ) : canAdd ? (
            <button onClick={onAdd} className="w-full rounded-2xl bg-slate-50 p-5 flex items-center gap-3 border border-dashed border-slate-200 active:scale-[0.98] transition-transform">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-300 border border-slate-100"><Icons.Calendar size={16} /></div>
              <div className="flex-1 text-left">
                <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">Nothing scheduled</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.18em] mt-0.5">Tap to add an event</p>
              </div>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-primary"><Icons.Sparkles size={14} /></div>
            </button>
          ) : (
            <div className="rounded-2xl bg-slate-50 p-5 flex items-center gap-3 border border-dashed border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-300 border border-slate-100"><Icons.Calendar size={16} /></div>
              <div className="flex-1 text-left">
                <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">Nothing scheduled</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.18em] mt-0.5">No events for today</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- This Week: inline numerals (Option 2) ----
function ThisWeekCard({ stats, onOpen, onRemind, dense }) {
  const total = stats.going + stats.absent + stats.tbd;
  const cols = [
    { n: stats.going, label: 'Going', color: 'text-emerald-600' },
    { n: stats.absent, label: 'Out', color: 'text-rose-600' },
    { n: stats.tbd, label: 'TBD', color: 'text-slate-400' },
  ];
  return (
    <button onClick={onOpen} className="w-full h-full text-left bg-white rounded-2xl shadow-sm border border-primary/60 px-3 pt-3 pb-3 active:scale-[0.99] transition-transform">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className={`font-black text-slate-900 uppercase italic tracking-[0.12em] whitespace-nowrap ${dense ? 'text-[10px]' : 'text-[11px]'}`}>This Week</h3>
        <span className={`font-black uppercase tracking-[0.12em] text-slate-400 tabular-nums whitespace-nowrap ${dense ? 'text-[7.5px]' : 'text-[8.5px]'}`}>of {total}</span>
      </div>
      <div className={`grid grid-cols-3 -mx-2 ${dense ? 'mt-2.5' : 'mt-3'}`}>
        {cols.map((c, i) => (
          <div key={c.label} className={`text-center ${i ? 'border-l border-slate-100' : ''}`}>
            <p className={`font-black italic leading-[0.85] tracking-[-0.04em] tabular-nums ${dense ? 'text-[22px]' : 'text-[30px]'} ${c.color}`} style={{ paddingLeft: '0.12em' }}>{c.n}</p>
            <p className={`font-black uppercase tracking-[0.12em] text-slate-400 ${dense ? 'text-[7.5px] mt-2' : 'text-[8.5px] mt-1.5'}`} style={{ paddingLeft: '0.12em' }}>{c.label}</p>
          </div>
        ))}
      </div>
    </button>
  );
}

// ---- Quick actions ----
function QuickActions({ role, stats, weekEvents, onBroadcast, onAddEvent, onEvents, onThisWeek, onRemind }) {
  const isCoachOrClub = role === 'coach' || role === 'club';
  if (isCoachOrClub) {
    return (
      <div className="px-4 grid grid-cols-3 gap-2 items-stretch">
        <button onClick={onBroadcast} title="Announcement" className="rounded-2xl px-2 py-3 flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform" style={{ background: PRIMARY }}>
          <div className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white" style={{ border: '1.5px solid #2f6bff' }}><Icons.Megaphone size={16} /></div>
          <span className="text-[9px] font-black italic text-white uppercase tracking-[0.08em] whitespace-nowrap">Announcement</span>
        </button>
        <ThisWeekCard dense stats={stats} onOpen={onThisWeek} onRemind={onRemind} />
        <button onClick={onAddEvent} title="Add event" className="rounded-2xl px-2 py-3 flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform" style={{ background: PRIMARY }}>
          <div className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white" style={{ border: '1.5px solid #2f6bff' }}><Icons.Sparkles size={16} /></div>
          <span className="text-[9px] font-black italic text-white uppercase tracking-[0.08em] whitespace-nowrap">Event</span>
        </button>
      </div>
    );
  }
  // Player / supporter: This Week + Next Up
  const TODAY_ISO = '2026-06-02';
  const upcoming = [...weekEvents]
    .filter(e => e.date >= TODAY_ISO)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
  const next = upcoming[0];
  const relDay = (d) => d === '2026-06-02' ? 'Today' : d === '2026-06-03' ? 'Tomorrow'
    : new Date(d + 'T00:00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
  const nst = next ? lightTile(next.type) : null;
  const NI = next ? Icons[nst.icon] : null;
  // Average attendance across EVERY team the member belongs to (sessions blended,
  // so multiple teams roll into one honest rate rather than a per-team figure).
  const memberAttendance = [
    { team: 'Kingsford United', attended: 11, total: 12 },
    { team: 'Kingsford Futsal', attended: 8, total: 10 },
  ];
  const attAttended = memberAttendance.reduce((s, t) => s + t.attended, 0);
  const attTotal = memberAttendance.reduce((s, t) => s + t.total, 0);
  const attTeams = memberAttendance.length;
  const attPct = attTotal ? Math.round((attAttended / attTotal) * 100) : 0;
  const attCirc = 2 * Math.PI * 18;
  const attDash = (attPct / 100) * attCirc;
  const attColor = attPct >= 85 ? '#10b981' : attPct >= 65 ? '#f59e0b' : '#f43f5e';
  return (
    <div className="px-4 grid grid-cols-2 gap-2 items-stretch">
      <ThisWeekCard dense stats={stats} onOpen={onThisWeek} onRemind={onRemind} />
      <button onClick={onEvents} className="bg-white rounded-2xl px-2.5 py-3 shadow-sm border border-primary/60 active:scale-95 transition-transform text-left flex flex-col">
        <h3 className="text-[10px] font-black text-slate-900 uppercase italic tracking-[0.12em] text-center">Attendance</h3>
        <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 mt-2">
          <div className="relative w-8 h-8 shrink-0">
            <svg width="32" height="32" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="#f1f5f9" strokeWidth="5" />
              <circle cx="22" cy="22" r="18" fill="none" stroke={attColor} strokeWidth="5" strokeLinecap="round"
                strokeDasharray={`${attDash} ${attCirc}`} transform="rotate(-90 22 22)" />
            </svg>
          </div>
          <p className="text-[17px] font-black italic leading-none tabular-nums tracking-[-0.03em]" style={{ color: attColor }}>{attPct}%</p>
        </div>
        <p className="text-[7.5px] font-black text-slate-400 uppercase tracking-[0.12em] mt-2 tabular-nums whitespace-nowrap">{attAttended}/{attTotal} · {attTeams} teams</p>
        </div>
      </button>
    </div>
  );
}

// ---- Announcement read-tracking (NEW badge clears once the popup is viewed) ----
const ANN_VIEWED_KEY = 'vaulte_viewed_announcements';
const getViewedAnn = () => { try { return new Set(JSON.parse(localStorage.getItem(ANN_VIEWED_KEY) || '[]')); } catch (e) { return new Set(); } };
const markAnnViewed = (id) => {
  const s = getViewedAnn();
  if (s.has(id)) return;
  s.add(id);
  try { localStorage.setItem(ANN_VIEWED_KEY, JSON.stringify([...s])); } catch (e) {}
  window.dispatchEvent(new CustomEvent('vaulte-ann-viewed', { detail: id }));
};
// First N sentences of a body of text, plus whether it was clipped.
const annPreview = (text, n = 2) => {
  const parts = String(text || '').match(/[^.!?]+[.!?]+["'\u2019\u201d)\]]*\s*/g);
  if (!parts || parts.length <= n) return { preview: String(text || ''), truncated: false };
  return { preview: parts.slice(0, n).join('').trim(), truncated: true };
};

// ---- Announcement card (preview only — tap to open full popup) ----
function HomeAnnouncementCard({ a, canDelete, onDelete, hideTeam, onOpen }) {
  const urgent = a.urgent;
  const [isNew, setIsNew] = React.useState(() => !getViewedAnn().has(a.id));
  React.useEffect(() => {
    const h = (e) => { if (e.detail === a.id) setIsNew(false); };
    window.addEventListener('vaulte-ann-viewed', h);
    return () => window.removeEventListener('vaulte-ann-viewed', h);
  }, [a.id]);
  const { preview, truncated } = annPreview(a.content, 2);
  return (
    <div onClick={() => onOpen && onOpen(a)} className="bg-white rounded-2xl shadow-sm relative cursor-pointer active:scale-[0.99] transition-transform border border-slate-100 overflow-hidden">
      <span className="absolute left-0 top-0 bottom-0 w-[5px]" style={{ background: urgent ? '#ef4444' : '#4353e0' }} />
      <div className={`flex-1 relative ${urgent ? 'py-3.5 px-4' : 'py-2.5 px-4'}`}>
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          {isNew && <span className="px-2 py-0.5 rounded-full bg-[#2f6bff] text-white text-[8px] font-black uppercase tracking-[0.12em] shadow-sm shadow-[#2f6bff]/30">New</span>}
          {urgent && (
            <div className="w-6 h-6 bg-red-50 rounded-full flex items-center justify-center border border-red-100"><Icons.Bell size={12} className="text-red-500" /></div>
          )}
        </div>
        <div className="mb-1">
          {!hideTeam && <p className={`text-[8px] font-black uppercase tracking-widest mb-0.5 ${urgent ? 'text-red-400' : 'text-primary'}`}>{a.teamName}</p>}
          <p className={`font-black text-slate-900 tracking-tight ${(isNew || urgent) ? 'pr-14' : ''} ${urgent ? 'text-[15px]' : 'text-[14px]'}`}>{a.title}</p>
        </div>
        <p className={`text-slate-600 leading-snug mb-1 -mt-0.5 ${urgent ? 'text-[14px]' : 'text-[13px]'}`} style={{ textWrap: 'pretty' }}>{preview}{truncated && '\u2026'}</p>
        <div className="flex items-center justify-between">
          <p className={`text-[8px] font-bold uppercase tracking-widest ${urgent ? 'text-red-400' : 'text-slate-400'}`}>— Sent by {a.sender}</p>
          {truncated
            ? <span className={`text-[9px] font-black uppercase tracking-widest ${urgent ? 'text-red-400' : 'text-[#4353e0]'}`}>Read more</span>
            : <p className={`text-[9px] font-bold ${urgent ? 'text-red-400' : 'text-slate-400'}`}>{a.date}</p>}
        </div>
      </div>
    </div>
  );
}

// ---- Full announcement popup (viewing it clears the NEW badge) ----
function AnnouncementModal({ a, onClose }) {
  const urgent = a.urgent;
  React.useEffect(() => { markAnnViewed(a.id); }, [a.id]);
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal-solid">
        <div className="px-5 pt-5 pb-4 relative" style={{ background: urgent ? '#b91c1c' : '#0a004f' }}>
          <span className="absolute left-0 right-0 bottom-0 h-[4px]" style={{ background: urgent ? '#f87171' : '#4353e0' }} />
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[8px] font-black uppercase tracking-widest mb-1" style={{ color: urgent ? '#fecaca' : '#a9b3ff' }}>{a.teamName}{urgent ? ' · Urgent' : ''}</p>
              <h3 className="text-lg font-black uppercase italic tracking-tight text-white leading-tight">{a.title}</h3>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
          </div>
        </div>
        <div className="px-5 py-4 max-h-[50vh] overflow-y-auto no-scrollbar">
          <p className="text-sm font-medium text-slate-600 leading-relaxed" style={{ textWrap: 'pretty' }}>{a.content}</p>
        </div>
        <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">— Sent by {a.sender}</p>
          <p className="text-[10px] font-bold text-slate-400">{a.date}</p>
        </div>
      </div>
    </div>
  );
}

// ---- Login popup: surfaces unread announcements once, on app open ----
function NewAnnouncementsModal({ items, onClose }) {
  const count = items.length;
  const multi = count > 1;
  const anyUrgent = items.some(a => a.urgent);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(r);
  }, []);
  // Seeing them here counts as read — they won't pop again.
  const dismiss = () => { items.forEach(a => markAnnViewed(a.id)); onClose(); };
  return (
    <div className="absolute inset-0 z-[80] flex items-center justify-center p-5">
      <div className={`absolute inset-0 bg-black/60 transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`} onClick={dismiss} />
      <div className={`relative z-[90] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[78%] transition-all duration-300 ease-out ${shown ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95'}`}>
        <div className={`px-5 pt-5 pb-4 shrink-0 ${anyUrgent ? 'bg-red-50' : 'bg-primary/5'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${anyUrgent ? 'bg-red-100 text-red-500' : 'bg-primary/10 text-primary'}`}><Icons.Megaphone size={20} /></div>
            <div className="flex-1 min-w-0">
              <p className={`text-[8px] font-black uppercase tracking-[0.18em] mb-0.5 ${anyUrgent ? 'text-red-400' : 'text-primary'}`}>{multi ? `${count} New` : 'New'}</p>
              <h3 className="text-lg font-black uppercase italic tracking-tight text-slate-900 leading-none">{multi ? `${count} New Announcements` : 'New Announcement'}</h3>
            </div>
            <button onClick={dismiss} className="w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-slate-500 active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
          </div>
        </div>
        <div className="px-4 py-4 overflow-y-auto no-scrollbar space-y-3 flex-1">
          {items.map(a => {
            const urgent = a.urgent;
            return (
              <div key={a.id} className={`rounded-2xl overflow-hidden border ${urgent ? 'border-red-400/40 border-l-[3px] border-l-red-500' : 'border-primary/20 border-l-[3px] border-l-primary'}`}>
                <div className={`px-4 pt-3 pb-2.5 ${urgent ? 'bg-red-50/60' : 'bg-primary/[0.04]'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-[8px] font-black uppercase tracking-widest ${urgent ? 'text-red-400' : 'text-primary'}`}>{a.teamName}{urgent ? ' · Urgent' : ''}</p>
                    {urgent && <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center shrink-0"><Icons.Bell size={11} className="text-red-500" /></div>}
                  </div>
                  <h4 className="text-[15px] font-black uppercase italic tracking-tight text-slate-900 leading-tight mt-1">{a.title}</h4>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[13px] font-medium text-slate-600 leading-relaxed" style={{ textWrap: 'pretty' }}>{a.content}</p>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                    <p className="text-[8px] font-bold uppercase tracking-widest text-slate-400">— Sent by {a.sender}</p>
                    <p className="text-[9px] font-bold text-slate-400">{a.date}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-4 py-3.5 border-t border-slate-100 shrink-0">
          <button onClick={dismiss} className="w-full h-11 rounded-2xl bg-primary text-white text-[11px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Close</button>
        </div>
      </div>
    </div>
  );
}

// ---- Collapsed team-attendance card (exact repo markup) ----
function AttendanceSummaryCard({ team, mainEvent, onTap }) {
  return (
    <button type="button" onClick={onTap} className="w-full text-left bg-white rounded-2xl overflow-hidden flex items-stretch transition-all active:scale-[0.99] group cursor-pointer" style={{ border: '1.5px solid #0a004f' }}>
      <span className="w-1 shrink-0 bg-primary" />
      <div className="pl-3 py-3 flex items-center">
        {(() => {
          const st = lightTile(mainEvent && mainEvent.type);
          const I = Icons[st.icon];
          return (
            <div className="w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center shrink-0" style={{ borderColor: st.fg, color: st.fg }}>
              <I size={19} />
              <span className="text-[7px] font-black uppercase tracking-[0.08em] leading-none mt-0.5">{st.label}</span>
            </div>
          );
        })()}
      </div>
      <div className="flex-1 min-w-0 py-2.5 px-3">
        <p className="text-[14px] font-black text-slate-900 italic uppercase tracking-tight leading-none truncate">{team.name}</p>
        <p className="text-[10px] text-slate-400 uppercase tracking-[0.16em] mt-1.5 truncate" style={{ fontWeight: 500 }}>{fmtSubtitle(mainEvent)}</p>
        <p className="text-[13px] font-semibold italic tracking-tight mt-1 tabular-nums">
          <span className="text-emerald-600">{team.going}</span>
          <span className="text-slate-300 mx-1.5 font-normal">/</span>
          <span className="text-rose-600">{team.absent}</span>
          <span className="text-slate-300 mx-1.5 font-normal">/</span>
          <span className="text-slate-400">{team.members}</span>
        </p>
      </div>
      <div className="pr-3 flex items-center text-slate-300"><Icons.ChevronRight size={16} /></div>
    </button>
  );
}

// ---- This Week RSVP breakdown modal ----
function ThisWeekModal({ events, onRsvp, onClose }) {
  const [openId, setOpenId] = React.useState(null);
  const [wLoc, setWLoc] = React.useState(null);
  const notReplied = events.filter(e => !e.rsvp);
  const going = events.filter(e => e.rsvp === 'going');
  const out = events.filter(e => e.rsvp === 'absent');
  const Row = ({ ev }) => {
    const st = lightTile(ev.type);
    const I = Icons[st.icon];
    const team = TEAMS.find(t => t.id === ev.team);
    const open = openId === ev.id;
    const dot = ev.rsvp === 'going' ? 'bg-emerald-500' : ev.rsvp === 'absent' ? 'bg-rose-500' : 'bg-slate-300';
    return (
      <div className="bg-white rounded-3xl overflow-hidden" style={{ border: '1.5px solid #0a004f' }}>
        <button onClick={() => setOpenId(open ? null : ev.id)} className="w-full p-2.5 flex items-center gap-3 text-left active:bg-slate-50">
          <div className="relative w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center shrink-0" style={{ borderColor: st.fg, color: st.fg }}>
            <I size={19} />
            <span className="text-[7px] font-black uppercase tracking-[0.08em] leading-none mt-0.5">{st.label}</span>
            <span className={`absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-white ${dot}`} />
          </div>
          <div className="flex-1 min-w-0">
            {team && <p className="text-[9px] font-bold uppercase tracking-[0.18em] truncate" style={{ color: st.fg }}>{team.name}</p>}
            <h4 className="text-[14px] font-black uppercase tracking-tight text-slate-900 leading-tight truncate mt-0.5">{ev.title}</h4>
            <div className="flex items-center gap-3 text-slate-400 mt-1">
              <span className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0"><Icons.Clock size={10} />{ev.time}</span>
              {ev.location && <span onClick={(e) => { e.stopPropagation(); setWLoc(ev); }} className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.12em] truncate min-w-0 cursor-pointer"><Icons.Pin size={10} className="shrink-0" />{ev.location}</span>}
            </div>
          </div>
          <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} style={{ borderColor: st.fg + '55', color: st.fg }}><Icons.ChevronDown size={14} /></div>
        </button>
        {open && (
          <div className="px-3 pb-3 pt-1 border-t border-slate-100 grid grid-cols-2 gap-2 anim-expand">
            <button onClick={() => { onRsvp(ev.id, 'going'); setOpenId(null); }} className={`h-9 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-1.5 ${ev.rsvp === 'going' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-emerald-50 text-emerald-600'}`}>{ev.rsvp === 'going' && <Icons.Check size={12} stroke={3} />}I&rsquo;m Going</button>
            <button onClick={() => { onRsvp(ev.id, 'absent'); setOpenId(null); }} className={`h-9 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-1.5 ${ev.rsvp === 'absent' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' : 'bg-rose-50 text-rose-500'}`}>{ev.rsvp === 'absent' && <Icons.Check size={12} stroke={3} />}Can&rsquo;t Make It</button>
          </div>
        )}
      </div>
    );
  };
  const Section = ({ label, list, color, dot }) => list.length > 0 && (
    <div className="space-y-2">
      <div className="flex items-center gap-2 px-1">
        <span className={`w-2 h-2 rounded-full ${dot}`} />
        <h5 className={`text-[10px] font-black uppercase tracking-widest ${color}`}>{label}</h5>
        <span className={`text-[10px] font-black ${color}`}>{list.length}</span>
      </div>
      <div className="space-y-2">{list.map(ev => <Row key={ev.id} ev={ev} />)}</div>
    </div>
  );
  return (
    <Modal title="This Week" onClose={onClose}>
      <div className="space-y-5">
        {events.length === 0 && <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest py-8">No events this week</p>}
        <Section label="Not Replied" list={notReplied} color="text-red-500" dot="bg-red-500" />
        <Section label="Going" list={going} color="text-emerald-600" dot="bg-emerald-500" />
        <Section label="Not Going" list={out} color="text-rose-500" dot="bg-rose-500" />
      </div>
      {wLoc && <LocationModal ev={wLoc} onClose={() => setWLoc(null)} />}
    </Modal>
  );
}

// ---- Broadcast composer modal ----
function BroadcastModal({ onClose, onToast, onCreateAnn }) {
  const [mode, setMode] = React.useState('teams');
  const [sendTo, setSendTo] = React.useState('all');
  const [dmSearch, setDmSearch] = React.useState('');
  const [dmSel, setDmSel] = React.useState([]);
  const [dmOpen, setDmOpen] = React.useState(false);
  const directRoster = React.useMemo(() => {
    const out = [];
    const seen = new Set();
    TEAMS.forEach(t => {
      teamPlayers(t.id).forEach(p => {
        const key = p.name;
        if (seen.has(key)) return;
        seen.add(key);
        out.push({ name: p.name, role: p.role && p.role !== 'Player' ? p.role : p.pos, teamName: t.name });
      });
      const mgr = `${t.name.split(' ')[0]} Manager`;
      if (!seen.has(mgr)) { seen.add(mgr); out.push({ name: mgr, role: 'Manager', teamName: t.name }); }
    });
    return out;
  }, []);
  const [title, setTitle] = React.useState('');
  const [teamSel, setTeamSel] = React.useState([]); // empty = all teams
  const [teamOpen, setTeamOpen] = React.useState(false);
  const isAllTeams = teamSel.length === 0 || teamSel.length === TEAMS.length;
  const toggleTeam = (id) => setTeamSel(prev => {
    const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
    return next.length === TEAMS.length ? [] : next;
  });
  const [msg, setMsg] = React.useState('');
  const [urgent, setUrgent] = React.useState(false);
  const send = () => {
    if (!title.trim() || !msg.trim()) { onToast('Add a title and message'); return; }
    if (onCreateAnn && mode === 'teams') {
      const tName = isAllTeams ? 'All Teams' : teamSel.map(id => (TEAMS.find(t => t.id === id) || {}).name).filter(Boolean).join(', ');
      onCreateAnn({ title: title.trim(), content: msg.trim(), urgent, teamName: tName });
    }
    onToast(urgent ? 'Urgent announcement sent \u2713' : 'Announcement sent \u2713', 'info'); onClose();
  };
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
        {/* Navy energy header */}
        <div className="relative px-5 pt-6 pb-7 text-white overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true">
            <defs><radialGradient id="bcHdrGrad" cx="0.9" cy="0" r="0.95"><stop offset="0" stopColor="#2f6bff" stopOpacity="0.85" /><stop offset="1" stopColor="#2f6bff" stopOpacity="0" /></radialGradient></defs>
            <rect width="360" height="120" fill="#0a004f" />
            <rect width="360" height="120" fill="url(#bcHdrGrad)" opacity="0.5" />
          </svg>
          <div className="relative flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.2)' }}><Icons.Megaphone size={22} /></div>
            <h3 className="flex-1 text-xl font-black uppercase italic tracking-tight leading-none">New Announcement</h3>
            <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.12)' }}><Icons.X size={18} /></button>
          </div>
          <div className="absolute left-0 right-0 bottom-0 h-[3px]" style={{ background: '#2f6bff' }} />
        </div>
        {/* Body */}
        <div className="p-5">
          {/* Teams / Direct toggle */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button onClick={() => setMode('teams')} className={`h-12 rounded-2xl flex items-center justify-center gap-2 text-[12px] font-black uppercase tracking-widest transition-all ${mode === 'teams' ? 'text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`} style={mode === 'teams' ? { background: '#2f6bff', boxShadow: '0 8px 18px -8px rgba(47,107,255,0.7)' } : undefined}><Icons.Users size={16} />{TEAMS.length > 1 ? 'Teams' : 'Team'}</button>
            <button onClick={() => setMode('direct')} className={`h-12 rounded-2xl flex items-center justify-center gap-2 text-[12px] font-black uppercase tracking-widest transition-all ${mode === 'direct' ? 'text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`} style={mode === 'direct' ? { background: '#2f6bff', boxShadow: '0 8px 18px -8px rgba(47,107,255,0.7)' } : undefined}><Icons.Message size={16} />Direct</button>
          </div>
          {/* Team selector (only when multiple teams + teams mode) */}
          {mode === 'teams' && TEAMS.length > 1 && (
            <div className="mb-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Send To</p>
              <div className="relative">
                <button onClick={() => setTeamOpen(o => !o)} className={`w-full h-12 px-4 rounded-2xl flex items-center gap-2 transition-all ${teamOpen ? 'bg-slate-100 ring-2 ring-primary/20' : 'bg-slate-50'}`}>
                  {isAllTeams ? (
                    <span className="text-[13px] font-black uppercase tracking-widest text-slate-900">All Teams</span>
                  ) : (
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      {teamSel.map(id => {
                        const t = TEAMS.find(x => x.id === id); if (!t) return null;
                        return (
                          <span key={id} className="h-7 pl-2 pr-2.5 rounded-full bg-white shadow-sm flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-slate-700">
                            <span className="w-2 h-2 rounded-full" style={{ background: t.color }} />{initials(t.name)}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <Icons.ChevronDown size={18} className={`ml-auto shrink-0 text-slate-400 transition-transform ${teamOpen ? 'rotate-180' : ''}`} />
                </button>
                {teamOpen && (
                  <>
                    <div className="fixed inset-0 z-[71]" onClick={() => setTeamOpen(false)} />
                    <div className="absolute z-[72] top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl ring-1 ring-slate-100 p-1.5 anim-fade max-h-60 overflow-y-auto no-scrollbar">
                      <button onClick={() => { setTeamSel([]); setTeamOpen(false); }} className={`w-full flex items-center gap-3 px-3 h-11 rounded-xl transition-all text-left ${isAllTeams ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-700'}`}>
                        <span className="flex-1 text-[12px] font-black uppercase tracking-widest">All Teams</span>
                        {isAllTeams && <Icons.Check size={15} stroke={3} />}
                      </button>
                      <div className="h-px bg-slate-100 my-1 mx-2" />
                      {TEAMS.map(t => {
                        const on = teamSel.includes(t.id);
                        return (
                          <button key={t.id} onClick={() => toggleTeam(t.id)} className="w-full flex items-center gap-3 px-3 h-11 rounded-xl hover:bg-slate-50 transition-all text-left">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: t.color }} />
                            <span className="flex-1 text-[12px] font-black uppercase tracking-widest text-slate-700 truncate">{t.name}</span>
                            <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all ${on ? 'bg-primary text-white' : 'border-2 border-slate-200'}`}>{on && <Icons.Check size={12} stroke={3} />}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          {/* Direct recipient picker (any member or manager across teams) */}
          {mode === 'direct' && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Send To</p>
                {dmSel.length > 0 && <span className="text-[10px] font-black text-primary uppercase tracking-widest">{dmSel.length} selected</span>}
              </div>
              <div className="relative">
                <button onClick={() => setDmOpen(o => !o)} className={`w-full min-h-12 py-2 px-4 rounded-2xl flex items-center gap-2 transition-all ${dmOpen ? 'bg-slate-100 ring-2 ring-primary/20' : 'bg-slate-50'}`}>
                  {dmSel.length === 0 ? (
                    <span className="text-[13px] font-bold text-slate-400">Select recipients</span>
                  ) : (
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      {dmSel.map(n => (
                        <span key={n} onClick={(e) => { e.stopPropagation(); setDmSel(prev => prev.filter(x => x !== n)); }} className="h-7 pl-2 pr-1.5 rounded-full bg-white shadow-sm flex items-center gap-1 text-[11px] font-black text-slate-700">
                          {n}<Icons.X size={12} className="text-slate-400" />
                        </span>
                      ))}
                    </div>
                  )}
                  <Icons.ChevronDown size={18} className={`ml-auto shrink-0 text-slate-400 transition-transform ${dmOpen ? 'rotate-180' : ''}`} />
                </button>
                {dmOpen && (
                  <>
                    <div className="fixed inset-0 z-[71]" onClick={() => setDmOpen(false)} />
                    <div className="absolute z-[72] top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl ring-1 ring-slate-100 p-2 anim-fade">
                      <div className="relative mb-1.5">
                        <Icons.Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={dmSearch} onChange={(e) => setDmSearch(e.target.value)} autoFocus placeholder="Search members" className="w-full h-11 bg-slate-50 rounded-xl pl-10 pr-4 text-base font-bold text-slate-700 placeholder:text-slate-400 placeholder:font-medium outline-none focus:ring-2 focus:ring-primary/20" style={{ fontSize: 16 }} />
                      </div>
                      <div className="max-h-56 overflow-y-auto no-scrollbar space-y-1">
                        {directRoster.filter(p => p.name.toLowerCase().includes(dmSearch.toLowerCase())).map(p => {
                          const on = dmSel.includes(p.name);
                          return (
                            <button key={p.name + p.teamName} onClick={() => setDmSel(prev => on ? prev.filter(x => x !== p.name) : [...prev, p.name])} className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all text-left ${on ? 'bg-primary/5 ring-1 ring-primary/30' : 'hover:bg-slate-50'}`}>
                              <Av name={p.name} size={36} rounded="rounded-xl" />
                              <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-black text-slate-900 truncate">{p.name}</p>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">{p.role} · {p.teamName}</p>
                              </div>
                              <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all ${on ? 'bg-primary text-white' : 'border-2 border-slate-200'}`}>{on && <Icons.Check size={12} stroke={3} />}</div>
                            </button>
                          );
                        })}
                        {directRoster.filter(p => p.name.toLowerCase().includes(dmSearch.toLowerCase())).length === 0 && (
                          <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest py-4">No matches</p>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          {/* Title */}
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" maxLength={100} className="w-full h-14 bg-slate-50 rounded-2xl px-4 text-base font-bold text-slate-800 placeholder:text-slate-400 placeholder:font-bold outline-none focus:ring-2 focus:ring-primary/20 mb-4" style={{ fontSize: 16, borderLeft: '3px solid #2f6bff' }} />
          {/* Message */}
          <div className="mb-4">
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} maxLength={1000} placeholder="Message"
              className="w-full bg-slate-50 rounded-2xl p-4 text-base font-medium text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/20 resize-none" style={{ fontSize: 16, borderLeft: '3px solid #2f6bff' }} />
          </div>
          {/* Mark as urgent */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Icons.Bell size={18} className={urgent ? 'text-red-500' : 'text-slate-400'} />
              <span className={`text-[12px] font-black uppercase tracking-widest ${urgent ? 'text-red-500' : 'text-slate-700'}`}>Mark as Urgent</span>
            </div>
            <button onClick={() => setUrgent(!urgent)} className={`w-12 h-6 rounded-full transition-colors relative shrink-0 ${urgent ? 'bg-red-500' : 'bg-slate-200'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${urgent ? 'left-[26px]' : 'left-0.5'}`} />
            </button>
          </div>
          {/* Send CTA */}
          <button onClick={send} className="w-full mt-5 flex items-center justify-center gap-2 rounded-2xl text-white text-[13px] font-black uppercase tracking-widest italic active:scale-[0.99] transition-all" style={{ height: 52, background: '#0a004f' }}><Icons.Send size={18} />Send Announcement</button>
        </div>
      </div>
    </div>
  );
}

// ---- Attendance detail modal (going / absent / no-response) ----
function AttendanceModal({ team, onClose, onToast }) {
  const players = teamPlayers(team.id);
  const mainEvent = EVENTS.find(e => e.team === team.id) || EVENTS[0];
  const live = window.__vaulteAbsences || [];
  const liveNames = new Set(live.map(a => a.name));
  const base = players.filter(p => !liveNames.has(p.name));
  const absentList = [...live.map(a => ({ name: a.name, pos: a.pos, reason: a.reason })), ...base.filter(p => p.status === 'absent')];
  const groups = [
    ['Going', base.filter(p => p.status === 'going'), 'emerald', 'Check'],
    ['Absent', absentList, 'rose', 'X'],
    ['No Response', base.filter(p => p.status === 'pending'), 'slate', null],
  ];
  return (
    <Modal title="Team Attendance" onClose={onClose}
      footer={<PBtn onClick={() => { onToast('Reminder sent to pending players \u2713', 'info'); onClose(); }}><Icons.Bell size={16} />Send Reminder</PBtn>}>
      <div className="flex items-center gap-3 mb-5">
        <Cr team={team} size={44} rounded="rounded-xl" />
        <div className="min-w-0">
          <h4 className="text-sm font-black uppercase italic tracking-tight text-slate-900">{team.name}</h4>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] truncate">{fmtSubtitle(mainEvent)}</p>
        </div>
      </div>
      <div className="space-y-4">
        {groups.map(([label, list, color, icon]) => {
          const I = icon ? Icons[icon] : null;
          return (
            <div key={label} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h5 className={`text-[10px] font-black text-${color === 'slate' ? 'slate-400' : color + '-600'} uppercase tracking-widest`}>{label} ({list.length})</h5>
                <div className={`h-px flex-1 bg-${color === 'slate' ? 'slate-200' : color + '-100'} ml-4`} />
              </div>
              <div className="grid gap-2">
                {list.map(p => (
                  <div key={p.name} className={`w-full flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm min-h-[56px] ${color === 'slate' ? 'border border-dashed border-slate-200 opacity-60' : `border border-${color}-400`}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-${color === 'slate' ? 'slate-50 text-slate-300 text-[10px] font-black' : color + '-50 text-' + color + '-500'}`}>{I ? <I size={16} stroke={3} /> : '?'}</div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-black italic ${color === 'slate' ? 'text-slate-400' : 'text-slate-900'}`}>{p.name}</p>
                      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-none mt-1">{p.pos}</p>
                      {p.reason && <p className="text-[10px] font-medium italic text-rose-500 mt-1 leading-snug">"{p.reason}"</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

function LocationModal({ ev, onClose }) {
  return (
    <Modal title="Location" onClose={onClose} footer={<PBtn onClick={onClose}><Icons.ArrowRight size={16} />Get Directions</PBtn>}>
      <div className="h-40 rounded-2xl overflow-hidden relative mb-4" style={{ background: 'repeating-linear-gradient(45deg,#eef2f7,#eef2f7 12px,#e9eef5 12px,#e9eef5 24px)' }}>
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg"><Icons.Pin size={20} className="text-white" /></div>
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">map preview</span>
        </div>
      </div>
      <h4 className="text-sm font-bold text-slate-900">{ev.location}</h4>
      <p className="text-[11px] font-medium text-slate-400 mt-1">Tap below to open in your maps app.</p>
    </Modal>
  );
}

function EditAnnouncementModal({ a, onClose, onSave }) {
  const [title, setTitle] = React.useState(a.title);
  const [content, setContent] = React.useState(a.content);
  const [urgent, setUrgent] = React.useState(!!a.urgent);
  return (
    <Modal title="Edit Announcement" onClose={onClose}
      footer={<PBtn onClick={() => { if (!title.trim() || !content.trim()) return; onSave({ title: title.trim(), content: content.trim(), urgent }); }}><Icons.Check size={16} stroke={3} />Save Changes</PBtn>}>
      <HFL>Title</HFL>
      <HInput value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Announcement title" maxLength={100} className="mb-4 h-12" />
      <HFL>Message</HFL>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={4} maxLength={1000} placeholder="Write your message…"
        className="w-full bg-slate-50 rounded-2xl border border-slate-100 p-3 text-sm font-medium text-slate-700 placeholder:text-slate-300 focus:outline-none resize-none mb-4" style={{ fontSize: 16 }} />
      <button onClick={() => setUrgent(u => !u)} className="w-full flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
        <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-700"><Icons.Bell size={14} className={urgent ? 'text-red-500' : 'text-slate-400'} />Mark as Urgent</span>
        <span className={`w-11 h-6 rounded-full transition-colors relative ${urgent ? 'bg-red-500' : 'bg-slate-200'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${urgent ? 'left-[22px]' : 'left-0.5'}`} /></span>
      </button>
    </Modal>
  );
}

function HomeScreen({ role, events, onRsvp, announcements, onProfile, onToast, onDelete, onEditAnn, onCreateAnn, onTab, onNewEvent }) {
  const [date, setDate] = React.useState(() => new Date(2026, 5, 2));
  const [seeAll, setSeeAll] = React.useState(false);
  const [manage, setManage] = React.useState(false);
  const [editAnn, setEditAnn] = React.useState(null);
  const [delAnn, setDelAnn] = React.useState(null);
  const [att, setAtt] = React.useState(null);
  const [loc, setLoc] = React.useState(null);
  const [bc, setBc] = React.useState(false);
  const [thisWeek, setThisWeek] = React.useState(false);
  const [annView, setAnnView] = React.useState(null);
  const isCoach = role === 'coach';
  const shiftDay = (n) => setDate(prev => { const d = new Date(prev); d.setDate(d.getDate() + n); return d; });
  const dateKey = `2026-06-${String(date.getDate()).padStart(2, '0')}`;
  const dayEvents = events.filter(e => e.date === dateKey);
  const stats = {
    going: events.filter(e => e.rsvp === 'going').length,
    absent: events.filter(e => e.rsvp === 'absent').length,
    tbd: events.filter(e => !e.rsvp).length,
  };
  const visibleAnn = announcements.slice(0, 3);
  const attendanceTeams = TEAMS.slice(0, 2).map(t => ({ team: t, mainEvent: events.find(e => e.team === t.id) }));

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader title="Home" subtitle="Dashboard" right={(
        <button onClick={onProfile} className="px-4 py-2 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center gap-2 active:scale-95 transition-all">
          <Icons.User size={14} className="text-white" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">My Profile</span>
        </button>
      )} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="space-y-4 pt-4">
          <DayCard date={date} dayEvents={dayEvents} onPrev={() => shiftDay(-1)} onNext={() => shiftDay(1)}
            onRsvp={onRsvp} onLocation={setLoc} canAdd={role === 'coach' || role === 'club'} onAdd={() => onTab && onTab('schedule')} />

          <QuickActions role={role} stats={stats} weekEvents={events}
            onBroadcast={() => setBc(true)} onAddEvent={() => onNewEvent ? onNewEvent() : (onTab && onTab('schedule'))} onEvents={() => onTab && onTab('schedule')} onThisWeek={() => setThisWeek(true)} onRemind={() => onToast('Reminder sent to pending players \u2713', 'info')} />

          {/* Announcements */}
          <div className="space-y-3 px-4">
            <Shell.SectionBar label="Announcements" count={announcements.length} action={(role === 'coach' || role === 'club') && announcements.length > 0 ? (
              <button onClick={() => setManage(true)} className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 active:scale-90 transition-all"><Icons.Edit size={13} /></button>
            ) : null} />
            <div className="space-y-3">
              {announcements.length === 0 ? (
                <div className="p-8 text-center bg-white rounded-2xl border-2 border-dashed border-slate-100">
                  <Icons.Bell size={32} className="text-slate-200 mx-auto mb-2" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No announcements yet</p>
                </div>
              ) : (
                <>
                  {visibleAnn.map(a => <HomeAnnouncementCard key={a.id} a={a} canDelete={a.own} onDelete={onDelete} onOpen={setAnnView} />)}
                  {announcements.length > 3 && (
                    <button onClick={() => setSeeAll(true)} className="w-full py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors flex items-center justify-center gap-1.5">
                      <Icons.ChevronDown size={14} />See {announcements.length - 3} More
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Team Attendance (coach only) */}
          {isCoach && (
            <div className="space-y-3 px-4">
              <Shell.SectionBar label="Team Attendance" count={attendanceTeams.length} />
              {attendanceTeams.map(({ team, mainEvent }) => <AttendanceSummaryCard key={team.id} team={team} mainEvent={mainEvent} onTap={() => setAtt(team)} />)}
            </div>
          )}
        </div>
      </div>

      {seeAll && (
        <Modal title="Announcements" onClose={() => setSeeAll(false)}>
          <div className="space-y-3">
            {announcements.map(a => <HomeAnnouncementCard key={a.id} a={a} canDelete={a.own} onDelete={onDelete} onOpen={setAnnView} />)}
          </div>
        </Modal>
      )}

      {manage && (
        <Modal title="Manage Announcements" onClose={() => setManage(false)}>
          <div className="space-y-2.5">
            {announcements.map(a => (
              <div key={a.id} className={`bg-white rounded-2xl border ${a.urgent ? 'border-red-200' : 'border-slate-100'} p-3`}>
                <p className="text-[8px] font-black uppercase tracking-widest text-primary mb-0.5">{a.teamName}</p>
                <p className="text-[12px] font-black uppercase text-slate-900 leading-tight">{a.title}</p>
                <p className="text-[11px] font-medium text-slate-500 leading-snug mt-0.5 line-clamp-2">{a.content}</p>
                <div className="flex gap-3 mt-3">
                  <button onClick={() => setEditAnn(a)} className="flex-1 h-10 rounded-xl border border-slate-200 hover:border-primary/40 flex items-center justify-center text-slate-500 hover:text-primary active:scale-95 transition-all"><Icons.Edit size={15} /></button>
                  <button onClick={() => setDelAnn(a)} className="flex-1 h-10 rounded-xl border border-red-200 hover:border-red-300 flex items-center justify-center text-red-400 active:scale-95 transition-all"><Icons.Trash size={15} /></button>
                </div>
              </div>
            ))}
            {announcements.length === 0 && <p className="text-center text-[11px] font-medium text-slate-400 py-8">No announcements left</p>}
          </div>
        </Modal>
      )}

      {delAnn && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-xs p-6 text-center anim-modal">
            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><Icons.Trash size={24} className="text-red-500" /></div>
            <h3 className="text-base font-black text-slate-900">Delete announcement?</h3>
            <p className="text-[12px] font-medium text-slate-500 mt-1.5 mb-5">Are you sure you want to delete “{delAnn.title}”? This can't be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDelAnn(null)} className="flex-1 h-11 rounded-2xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
              <button onClick={() => { onDelete(delAnn); setDelAnn(null); onToast('Announcement deleted', 'info'); }} className="flex-1 h-11 rounded-2xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}

      {editAnn && (
        <EditAnnouncementModal a={editAnn} onClose={() => setEditAnn(null)} onSave={(patch) => { onEditAnn && onEditAnn(editAnn.id, patch); setEditAnn(null); onToast('Announcement updated \u2713', 'info'); }} />
      )}
      {att && <AttendanceModal team={att} onClose={() => setAtt(null)} onToast={onToast} />}
      {loc && <LocationModal ev={loc} onClose={() => setLoc(null)} />}
      {bc && <BroadcastModal onClose={() => setBc(false)} onToast={onToast} onCreateAnn={onCreateAnn} />}
      {thisWeek && <ThisWeekModal events={events} onRsvp={onRsvp} onClose={() => setThisWeek(false)} />}
      {annView && <AnnouncementModal a={annView} onClose={() => setAnnView(null)} />}
    </div>
  );
}

// ---- Supporter Home ----
function SupporterHome({ events, onRsvp, announcements, onProfile, onToast, onDelete, onTab }) {
  const [seeAll, setSeeAll] = React.useState(false);
  const [loc, setLoc] = React.useState(null);
  const [thisWeek, setThisWeek] = React.useState(false);
  const [annView, setAnnView] = React.useState(null);
  const [date, setDate] = React.useState(() => new Date(2026, 5, 2));
  const shiftDay = (n) => setDate(prev => { const d = new Date(prev); d.setDate(d.getDate() + n); return d; });
  const dateKey = `2026-06-${String(date.getDate()).padStart(2, '0')}`;
  const dayEvents = events.filter(e => e.date === dateKey);
  const stats = { going: events.filter(e => e.rsvp === 'going').length, absent: events.filter(e => e.rsvp === 'absent').length, tbd: events.filter(e => !e.rsvp).length };

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader title="Rachel" subtitle="Welcome back" right={(
        <button onClick={onProfile} className="px-4 py-2 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center gap-2 active:scale-95 transition-all">
          <Icons.User size={14} className="text-white" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">My Profile</span>
        </button>
      )} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="space-y-4 pt-4">
          {/* My Player */}
          <div className="px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center gap-3">
              <Av name="Sam O'Connor" size={52} rounded="rounded-2xl" />
              <div className="flex-1">
                <h4 className="text-sm font-black uppercase italic tracking-tight text-slate-900">Sam O&rsquo;Connor</h4>
                <p className="text-[11px] font-medium text-slate-500 mt-0.5">Kingsford United</p>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Age 17</span>
              </div>
              <Cr team={TEAMS[0]} size={40} />
            </div>
          </div>

          <DayCard date={date} dayEvents={dayEvents} onPrev={() => shiftDay(-1)} onNext={() => shiftDay(1)}
            onRsvp={onRsvp} onLocation={setLoc} canAdd={false} onAdd={() => {}} />

          <QuickActions role="supporter" stats={stats} weekEvents={events} onEvents={() => onTab && onTab('schedule')} onBroadcast={() => {}} onAddEvent={() => {}} onThisWeek={() => setThisWeek(true)} onRemind={() => setThisWeek(true)} />

          <div className="space-y-3 px-4">
            <Shell.SectionBar label="Announcements" count={announcements.length} />
            <div className="space-y-3">
              {announcements.slice(0, 3).map(a => <HomeAnnouncementCard key={a.id} a={{ ...a, own: false }} canDelete={false} onDelete={() => {}} onOpen={setAnnView} />)}
              {announcements.length > 3 && (
                <button onClick={() => setSeeAll(true)} className="w-full py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors flex items-center justify-center gap-1.5">
                  <Icons.ChevronDown size={14} />See {announcements.length - 3} More
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {seeAll && <Modal title="Announcements" onClose={() => setSeeAll(false)}><div className="space-y-3">{announcements.map(a => <HomeAnnouncementCard key={a.id} a={{ ...a, own: false }} canDelete={false} onDelete={() => {}} onOpen={setAnnView} />)}</div></Modal>}
      {loc && <LocationModal ev={loc} onClose={() => setLoc(null)} />}
      {thisWeek && <ThisWeekModal events={events} onRsvp={onRsvp} onClose={() => setThisWeek(false)} />}
      {annView && <AnnouncementModal a={annView} onClose={() => setAnnView(null)} />}
    </div>
  );
}

window.HomeScreen = HomeScreen;
window.SupporterHome = SupporterHome;
window.AttendanceModal = AttendanceModal;
window.LocationModal = LocationModal;
window.HomeAnnouncementCard = HomeAnnouncementCard;
window.AnnouncementModal = AnnouncementModal;
window.NewAnnouncementsModal = NewAnnouncementsModal;
window.EditAnnouncementModal = EditAnnouncementModal;
