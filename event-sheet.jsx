// Unified event sheet — create + edit, type-conditional blocks, sport-aware labels.
const sportCfg = (sport) => VAULTE.sportCfg(sport);
const TIME_OPTIONS = (() => {
  const out = [];
  for (let h = 6; h <= 21; h++) {
    ['00', '15', '30', '45'].forEach(m => {
      const ampm = h < 12 ? 'AM' : 'PM';
      const hh = h % 12 === 0 ? 12 : h % 12;
      out.push(`${hh}:${m} ${ampm}`);
    });
  }
  return out;
})();
const TEST_TEMPLATES = ['Fitness Battery', 'Speed & Agility', 'Strength Benchmarks', 'Skills Assessment', 'Medical Screening', 'Custom Template'];

function ESLabel({ children }) {
  return <label className="block text-[11px] font-black text-slate-900 uppercase italic tracking-[0.18em] px-1 mb-2">{children}</label>;
}
function ESField({ label, value, onChange, placeholder, textarea }) {
  const cls = "w-full bg-white rounded-2xl px-4 text-sm font-bold text-slate-800 focus:outline-none focus:ring-[3px] focus:ring-[#2f6bff]/15 transition-all placeholder:text-slate-400";
  return (
    <div>
      <ESLabel>{label}</ESLabel>
      {textarea
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls + ' min-h-[84px] py-3 resize-none'} style={{ border: '1.5px solid #0a004f', fontSize: 16 }} />
        : <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls + ' h-[50px]'} style={{ border: '1.5px solid #0a004f', fontSize: 16 }} />}
    </div>
  );
}
function ESSection({ title, children }) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-2.5">
        <span className="text-[10px] font-black uppercase italic tracking-[0.18em]" style={{ color: '#2f6bff' }}>{title}</span>
        <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
      </div>
      <div className="grid gap-3 pl-3" style={{ borderLeft: '4px solid #2f6bff' }}>{children}</div>
    </div>
  );
}

