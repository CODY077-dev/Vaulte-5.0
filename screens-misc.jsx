// ============ Schedule, Games, Chat, Profile ============
const { PageHeader: MPH } = Cards;
const { Modal: MM, Avatar: MAv, Crest: MCr, PrimaryBtn: MPBtn, SecondaryBtn: MSBtn, PillBtn: MPill, IconBtn: MIBtn, RoleBadge: MRole, Input: MInput, FieldLabel: MFL, EVENT_STYLE: MES, Empty: MEmpty } = UI;

// ---------- SCHEDULE ----------
// ---- Schedule type styling (from repo) ----
const SCH_TILE = {
  match:    ['bg-red-50', 'text-red-500', 'Trophy'],
  game:     ['bg-red-50', 'text-red-500', 'Trophy'],
  training: ['bg-blue-50', 'text-blue-500', 'Activity'],
  meeting:  ['bg-orange-50', 'text-orange-500', 'Users'],
  event:    ['bg-purple-50', 'text-purple-500', 'PartyPopper'],
  custom:   ['bg-amber-50', 'text-amber-500', 'Edit'],
  testing:  ['bg-teal-50', 'text-teal-500', 'Clipboard'],
};
const SCH_ACCENT = {
  match: '#ef4444', game: '#ef4444', training: '#2563eb',
  meeting: '#f97316', event: '#a855f7', custom: '#f59e0b', testing: '#14b8a6',
};
const schAccent = (t) => SCH_ACCENT[t] || SCH_ACCENT.event;
const SCH_CHIP = {
  match: ['bg-red-100', 'text-red-500'], game: ['bg-red-100', 'text-red-500'],
  training: ['bg-blue-100', 'text-blue-600'], meeting: ['bg-orange-100', 'text-orange-600'],
  event: ['bg-purple-100', 'text-purple-500'], custom: ['bg-amber-100', 'text-amber-600'],
  testing: ['bg-teal-100', 'text-teal-600'],
};
const schNorm = (t) => (t === 'game' ? 'match' : (t || 'event'));
const schKey = (d) => `2026-06-${String(d).padStart(2, '0')}`;
const schFmtDate = (ds) => new Date(ds + 'T00:00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });

function WeekDayCard({ wd, selected, dayEvents, small, onClick }) {
  const counts = {};
  dayEvents.forEach(e => { const t = schNorm(e.type); counts[t] = (counts[t] || 0) + 1; });
  const entries = Object.entries(counts);
  return (
    <button onClick={onClick}
      className={`${small ? 'p-3 rounded-[1.5rem]' : 'p-4 rounded-[2rem]'} text-left transition-all active:scale-95 border-2 ${selected ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'bg-slate-50 border-transparent'}`}>
      <div className="flex justify-between items-start mb-2">
        <span className={`${small ? 'text-[8px]' : 'text-[10px]'} font-black uppercase tracking-widest ${selected ? 'text-white' : 'text-slate-900'}`}>{wd.label}</span>
        <span className={`${small ? 'text-xs' : 'text-sm'} font-black italic ${selected ? 'text-white' : 'text-slate-900'}`}>{wd.day}</span>
      </div>
      <div className="flex flex-wrap gap-1 mt-1">
        {entries.length ? entries.map(([t, c]) => {
          const [bg, text] = SCH_CHIP[t] || SCH_CHIP.event;
          return <span key={t} className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[9px] font-black ring-1 ring-white/60 ${selected ? 'bg-white ' + text : bg + ' ' + text}`}>{c}</span>;
        }) : <span className={`${small ? 'text-[8px]' : 'text-[9px]'} font-bold italic ${selected ? 'text-white/40' : 'text-slate-300'}`}>No events</span>}
      </div>
    </button>
  );
}

function NavySheet({ title, sub, onClose, action, children }) {
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-[86%] flex flex-col bg-white rounded-[26px] shadow-2xl overflow-hidden anim-modal-solid">
        <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '14px 16px 16px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute pointer-events-none" style={{ top: -70, right: -40, width: 210, height: 210, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">{title}</h3>
              {sub && <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-2" style={{ color: '#9db4ff' }}>{sub}</p>}
            </div>
            {action}
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={15} /></button>
          </div>
        </div>
        <div className="p-4 overflow-y-auto flex-1 no-scrollbar">{children}</div>
      </div>
    </div>
  );
}

function ScheduleEventCard({ ev, expanded, onToggle, onRsvp, onLocation, onViewAll, canRsvp, canDelete, onDelete }) {
  const [bg, text, icon] = SCH_TILE[ev.type] || SCH_TILE.event;
  const I = Icons[icon];
  const accent = schAccent(ev.type);
  const label = schNorm(ev.type) === 'match' ? 'Match' : ev.type;
  const team = TEAMS.find(t => t.id === ev.team);
  const going = team ? team.going : 0, absent = team ? team.absent : 0;
  const dotColor = ev.rsvp === 'going' ? '#10b981' : ev.rsvp === 'absent' ? '#f43f5e' : null;
  const bbi = (typeof BUILD_BLOCKS !== 'undefined' && BUILD_BLOCKS.on && ['training', 'testing'].includes(schNorm(ev.type))) ? bbWeekIndex(ev.date) : -1;
  return (
    <div className="bg-white rounded-3xl overflow-hidden transition-all" style={{ border: '1.5px solid #0a004f' }}>
      <button onClick={onToggle} className="w-full p-2.5 flex items-center gap-3 text-left hover:bg-slate-50/50 transition-colors">
        <div className="relative w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center shrink-0" style={{ borderColor: accent, color: accent }}>
          <I size={19} />
          <span className="text-[7px] font-black uppercase tracking-[0.08em] leading-none mt-0.5">{label}</span>
          {dotColor && <span className="absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ background: dotColor }} />}
        </div>
        <div className="flex-1 min-w-0">
          {team && <span className="text-[9px] font-bold uppercase tracking-[0.18em] truncate block" style={{ color: accent }}>{team.name}</span>}
          <p className="text-[14px] font-black text-slate-900 uppercase tracking-tight leading-tight mt-0.5 truncate">{ev.title}</p>
          <div className="flex items-center gap-3 text-slate-400 mt-1">
            <span className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0"><Icons.Clock size={10} />{ev.time}</span>
            <span className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.14em] whitespace-nowrap shrink-0">{schFmtDate(ev.date)}</span>
          </div>
        </div>
        {bbi >= 0 && <span className="text-[8px] font-black uppercase tracking-[0.12em] rounded-full px-2.5 py-1.5 whitespace-nowrap shrink-0" style={{ color: '#4f63c4', background: '#eef2fe' }}>{BUILD_BLOCKS.blocks[bbi][0]}</span>}
        <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`} style={{ borderColor: accent + '55', color: accent }}><Icons.ChevronDown size={14} /></div>
      </button>
      {expanded && (
        <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-3 anim-expand">
          {ev.location && (
            <button onClick={() => onLocation(ev)} className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-colors pt-2.5">
              <Icons.Pin size={12} className="shrink-0" /><span className="text-[10px] font-bold uppercase tracking-[0.14em] truncate">{ev.location}</span>
            </button>
          )}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.18em]">
              <span className="text-emerald-600 flex items-center gap-1"><Icons.Check size={9} stroke={3} />{going} Going</span>
              {absent > 0 && <span className="text-rose-500">· {absent} Out</span>}
            </div>
            <button onClick={() => onViewAll(ev)} className="h-7 px-3 rounded-full border border-slate-200 bg-white text-slate-500 text-[8px] font-black uppercase tracking-widest hover:bg-slate-50 active:scale-95 transition-all">View All</button>
          </div>
          {canRsvp && (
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
          )}
          {canDelete && (
            <button onClick={() => onDelete && onDelete(ev)} className="w-full h-9 rounded-xl border border-red-200 bg-red-50/50 text-red-500 text-[9px] font-black uppercase tracking-widest hover:bg-red-50 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"><Icons.Trash size={13} />Delete Event</button>
          )}
        </div>
      )}
    </div>
  );
}

function ScheduleScreen({ role, events, onRsvp, onAddEvent, onDeleteEvent, onProfile, onToast, autoCreate, onAutoCreateDone, onBack, headerTitle }) {
  const [view, setView] = React.useState('week');
  const [month, setMonth] = React.useState(5);
  const [year, setYear] = React.useState(2026);
  const [monthPicker, setMonthPicker] = React.useState(false);
  const [selDate, setSelDate] = React.useState(2);
  const [expandedId, setExpandedId] = React.useState(null);
  const [add, setAdd] = React.useState(false);
  const [loc, setLoc] = React.useState(null);
  const [att, setAtt] = React.useState(null);
  const [testEv, setTestEv] = React.useState(null);
  React.useEffect(() => { if (autoCreate) { setAdd(true); onAutoCreateDone && onAutoCreateDone(); } }, [autoCreate]);
  const canAdd = role === 'coach' || role === 'club';
  const AttModal = window.AttendanceModal;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const keyFor = (d) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const WD_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const weekDays = Array.from({ length: 7 }, (_, i) => { const d = new Date(year, month, 1 + i); return { day: d.getDate(), month: d.getMonth(), year: d.getFullYear(), label: WD_LABELS[d.getDay()] }; });
  const dayEventsFor = (d) => events.filter(e => e.date === keyFor(d));
  const selEvents = dayEventsFor(selDate);
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const today = (month === 5 && year === 2026) ? 2 : -1;
  const pickMonth = (m) => { setMonth(m); setSelDate(1); setExpandedId(null); setMonthPicker(false); };
  const [pendingDel, setPendingDel] = React.useState(null);
  const [bbSheet, setBbSheet] = React.useState(false);

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader
        title={headerTitle || (onBack ? 'Team Schedule' : 'Master Schedule')}
        subtitle={onBack ? null : (role === 'club' ? 'Club-wide event monitoring' : 'All your teams in one place')}
        left={onBack ? (
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white active:scale-90 transition-all shrink-0"><Icons.ChevronLeft size={16} /></button>
        ) : null}
        right={canAdd ? (
          <button onClick={() => setAdd(true)} className="w-9 h-9 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-all shrink-0"><Icons.Plus size={18} className="text-white" /></button>
        ) : null} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="px-4 pt-4">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-primary/25">
            <div className="flex justify-between items-center mb-6">
              <div>
                <button onClick={() => setMonthPicker(true)} className="font-black text-slate-900 uppercase italic text-lg flex items-center gap-1 active:scale-95 transition-all">{MONTHS[month]} {year} <Icons.ChevronDown size={16} /></button>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{view === 'month' ? 'Full Month View' : '7-Day Week View'}</p>
              </div>
              <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
                <button onClick={() => setView('week')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${view === 'week' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Week</button>
                <button onClick={() => setView('month')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${view === 'month' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Month</button>
              </div>
            </div>

            {(() => {
              const bi = bbWeekIndex(keyFor(selDate));
              if (bi < 0) return null;
              const [bname, bphase] = BUILD_BLOCKS.blocks[bi];
              return (
                <button onClick={() => setBbSheet(true)} className="w-full flex items-center gap-3 rounded-[15px] px-3.5 py-2.5 mb-5 text-left active:scale-[0.99] transition-all" style={{ background: '#0a004f' }}>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-black uppercase tracking-[0.13em] text-white truncate">{bname} · {bphase}</span>
                    <span className="block text-[8px] font-extrabold uppercase tracking-[0.13em] mt-1.5" style={{ color: '#9db4ff' }}>{bbRange(bi)} · Week {bi + 1} of {BUILD_BLOCKS.blocks.length}</span>
                  </span>
                  <span className="flex gap-1 ml-auto shrink-0">
                    {BUILD_BLOCKS.blocks.map((_, i) => (
                      <span key={i} className="w-[7px] h-[7px] rounded-full" style={i === bi ? { background: '#fff', boxShadow: '0 0 0 2.5px rgba(47,107,255,0.5)' } : { background: i < bi ? '#2f6bff' : 'rgba(255,255,255,0.24)' }} />
                    ))}
                  </span>
                  <Icons.ChevronRight size={14} style={{ color: '#9db4ff' }} className="shrink-0" />
                </button>
              );
            })()}

            {view === 'month' ? (
              <>
                <div className="grid grid-cols-7 gap-2 mb-3">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="text-[10px] font-black text-slate-400 text-center">{d}</div>)}</div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: firstDayOfWeek }).map((_, i) => <div key={'b' + i} />)}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1; const hasEvent = events.some(e => e.date === keyFor(day));
                    const isSel = selDate === day; const isToday = day === today;
                    return <button key={day} onClick={() => setSelDate(day)} className={`aspect-square rounded-2xl flex flex-col items-center justify-center text-xs font-bold relative transition-all active:scale-90 ${isSel ? 'bg-primary text-white shadow-lg shadow-primary/30' : isToday ? 'bg-primary/10 text-primary' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>{day}{hasEvent && !isSel && <div className="absolute bottom-1.5 w-1 h-1 bg-primary rounded-full" />}</button>;
                  })}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {weekDays.slice(0, 4).map((wd, i) => <WeekDayCard key={i} wd={wd} selected={selDate === wd.day} dayEvents={dayEventsFor(wd.day)} onClick={() => setSelDate(wd.day)} />)}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {weekDays.slice(4, 7).map((wd, i) => <WeekDayCard key={i} wd={wd} small selected={selDate === wd.day} dayEvents={dayEventsFor(wd.day)} onClick={() => setSelDate(wd.day)} />)}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 mt-4">
          <div className="flex items-center justify-between px-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Events for {MONTHS_SHORT[month]} {selDate}</h3>
            <span className="text-[8px] font-bold border border-slate-200 text-slate-900 rounded-full px-2 py-1 uppercase tracking-widest">{selEvents.length} Event{selEvents.length === 1 ? '' : 's'}</span>
          </div>
          <div className="space-y-3 px-4">
            {selEvents.length ? selEvents.map(ev => (
              <ScheduleEventCard key={ev.id} ev={ev} expanded={expandedId === ev.id}
                onToggle={() => ev.type === 'testing' ? setTestEv(ev) : setExpandedId(expandedId === ev.id ? null : ev.id)}
                onRsvp={onRsvp} onLocation={setLoc} onViewAll={(e) => setAtt(TEAMS.find(x => x.id === e.team) || TEAMS[0])} canRsvp={role !== 'club'}
                canDelete={canAdd} onDelete={(e) => setPendingDel(e)} />
            )) : (
              <div className="p-12 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100">
                <Icons.Calendar size={40} className="text-slate-200 mx-auto mb-3" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No events scheduled for this day</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {add && <window.EventSheet mode="create" defaultDay={selDate} onClose={() => setAdd(false)} onToast={onToast} onSave={(ev) => { onAddEvent(ev); setExpandedId(ev.id); }} />}
      {testEv && (role === 'coach' || role === 'club'
        ? <window.CoachTestingSheet onClose={() => setTestEv(null)} onToast={onToast} />
        : <window.AthleteResultSheet onClose={() => setTestEv(null)} onToast={onToast} />)}
      {loc && <LocationModal ev={loc} onClose={() => setLoc(null)} />}
      {att && AttModal && <AttModal team={att} onClose={() => setAtt(null)} onToast={onToast} />}
      {pendingDel && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setPendingDel(null)} />
          <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl p-6 text-center anim-modal">
            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><Icons.Trash size={24} className="text-red-500" /></div>
            <h3 className="text-base font-black text-slate-900 uppercase italic tracking-tight">Delete event?</h3>
            <p className="text-[12px] font-medium text-slate-500 mt-1.5 mb-5">Delete <span className="font-bold text-slate-700">“{pendingDel.title}”</span>? This can&rsquo;t be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setPendingDel(null)} className="flex-1 h-11 rounded-2xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
              <button onClick={() => { onDeleteEvent && onDeleteEvent(pendingDel.id); setExpandedId(null); setPendingDel(null); onToast('Event deleted', 'info'); }} className="flex-1 h-11 rounded-2xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}
      {monthPicker && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setMonthPicker(false)} />
          <div className="relative z-[70] w-full max-w-[300px] bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="px-5 py-4 text-white flex items-center justify-between" style={{ background: '#0a004f' }}>
              <div>
                <h3 className="text-base font-black uppercase italic leading-none">Select Month</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{year}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => setYear(y => y - 1)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 active:scale-90 transition-all"><Icons.ChevronLeft size={16} /></button>
                <button onClick={() => setYear(y => y + 1)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 active:scale-90 transition-all"><Icons.ChevronRight size={16} /></button>
                <button onClick={() => setMonthPicker(false)} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 active:scale-90 transition-all"><Icons.X size={16} /></button>
              </div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-2.5">
              {MONTHS_SHORT.map((m, i) => {
                const on = i === month;
                const isCurrent = i === 5 && year === 2026;
                return <button key={m} onClick={() => pickMonth(i)} className={`h-14 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all active:scale-95 ${on ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'} ${isCurrent ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-white' : ''}`}>{m}</button>;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddEventModal({ onClose, onToast, onCreate, defaultDay = 2 }) {
  const TYPES = [
    ['training', 'Training', 'Activity'],
    ['game', 'Match', 'Trophy'],
    ['meeting', 'Meeting', 'Users'],
    ['event', 'Event', 'PartyPopper'],
    ['custom', 'Custom', 'Edit'],
    ['testing', 'Testing', 'Clipboard'],
  ];
  const [type, setType] = React.useState('training');
  const [title, setTitle] = React.useState('');
  const [day, setDay] = React.useState(defaultDay);
  const [dpOpen, setDpOpen] = React.useState(false);
  const [time, setTime] = React.useState('6:00 PM');
  const [location, setLocation] = React.useState('');
  const [repeat, setRepeat] = React.useState(false);
  const [repeatDays, setRepeatDays] = React.useState([]);
  const [notes, setNotes] = React.useState('');
  const [testCategory, setTestCategory] = React.useState('Fitness');
  const [metrics, setMetrics] = React.useState([{ name: '', value: '', unit: '' }]);
  const updateMetric = (i, k, v) => setMetrics(prev => prev.map((m, j) => j === i ? { ...m, [k]: v } : m));

  const WD = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const dObj = new Date(2026, 5, day);
  const dateFull = dObj.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  const headerDate = new Date(2026, 5, defaultDay).toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric' });

  const create = () => {
    if (!title.trim()) { onToast('Add a title for your event'); return; }
    const evType = type;
    const ev = {
      id: 'e' + Date.now(), type: evType, title: title.trim(),
      time, end: time, date: `2026-06-${String(day).padStart(2, '0')}`,
      dnum: String(day).padStart(2, '0'), day: WD[dObj.getDay()],
      location: location.trim() || 'TBD', team: TEAMS[0].id, rsvp: null, notes: notes.trim(),
    };
    onCreate && onCreate(ev);
    onClose();
    onToast('Event scheduled \u2713', 'info');
  };

  const label = "text-[11px] font-black text-slate-900 uppercase italic tracking-[0.18em] px-1";
  const field = "w-full h-[50px] bg-white border-[1.5px] border-slate-200 rounded-xl px-4 text-sm font-bold text-slate-800 focus:outline-none focus:border-[#2f6bff] focus:ring-[3px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400";
  const firstDow = (new Date(2026, 5, 1).getDay() + 6) % 7; // Monday-first offset

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-[86%] flex flex-col bg-white rounded-[2.5rem] shadow-2xl overflow-hidden anim-modal">
        {/* Dark header */}
        <div className="px-6 py-5 text-white shrink-0 flex items-center justify-between" style={{ background: '#0a004f' }}>
          <div>
            <h3 className="text-2xl font-black uppercase italic tracking-tight leading-none">Create Event</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-2">{headerDate}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-all"><Icons.X size={18} /></button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 overflow-y-auto flex-1 no-scrollbar space-y-4">
          {/* Type */}
          <div className="space-y-2">
            <label className={label}>Event Type</label>
            <div className="grid grid-cols-3 gap-2">
              {TYPES.map(([k, l, ic]) => {
                const I = Icons[ic];
                const on = type === k;
                return (
                  <button key={k} onClick={() => setType(k)} className={`py-3 rounded-xl border-[1.5px] transition-all flex flex-col items-center gap-1 ${on ? 'bg-[#2f6bff]/[0.05] border-[#2f6bff] text-primary shadow-[0_2px_8px_-3px_rgba(47,107,255,0.35)]' : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'}`}>
                    <I size={16} />
                    <span className="text-[8px] font-black uppercase tracking-tighter">{l}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className={label}>{type === 'testing' ? 'Test Name' : 'Event Title'}</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={type === 'testing' ? 'e.g. Beep Test' : 'e.g. Tactical Drill'} className={field + ' placeholder:text-sm'} style={{ fontSize: 16 }} />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className={label}>Date</label>
            <div className="relative">
              <button type="button" onClick={() => setDpOpen(!dpOpen)} className={`w-full h-[50px] bg-white border-[1.5px] rounded-xl px-4 flex items-center justify-between text-left transition-all ${dpOpen ? 'border-[#2f6bff] ring-[3px] ring-[#2f6bff]/15' : 'border-slate-200'}`}>
                <span className="text-sm font-bold text-slate-700">{dateFull}</span>
                <Icons.ChevronDown size={16} className={`text-slate-400 transition-transform ${dpOpen ? 'rotate-180' : ''}`} />
              </button>
              {dpOpen && (
                <div className="absolute left-0 right-0 top-[60px] z-30 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 space-y-3 anim-fade">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-black text-slate-900 uppercase tracking-[0.15em]">June 2026</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} className="text-center text-[9px] font-black text-slate-300 uppercase">{d}</div>)}</div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDow }).map((_, i) => <div key={'e' + i} />)}
                    {Array.from({ length: 30 }).map((_, i) => {
                      const n = i + 1; const on = n === day;
                      return <button key={n} onClick={() => { setDay(n); setDpOpen(false); }} className={`aspect-square rounded-lg text-[11px] font-bold flex items-center justify-center transition-all ${on ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{n}</button>;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {type === 'testing' ? (
            <>
              {/* Test Category */}
              <div className="space-y-2">
                <label className={label}>Test Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Fitness', 'Skills', 'Medical', 'Speed', 'Strength', 'Other'].map(c => (
                    <button key={c} type="button" onClick={() => setTestCategory(c)} className={`h-12 rounded-xl text-[10px] font-black uppercase tracking-widest border-[1.5px] transition-all ${testCategory === c ? 'bg-[#2f6bff]/[0.05] border-[#2f6bff] text-primary shadow-[0_2px_8px_-3px_rgba(47,107,255,0.35)]' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}>{c}</button>
                  ))}
                </div>
              </div>

              {/* Metrics / Results */}
              <div className="space-y-2">
                <label className={label}>Metrics / Results</label>
                <div className="space-y-2">
                  {metrics.map((m, i) => (
                    <div key={i} className="grid grid-cols-[1fr_60px_52px] gap-2">
                      <input value={m.name} onChange={(e) => updateMetric(i, 'name', e.target.value)} placeholder="e.g. 40m Sprint" className="h-12 bg-white border-[1.5px] border-slate-200 rounded-xl px-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-[#2f6bff] focus:ring-[2px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400" style={{ fontSize: 16 }} />
                      <input value={m.value} onChange={(e) => updateMetric(i, 'value', e.target.value)} placeholder="5.2" className="h-12 bg-white border-[1.5px] border-slate-200 rounded-xl px-2 text-center text-sm font-bold text-slate-800 focus:outline-none focus:border-[#2f6bff] focus:ring-[2px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400" style={{ fontSize: 16 }} />
                      <input value={m.unit} onChange={(e) => updateMetric(i, 'unit', e.target.value)} placeholder="sec" className="h-12 bg-white border-[1.5px] border-slate-200 rounded-xl px-2 text-center text-sm font-bold text-slate-800 focus:outline-none focus:border-[#2f6bff] focus:ring-[2px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400" style={{ fontSize: 16 }} />
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => setMetrics(prev => [...prev, { name: '', value: '', unit: '' }])} className="w-full h-12 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 hover:border-primary/40 hover:text-primary transition-all"><Icons.Plus size={14} />Add Metric</button>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className={label}>Location (Optional)</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Club Gym, Training Field A" className={field} style={{ fontSize: 16 }} />
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label className={label}>Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Testing observations, player performance, areas to monitor…" className="w-full min-h-[90px] bg-white border-[1.5px] border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-[#2f6bff] focus:ring-[3px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400 resize-none" style={{ fontSize: 16 }} />
              </div>
            </>
          ) : (
            <>
              {/* Time */}
              <div className="space-y-2">
                <label className={label}>Time</label>
                <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="6:00 PM" className={field} style={{ fontSize: 14 }} />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className={label}>Location (Optional)</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => { setLocation('Current Location'); onToast('Using your location', 'info'); }} className="flex flex-col items-center gap-2 p-3 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 hover:border-primary hover:text-primary transition-all">
                    <Icons.Pin size={22} className="text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-center">Use My Location</span>
                  </button>
                  <button type="button" onClick={() => onToast('Search for an address', 'info')} className="flex flex-col items-center gap-2 p-3 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 hover:border-primary hover:text-primary transition-all">
                    <Icons.Search size={22} className="text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-center">Enter Address</span>
                  </button>
                </div>
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Field 3" className={field + ' placeholder:text-sm'} style={{ fontSize: 16 }} />
              </div>

              {/* Repeat */}
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <Icons.Repeat size={16} className="text-slate-400" />
                    <span className="text-[11px] font-black text-slate-700 uppercase tracking-widest">Repeat</span>
                  </div>
                  <button type="button" onClick={() => setRepeat(!repeat)} className={`w-11 h-6 rounded-full transition-all relative ${repeat ? 'bg-primary' : 'bg-slate-200'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${repeat ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </div>
                {repeat && (
                  <div className="space-y-2 anim-expand">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Repeat On</label>
                    <div className="grid grid-cols-7 gap-1">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => {
                        const on = repeatDays.includes(d);
                        return <button key={d} type="button" onClick={() => setRepeatDays(prev => on ? prev.filter(x => x !== d) : [...prev, d])} className={`h-9 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all ${on ? 'bg-primary text-white shadow-sm shadow-primary/30' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>{d}</button>;
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label className={label}>Notes (Optional)</label>
                <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Wear home colours" className={field + ' placeholder:text-sm'} style={{ fontSize: 16 }} />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-white shrink-0">
          <button onClick={create} disabled={!title.trim()} className="w-full h-14 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50 shadow-lg shadow-primary/20 bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-2">
            <Icons.CalendarPlus size={20} />Confirm &amp; Schedule
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- GAMES ----------
function MatchField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <p className="text-[8px] font-black uppercase tracking-[0.18em]" style={{ color: '#94a3b8' }}>{label}</p>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full mt-1.5 h-11 px-3.5 rounded-[13px] text-[13px] font-bold text-slate-900 placeholder:text-slate-300 outline-none" style={{ border: '1.5px solid #0a004f', fontSize: 16 }} />
    </div>
  );
}

function GamesScreen({ role, events, onProfile, onToast }) {
  const [filter, setFilter] = React.useState('today');
  const [loc, setLoc] = React.useState(null);
  const [scores, setScores] = React.useState({});
  const [scoreGame, setScoreGame] = React.useState(null);
  const [sh, setSh] = React.useState('');
  const [sa, setSa] = React.useState('');
  const isCoach = role === 'coach';
  const canScore = role === 'coach' || role === 'club';
  const [edits, setEdits] = React.useState({});
  const [editGame, setEditGame] = React.useState(null);
  const [ed, setEd] = React.useState({});
  const openScore = (g) => { const s = scores[g.id]; setSh(s ? String(s.hs) : ''); setSa(s ? String(s.as) : ''); setScoreGame(g); };
  const openEdit = (g) => {
    const sc = scores[g.id] || (g.hs != null ? { hs: g.hs, as: g.as } : null);
    setEd({ home: g.home, away: g.away, location: g.location || '', date: g.date || '', time: /^ft$/i.test(g.time || '') ? '' : (g.time || ''), hs: sc ? String(sc.hs) : '', as: sc ? String(sc.as) : '' });
    setEditGame(g);
  };
  const saveEdit = () => {
    setEdits(prev => ({ ...prev, [editGame.id]: { home: ed.home.trim() || editGame.home, away: ed.away.trim() || editGame.away, location: ed.location.trim(), date: ed.date.trim(), time: ed.time.trim() } }));
    const h = parseInt(ed.hs, 10), a = parseInt(ed.as, 10);
    if (!isNaN(h) && !isNaN(a)) setScores(prev => ({ ...prev, [editGame.id]: { hs: Math.max(0, h), as: Math.max(0, a) } }));
    setEditGame(null);
    onToast && onToast('Match updated \u2713', 'success');
  };
  const saveScore = () => {
    const h = Math.max(0, parseInt(sh, 10)), a = Math.max(0, parseInt(sa, 10));
    if (isNaN(h) || isNaN(a)) { onToast && onToast('Enter both scores'); return; }
    setScores(prev => ({ ...prev, [scoreGame.id]: { hs: h, as: a } }));
    setScoreGame(null);
    onToast && onToast('Score saved \u2713', 'info');
  };

  const gini = (name) => name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const hasScore = (g) => scores[g.id] || g.hs != null;

  // Match/game events created in the app become game cards (skip ones already in GAMES).
  const TODAY_ISO = '2026-06-02';
  const evGames = (events || [])
    .filter(e => (e.type === 'game' || e.type === 'match') && !GAMES.some(g => g.id === e.id))
    .map(e => {
      const team = TEAMS.find(t => t.id === e.team);
      const home = team ? team.name : 'My Team';
      const away = (e.title || '').replace(/^\s*(vs\.?|v)\s+/i, '').trim() || 'TBD';
      const when = e.date === TODAY_ISO ? 'TODAY' : (e.date > TODAY_ISO ? 'UPCOMING' : 'RESULTS');
      const dlabel = e.day && e.dnum ? `${e.day.charAt(0) + e.day.slice(1).toLowerCase()} ${parseInt(e.dnum, 10)} Jun`
        : new Date(e.date + 'T00:00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
      return { id: e.id, when, home, away, hc: avatarColor(home), ac: avatarColor(away), hs: null, as: null, status: 'upcoming', time: e.time || '', date: dlabel, location: e.location };
    });
  const evEvents = (events || [])
    .filter(e => e.type === 'event' || e.type === 'custom')
    .map(e => {
      const team = TEAMS.find(t => t.id === e.team);
      const when = e.date === TODAY_ISO ? 'TODAY' : (e.date > TODAY_ISO ? 'UPCOMING' : 'RESULTS');
      const dlabel = e.day && e.dnum ? `${e.day.charAt(0) + e.day.slice(1).toLowerCase()} ${parseInt(e.dnum, 10)} Jun`
        : new Date(e.date + 'T00:00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
      return { id: e.id, kind: 'event', evType: 'event', when, title: e.title || 'Event', teamName: team ? team.name : 'Club', time: e.time || '', date: dlabel, location: e.location };
    });
  const allGames = [...evGames, ...evEvents, ...GAMES];
  const list = allGames.filter(g => {
    if (filter === 'upcoming') return g.when === 'UPCOMING' && !hasScore(g);
    if (filter === 'finished') return hasScore(g) || g.when === 'RESULTS';
    return g.when === 'TODAY' && !hasScore(g); // today
  });

  const GameCard = ({ g: raw }) => {
    const g = { ...raw, ...(edits[raw.id] || {}) };
    const override = scores[g.id];
    const score = override || (g.hs != null ? { hs: g.hs, as: g.as } : null);
    const canEnterScore = score == null && g.kind !== 'event' && (filter === 'finished' || filter === 'today');
    const oursIsAway = !(typeof TEAMS === 'undefined') && !TEAMS.some(t => t.name === g.home) && TEAMS.some(t => t.name === g.away);
    const ourHs = oursIsAway && score ? score.as : score && score.hs;
    const ourAs = oursIsAway && score ? score.hs : score && score.as;
    const outcome = !score ? null
      : (!override && g.status && ['won', 'lost', 'draw'].includes(g.status)) ? g.status
      : ourHs > ourAs ? 'won' : ourHs < ourAs ? 'lost' : 'draw';
    return (
      <div onClick={() => canScore && openEdit(g)} className={`mb-3 rounded-[20px] overflow-hidden flex active:scale-[0.99] transition-all ${canScore ? 'cursor-pointer' : ''}`} style={{ border: '1.5px solid #0a004f' }}>
        <div className="shrink-0 w-[74px] flex flex-col items-center justify-center gap-0.5 px-1.5 py-3" style={{ background: '#0a004f' }}>
          <span className="text-[7.5px] font-black uppercase tracking-[0.16em]" style={{ color: '#9db4ff' }}>{g.date}</span>
          {score != null ? (
            <React.Fragment>
              <span className="text-[22px] font-black italic text-white leading-none">{score.hs}&ndash;{score.as}</span>
              <span className="text-[7.5px] font-black uppercase tracking-[0.14em]" style={{ color: '#9db4ff' }}>{outcome === 'won' ? 'Won' : outcome === 'lost' ? 'Lost' : 'Draw'}</span>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <span className="text-[19px] font-black italic text-white leading-none">{(g.time || '').replace(/\s*(AM|PM)$/i, '') || 'TBC'}</span>
              <span className="text-[7.5px] font-black uppercase tracking-[0.14em]" style={{ color: '#9db4ff' }}>{(/pm$/i.test(g.time || '') ? 'PM' : /am$/i.test(g.time || '') ? 'AM' : 'Kickoff')}</span>
            </React.Fragment>
          )}
        </div>
        <div className="flex-1 min-w-0 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 py-1.5">
            <span className="w-[34px] h-[34px] rounded-[11px] flex items-center justify-center shrink-0" style={{ background: g.hc }}><span className="text-[10px] font-black text-white">{gini(g.home)}</span></span>
            <span className="flex-1 min-w-0 text-[13px] font-black text-slate-900 tracking-[-0.01em] leading-tight break-words">{g.home}</span>
            {score != null && <span className="text-[16px] font-black italic shrink-0" style={{ color: (oursIsAway ? outcome !== 'won' : outcome !== 'lost') ? '#0a004f' : '#c3ccdd' }}>{score.hs}</span>}
          </div>
          <div className="flex items-center gap-2.5 py-1.5">
            <span className="w-[34px] h-[34px] rounded-[11px] flex items-center justify-center shrink-0" style={{ background: g.ac }}><span className="text-[10px] font-black text-white">{gini(g.away)}</span></span>
            <span className="flex-1 min-w-0 text-[13px] font-black text-slate-900 tracking-[-0.01em] leading-tight break-words">{g.away}</span>
            {score != null && <span className="text-[16px] font-black italic shrink-0" style={{ color: (oursIsAway ? outcome !== 'lost' : outcome !== 'won') ? '#0a004f' : '#c3ccdd' }}>{score.as}</span>}
          </div>
          <div className="mt-1.5 pt-2 flex items-center justify-between gap-2" style={{ borderTop: '1px solid #e8edf4' }}>
            {g.location ? (
              <button onClick={(e) => { e.stopPropagation(); setLoc({ location: g.location }); }} className="flex items-center gap-1.5 text-[8.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all min-w-0" style={{ color: '#0a004f' }}><Icons.Pin size={11} className="shrink-0" /><span className="truncate">{g.location}</span></button>
            ) : <span className="text-[8.5px] font-black uppercase tracking-[0.14em] text-slate-400">Venue TBC</span>}
            {score == null && canEnterScore && canScore && (
              <button onClick={(e) => { e.stopPropagation(); openScore(g); }} className="shrink-0 h-6 px-2.5 rounded-full text-[8px] font-black uppercase tracking-[0.14em] active:scale-95 transition-all" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}>Add Score</button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const EventCard = ({ g }) => {
    const pill = g.when === 'TODAY'
      ? { wrap: 'bg-emerald-500/15 text-emerald-400', dot: true, label: 'Today' }
      : g.when === 'UPCOMING'
        ? { wrap: 'bg-white/10 text-slate-300', dot: false, label: 'Upcoming' }
        : { wrap: 'bg-white/10 text-slate-400', dot: false, label: 'Past' };
    const TypeI = g.evType === 'meeting' ? Icons.Users : g.evType === 'custom' ? Icons.Edit : Icons.PartyPopper;
    const dateLabel = g.when === 'TODAY' ? `Today · ${g.time}` : `${g.date} · ${g.time}`;
    return (
      <div className="rounded-[22px] mb-3 active:scale-[0.99] transition-all relative overflow-hidden" style={{ background: '#0a004f', padding: '16px 16px 18px' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
        <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-[13px] text-[9px] font-black uppercase tracking-[0.16em]" style={g.when === 'TODAY' ? { color: '#4ade80', border: '1.5px solid rgba(74,222,128,0.5)' } : { color: '#9db4ff', border: '1.5px solid rgba(157,180,255,0.5)' }}>
              {pill.dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#4ade80' }} />}{pill.label}
            </span>
            <span className="inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-[13px] text-[9px] font-black uppercase tracking-[0.16em]" style={{ color: '#2f6bff', border: '1.5px solid #2f6bff' }}><TypeI size={11} />{g.evType === 'meeting' ? 'Meeting' : g.evType === 'custom' ? 'Custom' : 'Event'}</span>
          </div>
          <h3 className="text-[22px] font-black italic uppercase text-white tracking-[-0.02em] mt-4 leading-none break-words">{g.title}</h3>
          <p className="text-[9.5px] font-black uppercase tracking-[0.18em] mt-2.5" style={{ color: '#9db4ff' }}>{g.teamName}</p>
          <div className="flex flex-col gap-2.5 mt-4 pt-3" style={{ borderTop: '1.5px solid rgba(255,255,255,0.14)' }}>
            <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] whitespace-nowrap" style={{ color: '#d5deff' }}><Icons.Calendar size={12} style={{ color: '#9db4ff' }} className="shrink-0" />{dateLabel}</span>
            {g.location && (
              <button onClick={() => setLoc({ location: g.location })} className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] active:scale-[0.98] transition-all min-w-0" style={{ color: '#d5deff' }}><Icons.Pin size={12} style={{ color: '#9db4ff' }} className="shrink-0" /><span className="truncate">{g.location}</span></button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader title="Matches" subtitle="Match Day Central" />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="pt-4 pb-4 px-4 space-y-5">
          <div className="flex gap-7 justify-center" style={{ borderBottom: '1.5px solid #e8edf4' }}>
            {['today', 'upcoming', 'finished'].map(tab => {
              const n = allGames.filter(g => {
                if (tab === 'upcoming') return g.when === 'UPCOMING' && !hasScore(g);
                if (tab === 'finished') return hasScore(g) || g.when === 'RESULTS';
                return g.when === 'TODAY' && !hasScore(g);
              }).length;
              const on = filter === tab;
              return (
                <button key={tab} onClick={() => setFilter(tab)} className="relative flex items-center gap-1.5 pb-2.5 active:scale-95 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-[0.14em]" style={{ color: on ? '#0a004f' : '#94a3b8' }}>{tab}</span>
                  <span className="min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-black" style={on ? { background: '#2f6bff', color: '#fff' } : { background: '#eef1f6', color: '#64748b' }}>{n}</span>
                  {on && <span className="absolute left-0 right-0 -bottom-[1.5px]" style={{ height: 3, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%)' }} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4">
          {list.length ? list.map(g => g.kind === 'event' ? <EventCard key={g.id} g={g} /> : <GameCard key={g.id} g={g} />) : (
            <div className="flex flex-col items-center justify-center py-16 px-8">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4"><Icons.Trophy size={32} className="text-slate-300" /></div>
              <p className="text-[11px] font-black text-slate-900 uppercase tracking-widest mb-1">No Games Yet</p>
              <p className="text-[10px] text-slate-400 text-center">Match events and club events will appear here.</p>
            </div>
          )}
        </div>
      </div>
      {loc && <LocationModal ev={loc} onClose={() => setLoc(null)} />}
      {editGame && (
        <window.EventSheet mode="edit" fromResults={filter === 'finished'} teamId={editGame.team}
          event={{ ...editGame, type: 'game', hs: (scores[editGame.id] || {}).hs != null ? scores[editGame.id].hs : editGame.hs, as: (scores[editGame.id] || {}).as != null ? scores[editGame.id].as : editGame.as }}
          onClose={() => setEditGame(null)} onToast={onToast}
          onSave={(ev) => {
            setEdits(prev => ({ ...prev, [editGame.id]: { home: ev.home, away: ev.away, location: ev.location === 'TBD' ? '' : ev.location, date: ev.dateLabel || editGame.date, time: ev.time, competition: ev.competition } }));
            if (ev.hs != null && ev.as != null) setScores(prev => ({ ...prev, [editGame.id]: { hs: ev.hs, as: ev.as } }));
          }} />
      )}
      {scoreGame && (
        <NavySheet title="Final Score" sub={`${scoreGame.date} · Enter The Result`} onClose={() => setScoreGame(null)}>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 py-2.5">
              <span className="w-[34px] h-[34px] rounded-[11px] flex items-center justify-center shrink-0" style={{ background: scoreGame.hc }}><span className="text-[10px] font-black text-white">{gini(scoreGame.home)}</span></span>
              <span className="flex-1 min-w-0 text-[13px] font-black text-slate-900 tracking-[-0.01em] leading-tight break-words">{scoreGame.home}</span>
              <input type="number" inputMode="numeric" min="0" value={sh} onChange={(e) => setSh(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" className="w-14 h-12 rounded-[13px] text-center text-[20px] font-black italic text-slate-900 outline-none shrink-0" style={{ border: '1.5px solid #0a004f', fontSize: 20 }} />
            </div>
            <div className="flex items-center gap-3 py-2.5" style={{ borderTop: '1px solid #e8edf4' }}>
              <span className="w-[34px] h-[34px] rounded-[11px] flex items-center justify-center shrink-0" style={{ background: scoreGame.ac }}><span className="text-[10px] font-black text-white">{gini(scoreGame.away)}</span></span>
              <span className="flex-1 min-w-0 text-[13px] font-black text-slate-900 tracking-[-0.01em] leading-tight break-words">{scoreGame.away}</span>
              <input type="number" inputMode="numeric" min="0" value={sa} onChange={(e) => setSa(e.target.value.replace(/[^0-9]/g, ''))} placeholder="0" className="w-14 h-12 rounded-[13px] text-center text-[20px] font-black italic text-slate-900 outline-none shrink-0" style={{ border: '1.5px solid #0a004f', fontSize: 20 }} />
            </div>
            <p className="text-[10.5px] font-semibold text-slate-500 leading-relaxed pl-3 mt-1" style={{ borderLeft: '4px solid #2f6bff' }}>Saving the score marks this match as finished and moves it to the Finished tab.</p>
            <button onClick={saveScore} className="w-full h-12 rounded-2xl text-white font-black uppercase tracking-[0.16em] text-[10px] active:scale-[0.98] transition-all mt-1" style={{ background: '#0a004f' }}>Save &amp; Finish Match</button>
          </div>
        </NavySheet>
      )}
    </div>
  );
}

// ---------- CHAT ----------
function ChatScreen({ role, onProfile, onToast, onConversation }) {
  const [open, setOpen] = React.useState(null);
  const [newChat, setNewChat] = React.useState(false);
  const [mode, setMode] = React.useState('choose');
  const [cTeam, setCTeam] = React.useState(null);
  const [cName, setCName] = React.useState('');
  const [cMembers, setCMembers] = React.useState([]);
  const [cSearch, setCSearch] = React.useState('');
  const [customChats, setCustomChats] = React.useState([]);
  const teams = (typeof TEAMS !== 'undefined' ? TEAMS : []);
  const roster = (typeof teamPlayers !== 'undefined' ? teamPlayers(cTeam || 'kingsford') : []);
  const resetChat = () => { setNewChat(false); setMode('choose'); setCTeam(null); setCName(''); setCMembers([]); setCSearch(''); };
  const startCreate = () => { if (teams.length > 1) { setMode('team'); } else { setCTeam(teams[0] ? teams[0].id : 'kingsford'); setMode('create'); } };
  const startDm = () => { setCTeam(teams[0] ? teams[0].id : 'kingsford'); setCSearch(''); setMode('dm'); };
  const createDm = (name) => {
    const chat = { id: 'dm' + Date.now(), name, team: cTeam || 'kingsford', type: 'dm', last: 'Say hello', time: 'now', unread: 0, members: 2 };
    setCustomChats(prev => [chat, ...prev]);
    resetChat(); onToast && onToast('Direct message started', 'success');
  };
  const pickTeam = (id) => { setCTeam(id); setCMembers([]); setMode('create'); };
  const toggleMember = (name) => setCMembers(prev => prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name]);
  const createChat = () => {
    const chat = { id: 'cc' + Date.now(), name: cName.trim(), team: cTeam || 'kingsford', last: 'Chat created', time: 'now', unread: 0, members: cMembers.length + 1 };
    setCustomChats(prev => [chat, ...prev]);
    resetChat();
    onToast('Chat created \u2713', 'info');
    setOpen(chat);
  };
  React.useEffect(() => { onConversation && onConversation(!!open); }, [open]);
  if (open) return <ChatView channel={open} onBack={() => setOpen(null)} onToast={onToast} />;
  const filteredRoster = roster.filter(p => p.name.toLowerCase().includes(cSearch.toLowerCase()));
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader title="Messages" subtitle="Your Team Channels" right={(
        <button onClick={() => setNewChat(true)} className="w-9 h-9 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-all"><Icons.Plus size={18} className="text-white" /></button>
      )} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28 pt-2 space-y-2">
        {[...customChats, ...CHANNELS].map(c => (
          <button key={c.id} onClick={() => setOpen(c)} className="w-full bg-white rounded-2xl shadow-sm border border-primary/25 p-3.5 flex items-center gap-3 active:scale-[0.99] transition-all text-left">
            <MCr team={{ name: c.name, color: avatarColor(c.team) }} size={46} rounded="rounded-2xl" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 truncate">{c.name}</h4>
                <span className="text-[10px] font-medium text-slate-400 shrink-0">{c.time}</span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-0.5">
                <p className="text-[12px] font-medium text-slate-500 truncate">{c.last}</p>
                {c.unread > 0 && <span className="bg-red-500 text-white text-[9px] font-black rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shrink-0">{c.unread}</span>}
              </div>
            </div>
          </button>
        ))}
      </div>

      {newChat && (
        <NavySheet title={mode === 'create' ? 'Create a Group' : mode === 'team' ? 'Select Team' : mode === 'dm' ? 'Direct Message' : 'Chat Options'} sub={mode === 'create' ? 'New Group Conversation' : mode === 'team' ? 'Pick a Team' : mode === 'dm' ? 'Pick One Member' : 'Messages'} onClose={resetChat}>
          {mode === 'choose' && (() => {
            const Opt = ({ icon, title, sub, onClick }) => {
              const I = Icons[icon];
              return (
                <button onClick={onClick} className="w-full flex items-center gap-3.5 p-3.5 rounded-2xl active:scale-[0.99] transition-all text-left" style={{ border: '1.5px solid #0a004f' }}>
                  <span className="w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0" style={{ background: 'rgba(47,107,255,0.1)', color: '#0a004f' }}><I size={20} /></span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] font-black uppercase italic text-slate-900 tracking-tight">{title}</h4>
                    <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-1" style={{ color: '#8b96ab' }}>{sub}</p>
                  </div>
                  <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
                </button>
              );
            };
            return teams.length > 1 ? (
              <Opt icon="Plus" title="Create a Chat" sub="Start a new group conversation" onClick={startCreate} />
            ) : (
              <div className="space-y-2.5">
                <Opt icon="Message" title="Direct Message" sub="Message one team member" onClick={startDm} />
                <Opt icon="Users" title="Create a Group" sub="Start a new group conversation" onClick={startCreate} />
              </div>
            );
          })()}
          {mode === 'dm' && (
            <div className="space-y-3">
              <button onClick={() => setMode('choose')} className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600"><Icons.ChevronLeft size={14} />Back</button>
              <div className="flex items-center gap-2 h-10 px-3 rounded-[13px]" style={{ border: '1.5px solid #0a004f' }}>
                <Icons.Search size={14} className="text-slate-400 shrink-0" />
                <input autoFocus value={cSearch} onChange={(e) => setCSearch(e.target.value)} placeholder="Search members…" className="flex-1 bg-transparent text-[11.5px] font-bold text-slate-700 placeholder:text-slate-400 outline-none" style={{ fontSize: 16 }} />
              </div>
              <div className="max-h-64 overflow-y-auto no-scrollbar">
                {filteredRoster.map((p, i) => (
                  <button key={p.name} onClick={() => createDm(p.name)} className="w-full flex items-center gap-3 py-2.5 text-left active:opacity-70 transition-opacity" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                    <div className="flex-1 min-w-0"><p className="text-[12.5px] font-black text-slate-900 truncate tracking-[-0.01em]">{p.name}</p><p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{p.parent ? 'Parent · ' + p.parent : p.pos}</p></div>
                    <Icons.ChevronRight size={15} className="text-slate-300 shrink-0" />
                  </button>
                ))}
                {filteredRoster.length === 0 && <p className="text-center text-[11.5px] font-bold text-slate-400 italic py-8">No members found</p>}
              </div>
            </div>
          )}
          {mode === 'team' && (
            <div className="space-y-3">
              <button onClick={() => setMode('choose')} className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600"><Icons.ChevronLeft size={14} />Back</button>
              <p className="text-[8.5px] font-black uppercase tracking-[0.18em]" style={{ color: '#8b96ab' }}>Which team is this chat for?</p>
              <div className="space-y-2">
                {teams.map(t => (
                  <button key={t.id} onClick={() => pickTeam(t.id)} className="w-full flex items-center gap-3 p-3 rounded-2xl active:scale-[0.99] transition-all text-left" style={{ border: '1.5px solid #0a004f' }}>
                    <MCr team={t} size={40} rounded="rounded-xl" />
                    <div className="flex-1 min-w-0"><h4 className="text-sm font-black uppercase italic text-slate-900 truncate">{t.name}</h4><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{t.age} · {t.sport}</p></div>
                    <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
          {mode === 'create' && (
            <div className="space-y-4">
              <button onClick={() => setMode(teams.length > 1 ? 'team' : 'choose')} className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600"><Icons.ChevronLeft size={14} />Back</button>
              {teams.length > 1 && cTeam && (
                <div className="flex items-center gap-2 px-1 -mb-1">
                  <MCr team={teams.find(t => t.id === cTeam)} size={20} rounded="rounded-md" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{(teams.find(t => t.id === cTeam) || {}).name}</span>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Chat Name</label>
                <input autoFocus value={cName} onChange={(e) => setCName(e.target.value)} placeholder="e.g. Match Day Crew" className="w-full h-11 rounded-[13px] px-3.5 text-[13px] font-bold text-slate-900 outline-none" style={{ border: '1.5px solid #0a004f', fontSize: 16 }} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Add Members</label>
                  <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: '#2f6bff' }}>{cMembers.length} selected</span>
                </div>
                <div className="flex items-center gap-2 h-10 px-3 rounded-[13px]" style={{ border: '1.5px solid #0a004f' }}>
                  <Icons.Search size={14} className="text-slate-400 shrink-0" />
                  <input value={cSearch} onChange={(e) => setCSearch(e.target.value)} placeholder="Search members…" className="flex-1 bg-transparent text-[11.5px] font-bold text-slate-700 placeholder:text-slate-400 outline-none" style={{ fontSize: 16 }} />
                </div>
                <div className="max-h-52 overflow-y-auto no-scrollbar pt-1">
                  {filteredRoster.map((p, i) => {
                    const on = cMembers.includes(p.name);
                    return (
                      <button key={p.name} onClick={() => toggleMember(p.name)} className="w-full flex items-center gap-3 py-2.5 transition-all text-left active:opacity-70" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                            <div className="flex-1 min-w-0"><p className="text-[12.5px] font-black text-slate-900 truncate tracking-[-0.01em]">{p.name}</p><p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{p.parent ? 'Parent · ' + p.parent : p.pos}</p></div>
                        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={on ? { background: '#0a004f', color: '#fff' } : { border: '1.5px solid #cbd5e1' }}>{on && <Icons.Check size={12} stroke={3} />}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <button disabled={!cName.trim() || cMembers.length === 0} onClick={createChat} className="w-full h-12 rounded-2xl text-white font-black uppercase tracking-[0.16em] text-[10px] active:scale-[0.98] transition-all disabled:opacity-40" style={{ background: '#0a004f' }}>Create Chat</button>
            </div>
          )}
        </NavySheet>
      )}
    </div>
  );
}

function IOSKeyboard({ onKey, onBackspace, onReturn, onDismiss }) {
  const [shift, setShift] = React.useState(true);
  const [numeric, setNumeric] = React.useState(false);
  const rows = numeric
    ? [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'], ['.', ',', '?', '!', "'"]]
    : [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['z', 'x', 'c', 'v', 'b', 'n', 'm']];
  const tap = (k) => { onKey(shift && !numeric ? k.toUpperCase() : k); if (shift && !numeric) setShift(false); };
  const Key = ({ children, onTap, flex = '', cls = 'bg-white text-slate-900', sub }) => (
    <button onMouseDown={(e) => e.preventDefault()} onClick={onTap}
      className={`h-[42px] rounded-[6px] flex items-center justify-center text-[15px] font-medium shadow-[0_1px_0_rgba(0,0,0,0.28)] active:bg-slate-200 transition-colors ${cls} ${flex || 'flex-1'}`}>{children}</button>
  );
  return (
    <div className="shrink-0 bg-[#d1d4db] pt-2 pb-2 px-1 select-none anim-sheet" style={{ fontFamily: '-apple-system, system-ui, sans-serif' }}>
      <div className="flex justify-end px-2 pb-1.5">
        <button onMouseDown={(e) => e.preventDefault()} onClick={onDismiss} className="w-8 h-7 rounded-md bg-white/70 flex items-center justify-center text-slate-600 active:bg-white shadow-sm"><Icons.ChevronDown size={16} /></button>
      </div>
      {/* row 1 */}
      <div className="flex gap-[5px] px-1 mb-[8px]">{rows[0].map(k => <Key key={k} onTap={() => tap(k)}>{shift && !numeric ? k.toUpperCase() : k}</Key>)}</div>
      {/* row 2 */}
      <div className={`flex gap-[5px] mb-[8px] ${numeric ? 'px-1' : 'px-[18px]'}`}>{rows[1].map(k => <Key key={k} onTap={() => tap(k)}>{shift && !numeric ? k.toUpperCase() : k}</Key>)}</div>
      {/* row 3 */}
      <div className="flex gap-[5px] px-1 mb-[8px] items-stretch">
        {!numeric && <Key flex="w-[42px] flex-none" cls={`text-slate-900 ${shift ? 'bg-white' : 'bg-[#aab0bc]'}`} onTap={() => setShift(s => !s)}><Icons.ChevronDown size={16} className="rotate-180" /></Key>}
        <div className="flex gap-[5px] flex-1">{rows[2].map(k => <Key key={k} onTap={() => tap(k)}>{shift && !numeric ? k.toUpperCase() : k}</Key>)}</div>
        <Key flex="w-[42px] flex-none" cls="bg-[#aab0bc] text-slate-900" onTap={onBackspace}><Icons.X size={15} /></Key>
      </div>
      {/* row 4 */}
      <div className="flex gap-[5px] px-1">
        <Key flex="w-[44px] flex-none" cls="bg-[#aab0bc] text-slate-800 text-[13px]" onTap={() => setNumeric(n => !n)}>{numeric ? 'ABC' : '123'}</Key>
        <Key flex="flex-[6]" onTap={() => onKey(' ')}>space</Key>
        <Key flex="w-[78px] flex-none" cls="bg-[#aab0bc] text-slate-800 text-[13px] font-semibold" onTap={onReturn}>return</Key>
      </div>
    </div>
  );
}

function ChatView({ channel, onBack, onToast }) {
  const [msgs, setMsgs] = React.useState(MESSAGES);
  const [text, setText] = React.useState('');
  const [members, setMembers] = React.useState(false);
  const [kb, setKb] = React.useState(false);
  const [chatMembers, setChatMembers] = React.useState(() => {
    const base = teamPlayers('kingsford').map(p => p.name);
    const extra = ['Liam Carter', 'Mason Reid', 'Ethan Park', 'Lucas Grey', 'Daniel Fox', 'Aiden Cole'];
    return [...base, ...extra].slice(0, 22);
  });
  const [addOpen, setAddOpen] = React.useState(false);
  const [addSearch, setAddSearch] = React.useState('');
  const addable = teamPlayers('kingsford').filter(p => !chatMembers.includes(p.name) && p.name.toLowerCase().includes(addSearch.toLowerCase()));
  const scroller = React.useRef(null);
  React.useEffect(() => { if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight; }, [msgs]);
  const send = () => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { id: 'x' + Date.now(), sender: 'You', role: 'Player', text: text.trim(), time: 'Now', own: true }]);
    setText('');
  };
  const fileRef = React.useRef(null);
  const onPhoto = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setMsgs(m => [...m, { id: 'img' + Date.now(), sender: 'You', role: 'Player', image: reader.result, time: 'Now', own: true }]);
    reader.readAsDataURL(file);
    e.target.value = '';
  };
  return (
    <div className="absolute inset-0 flex flex-col bg-slate-100">
      <div className="shrink-0 bg-white shadow-sm">
        <Shell.StatusBar />
        <div className="px-4 py-2.5 flex items-center gap-3">
          <button onClick={onBack} className="w-9 h-9 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-all"><Icons.ChevronLeft size={20} /></button>
          <MCr team={{ name: channel.name, color: avatarColor(channel.team) }} size={38} rounded="rounded-xl" />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-slate-900 truncate leading-tight">{channel.name}</h4>
            <p className="text-[10px] font-medium text-slate-400">{channel.team}</p>
          </div>
          <button onClick={() => { setKb(false); setMembers(true); }} className="w-9 h-9 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600"><Icons.Users size={18} /></button>
        </div>
      </div>

      <div ref={scroller} className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {msgs.map(m => (
          <div key={m.id} className={`flex gap-2 ${m.own ? 'flex-row-reverse' : ''}`}>
            <div className={`max-w-[75%] ${m.own ? 'items-end' : 'items-start'} flex flex-col`}>
              {!m.own && <span className="text-[10px] font-bold text-slate-500 mb-1 px-1">{m.sender}</span>}
              {m.image ? (
                <div className={`p-1 rounded-2xl overflow-hidden ${m.own ? 'bg-primary rounded-br-md' : 'bg-white rounded-bl-md shadow-sm'}`}>
                  <img src={m.image} alt="Shared photo" className="rounded-xl max-h-60 w-auto object-cover block" />
                </div>
              ) : (
                <div className={`px-3.5 py-2.5 rounded-2xl text-[13px] font-medium leading-snug ${m.own ? 'bg-primary text-white rounded-br-md' : 'bg-white text-slate-700 rounded-bl-md shadow-sm'}`}>{m.text}</div>
              )}
              <span className="text-[9px] font-medium text-slate-400 mt-1 px-1">{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="shrink-0 bg-white px-3 py-3 flex items-end gap-2 border-t border-slate-100">
        <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} className="hidden" />
        <button onClick={() => { setKb(false); fileRef.current && fileRef.current.click(); }} className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center active:scale-90 transition-all shrink-0"><Icons.Image size={18} /></button>
        <div className="flex-1 bg-slate-50 rounded-2xl flex items-end">
          <textarea value={text} onChange={e => setText(e.target.value)} onFocus={() => setKb(true)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={1} placeholder="Message…" maxLength={1000} className="flex-1 bg-transparent px-4 py-3 text-[15px] font-medium text-slate-700 placeholder:text-slate-300 focus:outline-none resize-none" style={{ fontSize: 16 }} />
        </div>
        {text.trim() ? (
          <button onClick={send} className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 active:scale-90 transition-all shrink-0"><Icons.Send size={18} /></button>
        ) : (
          <button onClick={() => onToast('Hold to record', 'info')} className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center active:scale-90 transition-all shrink-0"><Icons.Mic size={18} /></button>
        )}
      </div>

      {kb && <IOSKeyboard onKey={(k) => setText(t => t + k)} onBackspace={() => setText(t => t.slice(0, -1))} onReturn={send} onDismiss={() => setKb(false)} />}

      {members && (
        <NavySheet title="Members" sub={`${chatMembers.length} In This Chat`} onClose={() => setMembers(false)}
          action={<button onClick={() => { setMembers(false); setAddSearch(''); setAddOpen(true); }} className="h-8 px-3 rounded-full flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.Plus size={13} />Add</button>}>
          <div>
            {chatMembers.map((name, i) => {
              const p = teamPlayers('kingsford').find(x => x.name === name) || { name };
              return (
                <div key={name} className="flex items-center gap-3 py-2.5" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                  <span className="w-6 text-center text-[13px] font-black italic shrink-0" style={{ color: '#2f6bff' }}>{p.num || '—'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12.5px] font-black text-slate-900 truncate tracking-[-0.01em]">{p.name}</p>
                    {(p.parent || p.pos) && <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{p.parent ? 'Parent · ' + p.parent : (p.role && p.role !== 'Player' ? p.role + ' · ' + p.pos : p.pos)}</p>}
                  </div>
                  <Icons.ChevronRight size={15} className="text-slate-300 shrink-0" />
                </div>
              );
            })}
          </div>
        </NavySheet>
      )}

      {addOpen && (
        <NavySheet title="Add Members" sub="Kingsford United" onClose={() => setAddOpen(false)}>
          <div className="flex items-center gap-2 h-10 px-3 rounded-[13px] mb-3" style={{ border: '1.5px solid #0a004f' }}>
            <Icons.Search size={14} className="text-slate-400 shrink-0" />
            <input value={addSearch} onChange={(e) => setAddSearch(e.target.value)} placeholder="Search team members…" className="flex-1 bg-transparent border-none text-[11.5px] font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none" style={{ fontSize: 16 }} />
          </div>
          {addable.length ? (
            <div>
              {addable.map((p, i) => (
                <button key={p.name} onClick={() => { setChatMembers(prev => [...prev, p.name]); onToast(`${p.name} added to chat \u2713`, 'info'); }} className="w-full flex items-center gap-3 py-2.5 text-left active:opacity-70 transition-opacity" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                  <span className="w-6 text-center text-[13px] font-black italic shrink-0" style={{ color: '#2f6bff' }}>{p.num || '—'}</span>
                  <div className="flex-1 min-w-0"><p className="text-[12.5px] font-black text-slate-900 truncate tracking-[-0.01em]">{p.name}</p><p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{p.parent ? 'Parent · ' + p.parent : p.pos}</p></div>
                  <span className="w-7 h-7 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: 'rgba(47,107,255,0.1)', color: '#0a004f' }}><Icons.Plus size={15} /></span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-[11.5px] font-bold text-slate-400 italic py-8">{addSearch ? 'No members found' : 'Everyone is already in this chat'}</p>
          )}
        </NavySheet>
      )}
    </div>
  );
}

// ---------- PROFILE ----------
// Reusable toggle + row for profile settings
function PToggle({ on, onClick }) {
  return (
    <button onClick={onClick} className={`w-10 h-6 rounded-full transition-colors relative shrink-0 ${on ? 'bg-primary' : 'bg-slate-200'}`}>
      <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${on ? 'left-[18px]' : 'left-0.5'}`} />
    </button>
  );
}
function PToggleRow({ label, on, onClick }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
      <span className="text-xs font-black uppercase italic text-slate-700">{label}</span>
      <PToggle on={on} onClick={onClick} />
    </div>
  );
}

// Settings dialog with a colored header (matches repo)
function SettingsModal({ item, onClose, children, onSave, navy, subtitle }) {
  const [ic, label, color, bg] = item;
  const I = Icons[ic];
  {
    return (
      <div className="absolute inset-0 z-[60] flex items-center justify-center px-4 pt-14 pb-7">
        <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
        <div className="relative z-[70] w-[93%] max-w-sm max-h-full flex flex-col bg-white rounded-[30px] shadow-2xl overflow-hidden anim-modal">
          <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '16px 18px 18px' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
            <div className="absolute pointer-events-none" style={{ top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
            <div className="absolute left-0 right-0 bottom-0" style={{ height: 5, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)' }} />
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-[21px] font-black italic uppercase text-white leading-none tracking-[-0.01em]">{label}</h3>
                <p className="text-[9.5px] font-black uppercase tracking-[0.16em] mt-2" style={{ color: '#9db4ff' }}>{subtitle || `Manage your ${label.toLowerCase()}`}</p>
              </div>
              <button onClick={onClose} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
            </div>
          </div>
          <div className="px-4 pt-3.5 pb-4 flex-1 overflow-y-auto no-scrollbar">{children}</div>
          {onSave && (
            <div className="shrink-0 p-3" style={{ borderTop: '1.5px solid #e8edf4' }}>
              <button onClick={onSave} className="w-full h-[46px] rounded-[15px] text-white text-[10px] font-black uppercase tracking-[0.16em] active:scale-[0.98] transition-all" style={{ background: '#0a004f' }}>Save Changes</button>
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center px-4 pt-16 pb-8">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-full flex flex-col bg-white rounded-[2.5rem] shadow-2xl overflow-hidden anim-modal">
        <div className="p-5 bg-primary/5 text-primary shrink-0 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center"><I size={16} /></div>
            <div>
              <h3 className="text-base font-black uppercase italic leading-none">{label}</h3>
              <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">Manage your {label.toLowerCase()} preferences</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0 mt-0.5"><Icons.X size={16} /></button>
        </div>
        <div className="p-5 pt-4 space-y-2.5 flex-1 overflow-y-auto no-scrollbar">
          {children}
          {onSave && (
            <button onClick={onSave} className="w-full h-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-[11px] shadow-lg shadow-primary/10 active:scale-[0.98] transition-all mt-2">Save Changes</button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileScreen({ role, onBack, onLogout, onToast }) {
  const p = PROFILES[role];
  const [active, setActive] = React.useState(null);
  const [testOpen, setTestOpen] = React.useState(false);
  const [name, setName] = React.useState(p.name);
  const [email, setEmail] = React.useState(p.email);
  const [phone, setPhone] = React.useState(p.phone);
  const [photo, setPhoto] = React.useState(null);
  const photoInputRef = React.useRef(null);
  const onPickPhoto = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { setPhoto(r.result); onToast('Profile image updated \u2713', 'info'); }; r.readAsDataURL(f); };
  const [positions, setPositions] = React.useState(() => (p.meta || '').split('·').map(s => s.trim()).filter(Boolean));
  const [addPosOpen, setAddPosOpen] = React.useState(false);
  const [posInput, setPosInput] = React.useState('');
  const positionLabel = positions.join(' · ');
  const [ec, setEc] = React.useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [med, setMed] = React.useState({ conditions: '', allergies: '' });
  const badgeCls = 'text-[8.5px] font-black uppercase tracking-[0.14em] text-white px-2 py-[5px] rounded-[7px]';
  const labCls = 'block text-[8.5px] font-black uppercase tracking-[0.16em] text-slate-400 mb-1.5';
  const inCls = 'w-full h-[38px] rounded-xl px-3 font-extrabold outline-none';
  const inStyle = { border: '1.5px solid #dfe4ee', color: '#0a004f', fontSize: 14 };
  const inLockStyle = { border: '1.5px solid #dfe4ee', background: '#f6f7fb', color: '#6b7488', fontSize: 14 };
  const [addChildOpen, setAddChildOpen] = React.useState(false);
  const [child, setChild] = React.useState({ firstName: '', lastName: '' });
  const [assignChild, setAssignChild] = React.useState(null);
  const myChildren = useAddedChildren();
  const [notif, setNotif] = React.useState({ Push: true, Email: false, SMS: true });
  const [priv, setPriv] = React.useState({ 'Public Profile': true, 'Show Stats': true, 'Activity Status': false });
  const [pwOpen, setPwOpen] = React.useState(false);
  const [pw, setPw] = React.useState('');
  const [delOpen, setDelOpen] = React.useState(false);
  const [legalDoc, setLegalDoc] = React.useState(null);
  const [billingOpen, setBillingOpen] = React.useState(false);
  const BILLING = [
    { date: 'May 12, 2026', amount: '$9.99', status: 'Upcoming' },
    { date: 'Apr 12, 2026', amount: '$9.99', status: 'Paid' },
    { date: 'Mar 12, 2026', amount: '$9.99', status: 'Paid' },
    { date: 'Feb 12, 2026', amount: '$9.99', status: 'Paid' },
    { date: 'Jan 12, 2026', amount: '$9.99', status: 'Paid' },
    { date: 'Dec 12, 2025', amount: '$9.99', status: 'Paid' },
  ];

  const MENU = [
    ['User', 'Profile Info', 'text-orange-500', 'bg-orange-50'],
    ['Activity', 'Performance', 'text-teal-500', 'bg-teal-50'],
    ['Bell', 'Notifications', 'text-blue-500', 'bg-blue-50'],
    ['Shield', 'Privacy & Security', 'text-purple-500', 'bg-purple-50'],
    ['CreditCard', 'Subscription', 'text-amber-500', 'bg-amber-50'],
    ['Settings', 'App Settings', 'text-slate-500', 'bg-slate-50'],
  ];
  const inputCls = "w-full h-10 bg-slate-50 rounded-xl pl-12 pr-4 text-xs font-bold text-slate-700 border-none focus:ring-2 focus:ring-primary/20 outline-none";
  const fieldLabel = "text-[9px] font-black text-slate-400 uppercase tracking-widest px-1";
  const strength = Math.min(4, (pw.length > 5 ? 1 : 0) + (/[A-Z]/.test(pw) ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^A-Za-z0-9]/.test(pw) ? 1 : 0));
  const sColors = ['#e2e8f0', '#ef4444', '#f59e0b', '#eab308', '#22c55e'];
  const sLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className="absolute inset-0 flex flex-col bg-slate-50">
      <Shell.VHeader title="Profile" subtitle="Member Dashboard" left={(
        <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white active:scale-90 transition-all shrink-0"><Icons.ChevronLeft size={16} /></button>
      )} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Hero card */}
        <div className="bg-white border-b border-slate-100 p-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <MAv name={name} size={80} rounded="rounded-2xl" className="border-4 border-slate-50 shadow-sm" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-black text-slate-900 uppercase italic tracking-tight">{name}</h2>
              <div className="mt-1.5 flex items-center gap-1.5">
                <Icons.Activity size={12} className="text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{positionLabel || 'No position set'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Supporter children */}
        {role === 'supporter' && (
          <div className="px-4 pt-6">
            <div className="mb-3 px-2"><h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">My Children</h2></div>
            <button onClick={() => onToast('Manage child', 'info')} className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3 active:scale-[0.99] transition-all text-left">
              <MAv name={CHILDREN[0].name} size={42} rounded="rounded-2xl" />
              <div className="flex-1"><h4 className="text-sm font-black uppercase italic text-slate-900">{CHILDREN[0].name}</h4><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{CHILDREN[0].team} · Age {CHILDREN[0].age}</p></div>
              <Icons.ChevronRight size={18} className="text-slate-300" />
            </button>
          </div>
        )}

        {/* SportsUp Fundraising banner */}
        <div className="px-4 pt-6">
          <button onClick={() => window.open('https://sportsup.co.nz', '_blank')} className="block w-full rounded-2xl overflow-hidden active:scale-[0.98] transition-all text-left" style={{ background: 'linear-gradient(135deg, #0B1D3A 0%, #153A6B 50%, #1A4F8B 100%)' }}>
            <div className="flex items-center gap-4 p-5">
              <img src="assets/sportsup-logo.png" alt="SportsUp" className="w-10 h-10 object-contain shrink-0 rounded-lg" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-black text-white uppercase italic tracking-tight leading-none">Fundraising</p>
                <p className="text-[9px] font-semibold text-white/50 uppercase tracking-[0.15em] mt-1">Powered by SportsUp NZ</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Icons.ExternalLink size={14} className="text-white/70" /></div>
            </div>
          </button>
        </div>

        {testOpen && <window.AthleteResultSheet onClose={() => setTestOpen(false)} onToast={onToast} />}

        {/* Account Settings */}
        <div className="pt-6">
          <div className="px-6 mb-4"><h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">Account Settings</h2></div>
          <div>
            {MENU.map(item => {
              const [ic, label, color, bg] = item;
              const I = Icons[ic];
              return (
                <button key={label} onClick={() => setActive(label)} className="w-full flex items-center justify-between p-6 bg-white border-b border-slate-100 active:scale-[0.98] transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary"><I size={16} /></div>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{label}</span>
                  </div>
                  <Icons.ChevronRight size={16} className="text-slate-300 group-hover:text-primary transition-colors" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Sign Out */}
        <div className="px-4 pt-6">
          <button onClick={onLogout} className="w-full h-14 rounded-2xl shadow-lg shadow-primary/20 font-black text-xs uppercase tracking-[0.2em] italic bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"><Icons.LogOut size={16} className="scale-x-[-1]" />Sign Out</button>
        </div>
      </div>

      {/* Setting dialogs */}
      {active === 'Performance' && (
        <window.TSheet title="Performance" sub="Testing · Personal Bests" onClose={() => setActive(null)}>
          <div className="space-y-3">
            <window.TestingNudgeBanner onOpen={() => { setActive(null); setTestOpen(true); }} />
            <window.ProfileTesting onToast={onToast} />
          </div>
        </window.TSheet>
      )}
      {active === 'Profile Info' && (
        <SettingsModal navy subtitle={`${name} · ${positions[0] || 'Member'}`} item={MENU[0]} onClose={() => setActive(null)} onSave={() => { setActive(null); onToast('Profile updated ✓', 'info'); }}>
          <div className="flex items-center gap-3.5 mb-1">
            <div className="relative shrink-0">
              {photo ? (
                <img src={photo} alt="" className="w-[58px] h-[58px] rounded-[17px] object-cover" />
              ) : (
                <MAv name={name} size={58} rounded="rounded-[17px]" />
              )}
              <input ref={photoInputRef} type="file" accept="image/*" onChange={onPickPhoto} className="hidden" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[18px] font-black uppercase italic truncate" style={{ color: '#0a004f' }}>{name}</h3>
              <button onClick={() => photoInputRef.current && photoInputRef.current.click()} className="mt-1.5 inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.13em] active:scale-95 transition-all" style={{ color: '#2f6bff' }}>
                <Icons.Image size={12} />Change Photo
              </button>
            </div>
          </div>

          <div className="rounded-[18px] mt-2" style={{ border: '1.5px solid #0a004f', padding: '11px 13px' }}>
            <div className="mb-2.5"><span className={badgeCls} style={{ background: '#0a004f' }}>Your Details</span></div>
            <div><label className={labCls}>Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className={inCls} style={inStyle} /></div>
            <div className="mt-2"><label className={labCls}>Email</label><input value={email} readOnly disabled className={inCls} style={inLockStyle} /></div>
            <div className="mt-2"><label className={labCls}>Phone</label><input value={phone} readOnly disabled className={inCls} style={inLockStyle} /><p className="text-[9px] font-bold text-slate-400 mt-1">Contact support to change your email or phone.</p></div>
          </div>

          <div className="rounded-[18px] mt-2" style={{ border: '1.5px solid #0a004f', padding: '11px 13px' }}>
            <div className="flex items-center justify-between mb-2.5">
              <span className={badgeCls} style={{ background: '#0a004f' }}>Position</span>
              <button onClick={() => { setPosInput(''); setAddPosOpen(true); }} className="text-[9px] font-black uppercase tracking-[0.12em] active:scale-95 transition-all" style={{ color: '#2f6bff' }}>+ Add</button>
            </div>
            {positions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {positions.map((pos, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 h-[30px] px-2.5 rounded-[15px] text-[9.5px] font-black uppercase tracking-[0.1em]" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}>
                    {pos}
                    <button onClick={() => setPositions(prev => prev.filter((_, j) => j !== i))} className="w-[15px] h-[15px] rounded-full flex items-center justify-center active:scale-90 transition-all" style={{ background: '#eef3ff', color: '#2f6bff' }}><Icons.X size={9} /></button>
                  </span>
                ))}
              </div>
            ) : <p className="text-[9px] font-bold text-slate-400">No positions added yet.</p>}
            <div className="flex items-center justify-between mt-2.5 pt-2.5" style={{ borderTop: '1.5px solid #eef0f6' }}>
              <span className={badgeCls} style={{ background: '#0a004f' }}>My Children</span>
              <button onClick={() => { setChild({ firstName: '', lastName: '' }); setAddChildOpen(true); }} className="text-[9px] font-black uppercase tracking-[0.12em] active:scale-95 transition-all" style={{ color: '#2f6bff' }}>+ Add</button>
            </div>
            {myChildren.length > 0 ? (
              <div className="space-y-2 mt-2">
                {myChildren.map(c => (
                  <div key={c.id} className="flex items-center gap-3 rounded-xl px-2.5 py-2" style={{ border: '1.5px solid #e8edf4' }}>
                    <MAv name={c.name} size={32} rounded="rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-black uppercase italic truncate leading-none" style={{ color: '#0a004f' }}>{c.name}</h4>
                      <p className="text-[8.5px] font-bold text-slate-400 uppercase tracking-widest mt-1">{c.teamName ? c.teamName : 'Not on a team'}</p>
                    </div>
                    {!c.teamName && (
                      <button onClick={() => setAssignChild(c)} className="shrink-0 h-[30px] px-2.5 rounded-[10px] text-[8.5px] font-black uppercase tracking-widest text-white active:scale-95 transition-all" style={{ background: '#0a004f' }}>Add to Team</button>
                    )}
                  </div>
                ))}
              </div>
            ) : <p className="text-[9px] font-bold text-slate-400 mt-1.5">No children linked yet.</p>}
          </div>

          <div className="rounded-[18px] mt-2" style={{ border: '1.5px solid #ef4444', padding: '11px 13px' }}>
            <div className="mb-2.5"><span className={badgeCls} style={{ background: '#ef4444' }}>Emergency Contact</span></div>
            <div className="grid grid-cols-2 gap-2.5">
              <div><label className={labCls}>First</label><input value={ec.firstName} onChange={(e) => setEc(prev => ({ ...prev, firstName: e.target.value }))} placeholder="First name" className={inCls} style={inStyle} /></div>
              <div><label className={labCls}>Last</label><input value={ec.lastName} onChange={(e) => setEc(prev => ({ ...prev, lastName: e.target.value }))} placeholder="Last name" className={inCls} style={inStyle} /></div>
            </div>
            <div className="mt-2"><label className={labCls}>Email</label><input type="email" value={ec.email} onChange={(e) => setEc(prev => ({ ...prev, email: e.target.value }))} placeholder="Emergency email" className={inCls} style={inStyle} /></div>
            <div className="mt-2"><label className={labCls}>Phone</label><input type="tel" value={ec.phone} onChange={(e) => setEc(prev => ({ ...prev, phone: e.target.value }))} placeholder="Emergency phone" className={inCls} style={inStyle} /></div>
          </div>

          <div className="rounded-[18px] mt-2" style={{ border: '1.5px solid #d97706', padding: '11px 13px' }}>
            <div className="mb-2.5"><span className={badgeCls} style={{ background: '#d97706' }}>Medical Conditions</span></div>
            <div className="grid grid-cols-2 gap-2.5">
              <div><label className={labCls}>Conditions</label><input value={med.conditions} onChange={(e) => setMed(prev => ({ ...prev, conditions: e.target.value }))} placeholder="N/A" className={inCls} style={inStyle} /></div>
              <div><label className={labCls}>Allergies</label><input value={med.allergies} onChange={(e) => setMed(prev => ({ ...prev, allergies: e.target.value }))} placeholder="N/A" className={inCls} style={inStyle} /></div>
            </div>
          </div>

          <p className="text-[8px] font-bold text-slate-400 px-1 leading-tight">Your info is visible to coaches and managers on your teams.</p>
        </SettingsModal>
      )}

      {/* Add Child popup */}
      {addChildOpen && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setAddChildOpen(false)} />
          <div className="relative z-[90] w-[88%] max-w-xs bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="p-5 bg-primary/5 text-primary flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center"><Icons.Users size={16} /></div>
                <div>
                  <h3 className="text-base font-black uppercase italic leading-none">Add Child</h3>
                  <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">Register your child player</p>
                </div>
              </div>
              <button onClick={() => setAddChildOpen(false)} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className={fieldLabel}>First Name</label>
                <input value={child.firstName} onChange={(e) => setChild(prev => ({ ...prev, firstName: e.target.value }))} placeholder="First name" className="w-full h-12 bg-slate-50 rounded-xl px-4 text-xs font-bold text-slate-700 border-none focus:ring-2 focus:ring-primary/20 outline-none" style={{ fontSize: 16 }} />
              </div>
              <div className="space-y-2">
                <label className={fieldLabel}>Last Name</label>
                <input value={child.lastName} onChange={(e) => setChild(prev => ({ ...prev, lastName: e.target.value }))} placeholder="Last name" className="w-full h-12 bg-slate-50 rounded-xl px-4 text-xs font-bold text-slate-700 border-none focus:ring-2 focus:ring-primary/20 outline-none" style={{ fontSize: 16 }} />
              </div>
              <button disabled={!child.firstName.trim() || !child.lastName.trim()} onClick={() => { const c = addChild(child.firstName, child.lastName, name); setAddChildOpen(false); onToast(`${c.name} added \u2713`, 'info'); }} className="w-full h-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-[11px] shadow-lg shadow-primary/10 active:scale-[0.98] transition-all disabled:opacity-40 disabled:active:scale-100">Add Child</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Position popup */}
      {addPosOpen && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setAddPosOpen(false)} />
          <div className="relative z-[90] w-[88%] max-w-xs bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="p-5 bg-primary/5 text-primary flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center"><Icons.Activity size={16} /></div>
                <div>
                  <h3 className="text-base font-black uppercase italic leading-none">Add Position</h3>
                  <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">Shown below your name</p>
                </div>
              </div>
              <button onClick={() => setAddPosOpen(false)} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className={fieldLabel}>Position</label>
                <input value={posInput} onChange={(e) => setPosInput(e.target.value)} placeholder="e.g. Striker" className="w-full h-12 bg-slate-50 rounded-xl px-4 text-xs font-bold text-slate-700 border-none focus:ring-2 focus:ring-primary/20 outline-none" style={{ fontSize: 16 }} />
              </div>
              <div className="flex flex-wrap gap-2">
                {['Goalkeeper', 'Defender', 'Midfielder', 'Forward', 'Striker', 'Winger', 'Captain', 'Head Coach', 'Manager'].map(q => (
                  <button key={q} onClick={() => setPosInput(q)} className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 ${posInput === q ? 'bg-primary text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{q}</button>
                ))}
              </div>
              <button disabled={!posInput.trim()} onClick={() => { setPositions(prev => [...prev, posInput.trim()]); setAddPosOpen(false); onToast('Position added \u2713', 'info'); }} className="w-full h-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-[11px] shadow-lg shadow-primary/10 active:scale-[0.98] transition-all disabled:opacity-40 disabled:active:scale-100">Add Position</button>
            </div>
          </div>
        </div>
      )}

      {/* Assign-to-team popup */}
      {assignChild && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setAssignChild(null)} />
          <div className="relative z-[90] w-[88%] max-w-xs bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="p-5 bg-primary/5 text-primary flex items-start justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><Icons.Users size={16} /></div>
                <div className="min-w-0">
                  <h3 className="text-base font-black uppercase italic leading-none truncate">Add to Team</h3>
                  <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1 truncate">Pick a team for {assignChild.name}</p>
                </div>
              </div>
              <button onClick={() => setAssignChild(null)} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
            </div>
            <div className="p-4 space-y-2 max-h-[50vh] overflow-y-auto no-scrollbar">
              {TEAMS.map(tm => (
                <button key={tm.id} onClick={() => { linkChildToTeam(assignChild.id, tm.id, tm.name); onToast(`${assignChild.name} added to ${tm.name} \u2713`, 'info'); setAssignChild(null); }} className="w-full flex items-center gap-3 p-3 bg-slate-50 rounded-2xl hover:bg-slate-100 active:scale-[0.99] transition-all text-left">
                  <MCr team={tm} size={40} rounded="rounded-xl" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-black uppercase italic text-slate-900 leading-none truncate">{tm.name}</h4>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{tm.age} · {tm.sport}</p>
                  </div>
                  <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {active === 'Notifications' && (
        <SettingsModal item={MENU[1]} onClose={() => setActive(null)} onSave={() => { setActive(null); onToast('Notifications saved \u2713', 'info'); }}>
          {Object.keys(notif).map(k => <PToggleRow key={k} label={k} on={notif[k]} onClick={() => setNotif(prev => ({ ...prev, [k]: !prev[k] }))} />)}
        </SettingsModal>
      )}

      {active === 'Privacy & Security' && (
        <SettingsModal item={MENU[2]} onClose={() => setActive(null)}>
          {/* Legal documents */}
          <div className="space-y-2.5">
            <button onClick={() => setLegalDoc('privacy')} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all text-left">
              <span className="flex-1 text-[11px] font-black uppercase tracking-widest text-slate-700">Privacy Policy</span>
              <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
            </button>
            <button onClick={() => setLegalDoc('terms')} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all text-left">
              <span className="flex-1 text-[11px] font-black uppercase tracking-widest text-slate-700">Terms of Service</span>
              <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
            </button>
          </div>

          {/* Change Password */}
          <div className="pt-2">
            <button onClick={() => setPwOpen(!pwOpen)} className="w-full h-12 rounded-2xl bg-slate-50 text-slate-700 text-[11px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">{pwOpen ? 'Cancel' : 'Change Password'}</button>
            {pwOpen && (
              <div className="space-y-3 pt-3 anim-expand">
                <div className="space-y-2"><label className={fieldLabel}>Current Password</label><div className="relative"><Icons.Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input type="password" placeholder="••••••••" className={inputCls} style={{ fontSize: 16 }} /></div></div>
                <div className="space-y-2"><label className={fieldLabel}>New Password</label><div className="relative"><Icons.Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" className={inputCls} style={{ fontSize: 16 }} /></div></div>
                <div className="flex gap-1.5">{[1, 2, 3, 4].map(i => <div key={i} className="h-1.5 flex-1 rounded-full transition-colors" style={{ background: i <= strength ? sColors[strength] : '#e2e8f0' }} />)}</div>
                {pw && <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: sColors[strength] }}>{sLabels[strength]}</p>}
                <button onClick={() => { setPwOpen(false); setPw(''); onToast('Password updated \u2713', 'info'); }} className="w-full h-11 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Update Password</button>
              </div>
            )}
          </div>

          {/* Delete Account */}
          <div className="pt-4 border-t border-slate-100">
            {!delOpen ? (
              <button onClick={() => setDelOpen(true)} className="w-full h-12 rounded-2xl bg-red-50 text-red-500 text-[11px] font-black uppercase tracking-widest hover:bg-red-100 transition-all">Delete Account</button>
            ) : (
              <div className="space-y-3 anim-expand">
                <p className="text-[11px] font-medium text-slate-500 leading-relaxed">This permanently deletes your account and all data. Confirm your password to continue.</p>
                <div className="relative"><Icons.Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input type="password" placeholder="••••••••" className={inputCls} style={{ fontSize: 16 }} /></div>
                <div className="flex gap-2">
                  <button onClick={() => setDelOpen(false)} className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest">Cancel</button>
                  <button onClick={() => { setDelOpen(false); setActive(null); onToast('Account deletion requested', 'info'); }} className="flex-1 h-11 rounded-xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete Permanently</button>
                </div>
              </div>
            )}
          </div>
        </SettingsModal>
      )}

      {legalDoc && window.LegalDocModal && <window.LegalDocModal doc={legalDoc} onClose={() => setLegalDoc(null)} />}

      {active === 'Subscription' && (
        <SettingsModal item={MENU[3]} onClose={() => setActive(null)}>
          <div className="p-6 rounded-[2rem] text-white relative overflow-hidden" style={{ background: '#0a004f' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 rounded-full blur-2xl -mr-12 -mt-12" />
            <span className="inline-block bg-primary text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-full mb-2">Current Plan</span>
            <h3 className="text-xl font-black uppercase italic">Pro Member</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">$9.99 / Month</p>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Next billing: May 12, 2026</span>
              <button className="text-[9px] font-black text-primary-foreground uppercase" style={{ color: '#a0b8ff' }}>Manage</button>
            </div>
          </div>
          <button onClick={() => setBillingOpen(true)} className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-900 hover:bg-slate-100 transition-all">View Billing History</button>
        </SettingsModal>
      )}

      {billingOpen && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setBillingOpen(false)} />
          <div className="relative z-[90] w-[92%] max-w-sm max-h-full flex flex-col bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="p-5 bg-primary/5 text-primary shrink-0 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center"><Icons.CreditCard size={16} /></div>
                <div>
                  <h3 className="text-base font-black uppercase italic leading-none">Billing History</h3>
                  <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">Pro Member · $9.99 / month</p>
                </div>
              </div>
              <button onClick={() => setBillingOpen(false)} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0"><Icons.X size={16} /></button>
            </div>
            <div className="p-4 flex-1 overflow-y-auto no-scrollbar space-y-2" style={{ maxHeight: '23.5rem' }}>
              {BILLING.map((b, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary/10 text-primary"><Icons.CreditCard size={15} /></div>
                    <div>
                      <p className="text-xs font-black text-slate-900 uppercase italic tracking-tight">{b.date}</p>
                      <p className="text-[8px] font-black uppercase tracking-widest mt-0.5 text-primary">{b.status}</p>
                    </div>
                  </div>
                  <span className="text-sm font-black text-slate-900 tabular-nums">{b.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {active === 'App Settings' && (
        <SettingsModal item={MENU[4]} onClose={() => setActive(null)}>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl"><span className="text-xs font-black uppercase italic text-slate-700">Dark Mode</span><span className="text-[8px] font-bold border border-slate-200 bg-white text-slate-500 uppercase px-2 py-1 rounded-full tracking-widest">System</span></div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl"><span className="text-xs font-black uppercase italic text-slate-700">Language</span><span className="text-[10px] font-black text-primary uppercase tracking-widest">English (US)</span></div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl"><span className="text-xs font-black uppercase italic text-slate-700">App Version</span><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">v1.0.4</span></div>
        </SettingsModal>
      )}
    </div>
  );
}

function TeamScheduleBoard({ team, events, canAdd, onToast, onBack }) {
  const [view, setView] = React.useState('week');
  const [selDate, setSelDate] = React.useState(2);
  const [expandedId, setExpandedId] = React.useState(null);
  const [add, setAdd] = React.useState(false);
  const [loc, setLoc] = React.useState(null);
  const [extra, setExtra] = React.useState([]);
  const allEvents = [...events, ...extra];
  const WD = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const weekDays = Array.from({ length: 7 }, (_, i) => { const d = new Date(2026, 5, 2 + i); return { day: d.getDate(), label: WD[d.getDay()] }; });
  const dayEventsFor = (d) => allEvents.filter(e => e.date === schKey(d));
  const selEvents = dayEventsFor(selDate);
  const firstDow = new Date(2026, 5, 1).getDay();

  const DayCard = ({ wd, small }) => {
    const sel = selDate === wd.day;
    const evs = dayEventsFor(wd.day);
    const counts = {}; evs.forEach(e => { const t = schNorm(e.type); counts[t] = (counts[t] || 0) + 1; });
    const entries = Object.entries(counts);
    return (
      <button onClick={() => setSelDate(wd.day)} className={`${small ? 'p-3 rounded-[1.5rem]' : 'p-4 rounded-[2rem]'} text-left transition-all active:scale-95 ${sel ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-white shadow-sm'}`}>
        <div className="flex justify-between items-start mb-2">
          <span className={`${small ? 'text-[8px]' : 'text-[11px]'} font-black uppercase tracking-widest ${sel ? 'text-white' : 'text-slate-900'}`}>{wd.label}</span>
          <span className={`${small ? 'text-xs' : 'text-base'} font-black italic ${sel ? 'text-white' : 'text-slate-900'}`}>{wd.day}</span>
        </div>
        {entries.length ? (
          <div className="flex flex-wrap gap-1">{entries.map(([t, c]) => { const [bg, tc] = SCH_CHIP[t] || SCH_CHIP.event; return <span key={t} className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[9px] font-black ring-1 ring-white/60 ${sel ? 'bg-white ' + tc : bg + ' ' + tc}`}>{c}</span>; })}</div>
        ) : <span className={`${small ? 'text-[8px]' : 'text-[10px]'} font-bold italic ${sel ? 'text-white/50' : 'text-slate-300'}`}>No events</span>}
      </button>
    );
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.StatusBar />
      <div className="p-4 flex items-center gap-3 border-b border-slate-100 shrink-0">
        <button onClick={onBack} className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 active:scale-90 transition-all"><Icons.ChevronLeft size={20} /></button>
        <h2 className="text-lg font-black text-slate-900 uppercase italic flex-1">Team Schedule</h2>
        {canAdd && <button onClick={() => setAdd(true)} className="flex items-center gap-1 px-3 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all"><Icons.Plus size={12} />Add Event</button>}
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="px-4 pt-4">
          <div className="bg-slate-50 rounded-[2rem] p-5 border border-primary/25" style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="font-black text-slate-900 uppercase italic text-lg flex items-center gap-1">June 2026 <Icons.ChevronDown size={16} /></div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{view === 'month' ? 'Full Month View' : '7-Day Week View'}</p>
              </div>
              <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                <button onClick={() => setView('week')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${view === 'week' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Week</button>
                <button onClick={() => setView('month')} className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${view === 'month' ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>Month</button>
              </div>
            </div>
            {(() => {
              const bi = bbWeekIndex(keyFor(selDate));
              if (bi < 0) return null;
              const [bname, bphase] = BUILD_BLOCKS.blocks[bi];
              return (
                <button onClick={() => setBbSheet(true)} className="w-full flex items-center gap-3 rounded-[15px] px-3.5 py-2.5 mb-5 text-left active:scale-[0.99] transition-all" style={{ background: '#0a004f' }}>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] font-black uppercase tracking-[0.13em] text-white truncate">{bname} · {bphase}</span>
                    <span className="block text-[8px] font-extrabold uppercase tracking-[0.13em] mt-1.5" style={{ color: '#9db4ff' }}>{bbRange(bi)} · Week {bi + 1} of {BUILD_BLOCKS.blocks.length}</span>
                  </span>
                  <span className="flex gap-1 ml-auto shrink-0">
                    {BUILD_BLOCKS.blocks.map((_, i) => (
                      <span key={i} className="w-[7px] h-[7px] rounded-full" style={i === bi ? { background: '#fff', boxShadow: '0 0 0 2.5px rgba(47,107,255,0.5)' } : { background: i < bi ? '#2f6bff' : 'rgba(255,255,255,0.24)' }} />
                    ))}
                  </span>
                  <Icons.ChevronRight size={14} style={{ color: '#9db4ff' }} className="shrink-0" />
                </button>
              );
            })()}

            {view === 'month' ? (
              <>
                <div className="grid grid-cols-7 gap-2 mb-3">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="text-[10px] font-black text-slate-400 text-center">{d}</div>)}</div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: firstDow }).map((_, i) => <div key={'b' + i} />)}
                  {Array.from({ length: 30 }).map((_, i) => { const day = i + 1; const has = allEvents.some(e => e.date === schKey(day)); const sel = selDate === day; return <button key={day} onClick={() => setSelDate(day)} className={`aspect-square rounded-2xl flex flex-col items-center justify-center text-xs font-bold relative transition-all active:scale-90 ${sel ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>{day}{has && !sel && <div className="absolute bottom-1.5 w-1 h-1 bg-primary rounded-full" />}</button>; })}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">{weekDays.slice(0, 4).map((wd, i) => <DayCard key={i} wd={wd} />)}</div>
                <div className="grid grid-cols-3 gap-3">{weekDays.slice(4, 7).map((wd, i) => <DayCard key={i} wd={wd} small />)}</div>
              </div>
            )}
          </div>
        </div>
        <div className="space-y-4 mt-4">
          <div className="flex items-center justify-between px-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Events for June {selDate}</h3>
            <span className="text-[8px] font-bold border border-slate-200 text-slate-900 rounded-full px-2 py-1 uppercase tracking-widest">{selEvents.length} Event{selEvents.length === 1 ? '' : 's'}</span>
          </div>
          <div className="px-4 space-y-3">
            {selEvents.length ? selEvents.map(ev => (
              <ScheduleEventCard key={ev.id} ev={ev} expanded={expandedId === ev.id} onToggle={() => setExpandedId(expandedId === ev.id ? null : ev.id)} onRsvp={() => {}} onLocation={setLoc} onViewAll={() => {}} canRsvp={false} />
            )) : (
              <div className="p-12 text-center bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                <Icons.Calendar size={40} className="text-slate-200 mx-auto mb-3" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No events scheduled for this day</p>
              </div>
            )}
          </div>
        </div>
      </div>
      {add && <window.EventSheet mode="create" defaultDay={selDate} onClose={() => setAdd(false)} onToast={onToast} onSave={(ev) => { setExtra(x => [...x, ev]); setExpandedId(ev.id); }} />}
      {loc && <LocationModal ev={loc} onClose={() => setLoc(null)} />}
    </div>
  );
}

window.TeamScheduleBoard = TeamScheduleBoard;
window.ScheduleScreen = ScheduleScreen;
window.GamesScreen = GamesScreen;
window.ChatScreen = ChatScreen;
window.ProfileScreen = ProfileScreen;
window.AddEventModal = AddEventModal;
