// ============ Vaulte — App wiring, navigation, scaling stage ============
// Flatten UI + Cards helpers onto window so screens that reference them bare
// (SectionLabel, EventCard, AnnouncementCard, …) resolve across babel scopes.
Object.assign(window, window.UI, window.Cards);

const { useState: useS, useEffect: useE, useRef: useR } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "role": "coach",
  "framed": true
}/*EDITMODE-END*/;

const ROLE_OPTIONS = ['coach', 'player', 'club', 'supporter'];
const ROLE_LABEL = { coach: 'Coach', player: 'Player', club: 'Club', supporter: 'Supporter' };

// Absence-reason dialog — shown before a "Can't Make It" RSVP is committed
function AbsenceModal({ onClose, onSubmit }) {
  const [reason, setReason] = useS('');
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-black/50 anim-fade" onClick={onClose} />
      <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden anim-modal">
        <div className="p-5 bg-primary/5 text-primary flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center"><Icons.Calendar size={16} /></div>
            <div>
              <h3 className="text-base font-black uppercase italic leading-none">Absence Reason</h3>
              <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest mt-1">Let your coach know why</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary active:scale-90 transition-all shrink-0 mt-0.5"><Icons.X size={16} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Reason for Absence</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Away with family this weekend"
              className="w-full min-h-[110px] p-4 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none font-medium text-slate-700 placeholder:text-slate-300" style={{ fontSize: 16 }} autoFocus />
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 h-12 rounded-2xl bg-slate-50 hover:bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 transition-all active:scale-[0.98]">Cancel</button>
            <button onClick={() => onSubmit(reason)} disabled={!reason.trim()} className="flex-1 h-12 rounded-2xl bg-primary text-white shadow-lg shadow-primary/10 font-black text-[10px] uppercase tracking-widest disabled:opacity-40 disabled:active:scale-100 active:scale-[0.98] transition-all">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Scaling stage: centers the phone and scales it to fit any viewport ----
function Stage({ framed, children }) {
  const wrapRef = useR(null);
  const W = framed ? 405 : 448;        // frame outer width (393+12) or max-w-md
  const H = 864;                        // 852 + 12 bezel
  const [scale, setScale] = useS(1);
  useE(() => {
    const fit = () => {
      const pad = 32;
      const s = Math.min(1, (window.innerWidth - pad) / W, (window.innerHeight - pad) / H);
      setScale(s > 0 ? s : 1);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [W, H]);
  return (
    <div className="h-[100dvh] w-full bg-slate-100 flex items-center justify-center overflow-hidden">
      <div ref={wrapRef} style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'center center' }}>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const role = ROLE_OPTIONS.includes(t.role) ? t.role : 'coach';

  const [loggedIn, setLoggedIn] = useS(false);
  const [tab, setTab] = useS('home');
  const [openTeam, setOpenTeam] = useS(null);
  const [showProfile, setShowProfile] = useS(false);
  const [inChat, setInChat] = useS(false);
  const [inLineups, setInLineups] = useS(false);
  const [autoCreate, setAutoCreate] = useS(false);
  const [absenceId, setAbsenceId] = useS(null);

  const [events, setEvents] = useS(EVENTS);
  const [announcements, setAnnouncements] = useS(ANNOUNCEMENTS);
  const liveAnnouncements = announcements.filter(annActive);
  const [toast, setToast] = useS(null);
  const toastRef = useR();

  // Supporter has no Teams tab — bounce off restricted views if role changes.
  useE(() => {
    if (role === 'supporter') { setOpenTeam(null); if (tab === 'teams') setTab('home'); }
  }, [role]);

  const onToast = (msg, kind = 'error') => {
    setToast({ msg, kind });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 3000);
  };
  const onRsvp = (id, status) => {
    const cur = events.find(e => e.id === id)?.rsvp;
    // Pressing "Absent" (when not already absent) requires a reason first.
    if (status === 'absent' && cur !== 'absent') { setAbsenceId(id); return; }
    setEvents(evs => evs.map(e => e.id === id ? { ...e, rsvp: e.rsvp === status ? null : status, reason: undefined } : e));
  };
  const submitAbsence = (reason) => {
    const r = reason.trim();
    setEvents(evs => evs.map(e => e.id === absenceId ? { ...e, rsvp: 'absent', reason: r } : e));
    // Surface this person in the team attendance "Absent" list with their reason.
    const me = PROFILES[role];
    if (me) window.__vaulteAbsences = [...(window.__vaulteAbsences || []).filter(a => a.name !== me.name), { name: me.name, pos: me.meta, reason: r }];
    setAbsenceId(null);
  };
  const onAddEvent = (ev) =>
    setEvents(evs => [...evs, ev]);
  const onDeleteEvent = (id) =>
    setEvents(evs => evs.filter(e => e.id !== id));
  const onDelete = (a) =>
    setAnnouncements(arr => arr.filter(x => x.id !== a.id));
  const onEditAnn = (id, patch) =>
    setAnnouncements(arr => arr.map(x => x.id === id ? { ...x, ...patch } : x));
  const onCreateAnn = (a) =>
    setAnnouncements(arr => [{ id: 'a' + Date.now(), date: 'Just now', own: true, sender: PROFILES[role] ? PROFILES[role].name : 'You', teamName: (TEAMS[0] && TEAMS[0].name) || '', ...a }, ...arr]);

  const goLogin = (r) => { setTweak('role', r || 'coach'); setLoggedIn(true); setTab('home'); setShowProfile(false); setOpenTeam(null); };
  const logout = () => { setLoggedIn(false); setShowProfile(false); setOpenTeam(null); setTab('home'); };

  // ---- New-announcement popup (shown once per announcement, on app open) ----
  const [annPopup, setAnnPopup] = useS(null);
  useE(() => {
    if (!loggedIn) { setAnnPopup(null); return; }
    let viewed;
    try { viewed = new Set(JSON.parse(localStorage.getItem('vaulte_viewed_announcements') || '[]')); } catch (e) { viewed = new Set(); }
    const unseen = liveAnnouncements.filter(a => !viewed.has(a.id));
    if (unseen.length) setAnnPopup(unseen);
  }, [loggedIn, role]);

  const unread = CHANNELS.reduce((n, c) => n + c.unread, 0);
  const ALL_TABS = [
    { id: 'home', label: 'Home', icon: 'Home' },
    { id: 'teams', label: 'Teams', icon: 'Users' },
    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
    { id: 'chat', label: 'Chat', icon: 'Message', badge: unread },
    { id: 'games', label: 'Matches', icon: 'Trophy' },
  ];
  const tabs = role === 'supporter' ? ALL_TABS.filter(x => x.id !== 'teams') : ALL_TABS;

  // ---- screen routing ----
  let screen;
  if (!loggedIn) {
    screen = <LoginScreen onLogin={goLogin} />;
  } else if (showProfile) {
    screen = <ProfileScreen role={role} onBack={() => setShowProfile(false)} onLogout={logout} onToast={onToast} />;
  } else if (openTeam) {
    screen = <TeamDetail team={openTeam} role={role} onBack={() => setOpenTeam(null)}
      announcements={liveAnnouncements} events={events} onRsvp={onRsvp} onAddEvent={onAddEvent} onDeleteEvent={onDeleteEvent} onDeleteAnn={onDelete} onEditAnn={onEditAnn} onToast={onToast} onLineupView={setInLineups} />;
  } else {
    const profileProps = { role, onProfile: () => setShowProfile(true), onToast };
    const goCreateEvent = () => { setTab('schedule'); setAutoCreate(true); };
    if (tab === 'home') {
      screen = role === 'supporter'
        ? <SupporterHome events={events} onRsvp={onRsvp} announcements={liveAnnouncements} onDelete={onDelete} onTab={setTab} {...profileProps} />
        : <HomeScreen events={events} onRsvp={onRsvp} announcements={liveAnnouncements} onDelete={onDelete} onEditAnn={onEditAnn} onCreateAnn={onCreateAnn} onTab={setTab} onNewEvent={goCreateEvent} {...profileProps} />;
    } else if (tab === 'teams') {
      screen = TEAMS.length === 1
        ? <TeamDetail team={TEAMS[0]} role={role} onBack={() => setTab('home')}
            announcements={liveAnnouncements} events={events} onRsvp={onRsvp} onAddEvent={onAddEvent} onDeleteEvent={onDeleteEvent} onDeleteAnn={onDelete} onEditAnn={onEditAnn} onToast={onToast} onLineupView={setInLineups} />
        : <TeamsScreen onOpenTeam={setOpenTeam} {...profileProps} />;
    } else if (tab === 'schedule') {
      screen = <ScheduleScreen events={events} onRsvp={onRsvp} onAddEvent={onAddEvent} onDeleteEvent={onDeleteEvent} autoCreate={autoCreate} onAutoCreateDone={() => setAutoCreate(false)} {...profileProps} />;
    } else if (tab === 'chat') {
      screen = <ChatScreen onConversation={setInChat} {...profileProps} />;
    } else if (tab === 'games') {
      screen = <GamesScreen events={events} {...profileProps} />;
    }
  }

  const showNav = loggedIn && !showProfile && !inChat && !inLineups;

  return (
    <>
      <Stage framed={t.framed}>
        <Shell.PhoneFrame framed={t.framed}>
          {screen}
          {showNav && <Shell.BottomNav tabs={tabs} active={openTeam ? 'teams' : tab} onChange={(t) => { setOpenTeam(null); setTab(t); }} />}
          {absenceId && <AbsenceModal onClose={() => setAbsenceId(null)} onSubmit={submitAbsence} />}
          {annPopup && <NewAnnouncementsModal items={annPopup} onClose={() => setAnnPopup(null)} />}
          <UI.Toast msg={toast?.msg} kind={toast?.kind} />
        </Shell.PhoneFrame>
      </Stage>

      <TweaksPanel title="Tweaks">
        <TweakSection label="View" />
        <TweakSelect label="User role" value={role}
          options={ROLE_OPTIONS.map(v => ({ value: v, label: ROLE_LABEL[v] }))}
          onChange={(v) => { setTweak('role', v); }} />
        <TweakToggle label="iPhone frame" value={t.framed}
          onChange={(v) => setTweak('framed', v)} />
        <TweakSection label="Session" />
        <TweakButton label={loggedIn ? 'Sign out → Login' : 'Skip login → App'}
          onClick={() => loggedIn ? logout() : goLogin(role)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