function EventSheet({ mode = 'create', event, teamId, defaultDay = 2, fromResults = false, onClose, onSave, onToast }) {
  const teams = (typeof TEAMS !== 'undefined' ? TEAMS : []);
  const team = teams.find(t => t.id === (teamId || (event && event.team))) || teams[0] || { name: 'My Team', sport: 'Other' };
  const cfg = sportCfg(team.sport);
  const isRace = cfg.kinds.includes('RACE') && !cfg.kinds.includes('H2H');

  const TYPES = [
    ['training', 'Training', 'Activity'],
    ['game', cfg.matchLabel, 'Trophy'],
    ['meeting', 'Meeting', 'Users'],
    ['event', 'Event', 'PartyPopper'],
    ['custom', 'Custom', 'Edit'],
    ['testing', 'Testing', 'Clipboard'],
  ];

  const WD = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const seedDay = (() => {
    if (event && event.date && /^\d{4}-\d{2}-\d{2}$/.test(event.date)) return parseInt(event.date.slice(8), 10);
    const m = event && event.date && String(event.date).match(/(\d{1,2})/);
    return m ? parseInt(m[1], 10) : defaultDay;
  })();

  const [type, setType] = React.useState(event ? (event.kind === 'event' ? (event.evType || 'event') : (event.type || 'game')) : 'training');
  const [title, setTitle] = React.useState(event ? (event.title || (event.away ? `Vs ${event.away}` : '')) : '');
  const [day, setDay] = React.useState(seedDay);
  const [dateLabel, setDateLabel] = React.useState(event && event.date && !/^\d{4}-/.test(event.date) ? event.date : null);
  const [dpOpen, setDpOpen] = React.useState(false);
  const [tmOpen, setTmOpen] = React.useState(false);
  const [time, setTime] = React.useState(event ? (/^ft$/i.test(event.time || '') ? '' : (event.time || '')) : '6:00 PM');
  const [location, setLocation] = React.useState(event ? (event.location === 'TBD' ? '' : (event.location || '')) : '');
  const [locMode, setLocMode] = React.useState('');
  const [repeat, setRepeat] = React.useState(false);
  const [repeatDays, setRepeatDays] = React.useState([]);
  const [notes, setNotes] = React.useState(event ? (event.notes || '') : '');
  const [home, setHome] = React.useState(event ? (event.home || team.name) : team.name);
  const [away, setAway] = React.useState(event ? (event.away || '') : '');
  const [competition, setCompetition] = React.useState(event ? (event.competition || '') : '');
  const [heat, setHeat] = React.useState(event ? (event.heat || '') : '');
  const [lane, setLane] = React.useState(event ? (event.lane || '') : '');
  const [metrics, setMetrics] = React.useState(() => (event && event.metrics && event.metrics.length) ? event.metrics : [window.newMetric()]);
  const [selfInput, setSelfInput] = React.useState(event && event.selfInput != null ? event.selfInput : true);
  const [hs, setHs] = React.useState(event && event.hs != null ? String(event.hs) : '');
  const [as, setAs] = React.useState(event && event.as != null ? String(event.as) : '');

  const dObj = new Date(2026, 5, day);
  const dateFull = dateLabel || dObj.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  const dateShort = dateLabel || dObj.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
  const firstDow = (new Date(2026, 5, 1).getDay() + 6) % 7;
  const isMatch = type === 'game';
  const inPast = !!(event && event.date && (/^\d{4}-/.test(event.date) ? event.date < '2026-06-02' : /may|apr|mar/i.test(event.date)));
  const showScore = isMatch && (fromResults || inPast || (event && event.hs != null));
  const canSubmit = !!title.trim() && !!dateFull && !!time.trim();

  const submit = () => {
    if (!canSubmit) return;
    const iso = `2026-06-${String(day).padStart(2, '0')}`;
    const payload = {
      id: event ? event.id : 'e' + Date.now(),
      type, title: title.trim(), time: time.trim(),
      date: dateLabel && event ? event.date : iso,
      dateLabel: dateLabel || dObj.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' }),
      dnum: String(day).padStart(2, '0'), day: WD[dObj.getDay()],
      location: location.trim() || 'TBD', team: team.id, notes: notes.trim(), rsvp: event ? event.rsvp : null,
      repeat, repeatDays,
    };
    if (isMatch) {
      Object.assign(payload, isRace
        ? { meet: competition.trim(), heat: heat.trim(), lane: lane.trim(), competition: competition.trim() }
        : { home: home.trim() || team.name, away: away.trim(), competition: competition.trim() });
      const h = parseInt(hs, 10), a = parseInt(as, 10);
      if (!isNaN(h) && !isNaN(a)) { payload.hs = Math.max(0, h); payload.as = Math.max(0, a); }
    }
    if (type === 'testing') { payload.metrics = metrics; payload.selfInput = selfInput; }
    onSave && onSave(payload);
    onClose && onClose();
    onToast && onToast(mode === 'edit' ? 'Event updated \u2713' : 'Event scheduled \u2713', 'success');
  };

  const subtitle = isMatch
    ? (isRace ? (competition || cfg.matchLabel) : `${home || team.name} vs ${away || 'TBC'}`)
    : (dateLabel || dObj.toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric' }));

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm max-h-[88%] flex flex-col bg-white rounded-[26px] shadow-2xl overflow-hidden anim-modal-solid">
        <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute pointer-events-none" style={{ top: -70, right: -40, width: 210, height: 210, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
          <div className="relative z-10 flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-[20px] font-black italic uppercase text-white leading-none tracking-[-0.01em]">{mode === 'edit' ? 'Edit Event' : 'Create Event'}</h3>
              <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-2 truncate" style={{ color: '#7ea2ff' }}>{subtitle}</p>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={15} /></button>
          </div>
        </div>

        <div className="px-5 py-4 overflow-y-auto flex-1 no-scrollbar space-y-4">
          <div>
            <ESLabel>Event Type</ESLabel>
            <div className="grid grid-cols-3 gap-2">
              {TYPES.map(([k, l, ic]) => {
                const I = Icons[ic] || Icons.Calendar;
                const on = type === k;
                return (
                  <button key={k} onClick={() => setType(k)} className="py-3 rounded-2xl transition-all flex flex-col items-center gap-1.5" style={on ? { border: '1.5px solid #2f6bff', background: '#eef3ff', color: '#2f6bff' } : { border: '1.5px solid #e2e8f0', color: '#94a3b8' }}>
                    <I size={16} />
                    <span className="text-[8px] font-black uppercase tracking-tight">{l}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {isMatch && (
            <ESSection title={isRace ? (cfg.matchLabel === 'Meet' ? 'Meet' : 'Regatta') : 'Fixture'}>
              {isRace ? (
                <React.Fragment>
                  <ESField label={cfg.matchLabel === 'Meet' ? 'Meet Name' : 'Regatta Name'} value={competition} onChange={setCompetition} placeholder={cfg.matchLabel === 'Meet' ? 'e.g. Regional Champs' : 'e.g. Winter Regatta'} />
                  <div className="grid grid-cols-2 gap-3">
                    <ESField label="Heat (Optional)" value={heat} onChange={setHeat} placeholder="e.g. Heat 2" />
                    <ESField label="Lane (Optional)" value={lane} onChange={setLane} placeholder="e.g. 4" />
                  </div>
                </React.Fragment>
              ) : (
                <React.Fragment>
                  <ESField label="Home Team" value={home} onChange={setHome} placeholder="Home team" />
                  <ESField label="Away Team" value={away} onChange={setAway} placeholder="Opponent" />
                  <ESField label="Competition (Optional)" value={competition} onChange={setCompetition} placeholder="e.g. League Round 8" />
                </React.Fragment>
              )}
            </ESSection>
          )}

          <div>
            <ESLabel>Title <span style={{ color: '#e5484d' }}>*</span></ESLabel>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={isMatch ? 'e.g. Vs Northshore Albion' : 'e.g. Tactical Drill'} className="w-full bg-transparent px-0.5 pb-2.5 font-black tracking-[-0.02em] text-slate-900 focus:outline-none placeholder:text-slate-400 placeholder:text-[15px] placeholder:font-extrabold" style={{ borderBottom: '2px solid #0a004f', fontSize: 21, lineHeight: 1.15 }} />
          </div>

          <div className="grid grid-cols-2 gap-4">
          <div>
            <ESLabel>Date <span style={{ color: '#e5484d' }}>*</span></ESLabel>
            <div className="relative">
              <button type="button" onClick={() => { setDpOpen(!dpOpen); setTmOpen(false); }} className="w-full px-0.5 pb-2.5 flex items-center justify-between gap-1.5 text-left transition-all" style={{ borderBottom: '1.5px solid #0a004f' }}>
                <span className="text-[15px] font-extrabold text-slate-900 tracking-[-0.01em] truncate">{dateShort}</span>
                <Icons.ChevronDown size={15} className={`text-slate-400 shrink-0 transition-transform ${dpOpen ? 'rotate-180' : ''}`} />
              </button>
              {dpOpen && (
                <div className="absolute left-0 top-[42px] z-30 bg-white rounded-2xl shadow-xl p-4 space-y-3 anim-fade" style={{ border: '1.5px solid #0a004f', width: 250 }}>
                  <span className="text-[12px] font-black text-slate-900 uppercase tracking-[0.15em]">June 2026</span>
                  <div className="grid grid-cols-7 gap-1">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} className="text-center text-[9px] font-black text-slate-300 uppercase">{d}</div>)}</div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDow }).map((_, i) => <div key={'e' + i} />)}
                    {Array.from({ length: 30 }).map((_, i) => {
                      const n = i + 1, on = !dateLabel && n === day;
                      return <button key={n} onClick={() => { setDay(n); setDateLabel(null); setDpOpen(false); }} className="aspect-square rounded-xl text-[11px] font-bold flex items-center justify-center transition-all" style={on ? { background: '#0a004f', color: '#fff' } : { color: '#475569' }}>{n}</button>;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <ESLabel>Time <span style={{ color: '#e5484d' }}>*</span></ESLabel>
            <div className="relative">
              <button type="button" onClick={() => { setTmOpen(o => !o); setDpOpen(false); }} className="w-full px-0.5 pb-2.5 flex items-center justify-between gap-1.5 text-left" style={{ borderBottom: '1.5px solid #0a004f' }}>
                <span className="text-[15px] font-extrabold tracking-[-0.01em] truncate" style={{ color: time ? '#0f172a' : '#94a3b8' }}>{time || 'Set time'}</span>
                <Icons.ChevronDown size={15} className={`text-slate-400 shrink-0 transition-transform ${tmOpen ? 'rotate-180' : ''}`} />
              </button>
              {tmOpen && (
                <div className="absolute left-0 right-0 top-[42px] z-40 bg-white rounded-2xl shadow-xl overflow-hidden anim-fade" style={{ border: '1.5px solid #0a004f' }}>
                  <div className="max-h-44 overflow-y-auto no-scrollbar">
                    {TIME_OPTIONS.map((t, i) => {
                      const on = t === time;
                      return (
                        <button key={t} type="button" onClick={() => { setTime(t); setTmOpen(false); }} className="w-full flex items-center gap-2 px-3.5 h-9 text-left active:opacity-70 transition-opacity" style={{ background: on ? '#eef3ff' : '#fff', borderTop: i ? '1px solid #e8edf4' : undefined }}>
                          <span className="flex-1 text-[12px] font-bold" style={{ color: on ? '#2f6bff' : '#334155' }}>{t}</span>
                          {on && <Icons.Check size={13} stroke={3} style={{ color: '#2f6bff' }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>

          {type === 'testing' && (
            <window.TestingSetup metrics={metrics} setMetrics={setMetrics} selfInput={selfInput} setSelfInput={setSelfInput} />
          )}

          <div>
            <ESLabel>Location</ESLabel>
            <div className="flex items-center gap-2.5 px-0.5 pb-2.5" style={{ borderBottom: '1.5px solid #0a004f' }}>
              <Icons.Pin size={17} style={{ color: '#0a004f' }} className="shrink-0" />
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Memorial Stadium" className="flex-1 min-w-0 bg-transparent text-[15px] font-extrabold tracking-[-0.01em] text-slate-900 focus:outline-none placeholder:text-slate-400" style={{ fontSize: 16 }} />
              <button type="button" onClick={() => onToast && onToast('Search for an address', 'info')} className="shrink-0 active:scale-90 transition-all"><Icons.Search size={16} style={{ color: '#94a3b8' }} /></button>
            </div>
            <div className="mt-3 flex gap-2">
              {[{ k: 'current', label: 'My Location', icon: 'Locate' }, { k: 'map', label: 'Set Location', icon: 'MapTrifold' }].map(o => {
                const on = locMode === o.k;
                const I = Icons[o.icon];
                return (
                  <button key={o.k} type="button" onClick={() => {
                    setLocMode(o.k);
                    if (o.k === 'current') { setLocation('Current Location'); onToast && onToast('Using your current location', 'info'); }
                    else { onToast && onToast('Drop a pin on the map', 'info'); }
                  }} className="flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[9px] font-black uppercase tracking-[0.14em] active:scale-95 transition-all" style={on ? { background: '#2f6bff', color: '#fff' } : { border: '1.5px solid #dbe3f5', color: '#64748b' }}>
                    <I size={13} stroke={2.6} />{o.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <ESLabel>Schedule</ESLabel>
            <div className="grid grid-cols-2 gap-2 -mt-1">
              {[[false, 'One-off'], [true, 'Repeats Weekly']].map(([v, l]) => (
                <button key={l} type="button" onClick={() => setRepeat(v)} className="h-[38px] rounded-xl text-[9.5px] font-black uppercase tracking-[0.15em] transition-all active:scale-[0.98]" style={repeat === v ? { background: '#0a004f', color: '#fff', border: '1.5px solid #0a004f' } : { border: '1.5px solid #dbe3f5', color: '#64748b' }}>{l}</button>
              ))}
            </div>
            {repeat && (
              <div className="anim-expand">
                <ESLabel>Repeat On</ESLabel>
                <div className="grid grid-cols-7 gap-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => {
                    const on = repeatDays.includes(d);
                    return <button key={d} type="button" onClick={() => setRepeatDays(prev => on ? prev.filter(x => x !== d) : [...prev, d])} className="h-9 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all" style={on ? { background: '#2f6bff', color: '#fff' } : { background: '#f1f5f9', color: '#94a3b8' }}>{d}</button>;
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            <ESLabel>Notes</ESLabel>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Wear home colours" rows={2} className="w-full bg-transparent px-0.5 pb-2.5 text-[15px] font-bold tracking-[-0.01em] text-slate-900 resize-none focus:outline-none placeholder:text-slate-400" style={{ borderBottom: '1.5px solid #0a004f', fontSize: 16 }} />
          </div>

          {showScore && (
            <ESSection title={cfg.scoreWord}>
              <div className="grid grid-cols-2 gap-3">
                <ESField label={isRace ? 'Our Placing' : (home || 'Home')} value={hs} onChange={setHs} placeholder="–" />
                <ESField label={isRace ? 'Field Size' : (away || 'Away')} value={as} onChange={setAs} placeholder="–" />
              </div>
              <p className="text-[10.5px] font-semibold text-slate-500 leading-relaxed">Leave the scores empty to keep this match in Upcoming. Entering both marks it finished.</p>
            </ESSection>
          )}
        </div>

        <div className="p-4 shrink-0 bg-white" style={{ borderTop: '1.5px solid #e8edf4' }}>
          <button onClick={submit} disabled={!canSubmit} className="w-full h-14 rounded-full text-[11px] font-black uppercase tracking-[0.16em] transition-all active:scale-[0.98] flex items-center justify-center gap-2" style={canSubmit ? { background: '#0a004f', color: '#fff' } : { background: '#e2e8f0', color: '#94a3b8' }}>
            {mode === 'edit' ? 'Save Changes' : 'Confirm & Schedule'}
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { EventSheet, sportCfg });
