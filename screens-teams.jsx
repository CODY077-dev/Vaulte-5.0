// ============ Teams + Team Detail (matched to repo Teams.tsx) ============
const { Modal: Mdl, ActionSheet, Avatar: TAv, Crest: TCr, PrimaryBtn: TPBtn, SecondaryBtn: TSBtn, PillBtn: TPill, IconBtn: TIBtn, RoleBadge: TRole, Input: TInput, FieldLabel: TFL, EVENT_STYLE: ESTYLE, Empty: TEmpty } = UI;

function TeamsScreen({ role, onOpenTeam, onProfile, onToast }) {
  const [sheet, setSheet] = React.useState(false);
  const [modal, setModal] = React.useState(null);
  const canCreate = role === 'coach' || role === 'club';
  const code = React.useMemo(() => Math.random().toString(36).substring(2, 5).toUpperCase() + '-' + Math.random().toString(36).substring(2, 5).toUpperCase(), []);
  const [joinCode, setJoinCode] = React.useState('');
  const [joinErr, setJoinErr] = React.useState('');
  const [joinDone, setJoinDone] = React.useState(false);
  const [joinStep, setJoinStep] = React.useState('code');
  const [joiningAs, setJoiningAs] = React.useState(null);
  const addedChildren = useAddedChildren();
  const resolveJoinTeam = () => TEAMS.find(t => t.code.toUpperCase() === joinCode.trim().toUpperCase()) || TEAMS[0];
  const [cName, setCName] = React.useState('');
  const [cSport, setCSport] = React.useState('Football');
  const [cDone, setCDone] = React.useState(false);
  const [sportOpen, setSportOpen] = React.useState(false);
  const SPORTS = VAULTE.SPORTS;
  const [cCopied, setCCopied] = React.useState(false);
  const closeJoin = () => { setModal(null); setJoinCode(''); setJoinErr(''); setJoinDone(false); setJoinStep('code'); setJoiningAs(null); };
  const closeCreate = () => { setModal(null); setCName(''); setCSport('Football'); setCDone(false); setCCopied(false); setSportOpen(false); };

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <Shell.VHeader title="My Teams" subtitle="Your Active Squads" right={(
        <button onClick={() => setSheet(true)} className="w-9 h-9 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-all"><Icons.Plus size={18} className="text-white" /></button>
      )} />
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="grid gap-4 px-4 pt-4">
          {TEAMS.map(t => (
            <button key={t.id} onClick={() => onOpenTeam(t)} className="w-full bg-white rounded-[1.75rem] border border-primary/60 shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left overflow-hidden group">
              <div className="flex items-center p-4 gap-4">
                <TCr team={t} size={64} rounded="rounded-xl" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-slate-900 text-sm uppercase italic leading-tight break-words">{t.name}</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="bg-slate-50 text-slate-400 text-[8px] font-black px-2 py-0.5 rounded-full tracking-widest leading-none">{t.members} MEMBERS</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"><Icons.ChevronRight size={20} className="text-slate-300 group-hover:text-primary transition-colors" /></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {sheet && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setSheet(false)} />
          <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl p-6 anim-modal">
            <h3 className="text-lg font-black uppercase italic text-slate-900 tracking-tight">Add a Team</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Join an existing team or create a new one</p>
            <div className="space-y-3 mt-5">
              <button onClick={() => { setSheet(false); setModal('join'); }} className="w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl text-left active:scale-[0.98] transition-all">
                <div className="w-12 h-12 rounded-2xl bg-slate-200/70 flex items-center justify-center text-slate-700 shrink-0"><Icons.LogIn size={22} /></div>
                <div className="flex-1 min-w-0"><p className="text-[13px] font-black uppercase italic text-slate-900 leading-tight">Join a Team</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Enter a team access code</p></div>
                <Icons.ChevronRight size={18} className="text-slate-300 shrink-0" />
              </button>
              {canCreate && (
                <button onClick={() => { setSheet(false); setModal('create'); }} className="w-full flex items-center gap-4 p-4 rounded-2xl text-left active:scale-[0.98] transition-all" style={{ background: '#0a004f' }}>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0"><Icons.Plus size={22} /></div>
                  <div className="flex-1 min-w-0"><p className="text-[13px] font-black uppercase italic text-white leading-tight">Create a Team</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Set up a new squad</p></div>
                  <Icons.ChevronRight size={18} className="text-white/40 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {modal === 'join' && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={closeJoin} />
          <div className="relative z-[70] w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
              <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
              <div className="relative z-10 flex items-center gap-3">
                {(joinStep === 'who' || joinStep === 'child') && (
                  <button onClick={() => setJoinStep(joinStep === 'child' ? 'who' : 'code')} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.ChevronLeft size={18} /></button>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">Join a Team</h3>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-2" style={{ color: '#9db4ff' }}>{joinStep === 'who' ? 'Who is joining?' : joinStep === 'child' ? 'Which child?' : joinDone ? "You're in" : 'Enter your access code'}</p>
                </div>
                <button onClick={closeJoin} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {joinDone ? (
                <div className="py-6 flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-3"><Icons.Check size={28} stroke={3} /></div>
                  <p className="text-sm font-black uppercase italic text-slate-900">You're in!</p>
                  <p className="text-[11px] font-medium text-slate-400 mt-1">Welcome to the team{joiningAs === 'child' ? ' \u2014 your child has been registered' : ''}.</p>
                </div>
              ) : joinStep === 'who' ? (
                <div className="space-y-3">
                  {[['myself', 'User', 'Myself', 'Join as a member'], ['child', 'Users', 'My Child', 'Register a child player']].map(([k, ic, t, sub]) => {
                    const I = Icons[ic];
                    return (
                      <button key={k} onClick={() => { setJoiningAs(k); if (k === 'child') { setJoinStep('child'); } else { setJoinDone(true); onToast('Joined team \u2713', 'info'); setTimeout(closeJoin, 1600); } }} className="w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 active:scale-[0.99] transition-all text-left">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-900 shrink-0"><I size={24} /></div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-lg font-black uppercase italic text-slate-900 leading-none">{t}</h4>
                          <p className="text-[12px] font-bold text-slate-400 mt-1.5">{sub}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : joinStep === 'child' ? (
                <div className="space-y-3">
                  {addedChildren.length === 0 ? (
                    <div className="py-6 flex flex-col items-center text-center px-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 mb-3"><Icons.Users size={26} /></div>
                      <p className="text-sm font-black uppercase italic text-slate-900">No children yet</p>
                      <p className="text-[11px] font-medium text-slate-400 mt-1 leading-relaxed">Add a child from your Profile &rarr; Profile Info first, then come back to register them.</p>
                    </div>
                  ) : (
                    <>
                      <p className="text-[11px] text-slate-500 leading-relaxed px-1">Select which child you're registering for this team.</p>
                      {addedChildren.map(c => (
                        <button key={c.id} onClick={() => { linkChildToTeam(c.id, resolveJoinTeam().id, resolveJoinTeam().name); setJoinDone(true); onToast(`${c.name} registered \u2713`, 'info'); setTimeout(closeJoin, 1600); }} className="w-full flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 active:scale-[0.99] transition-all text-left">
                          <TAv name={c.name} size={44} rounded="rounded-2xl" className="border-2 border-white shadow-sm" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-base font-black uppercase italic text-slate-900 leading-none truncate">{c.name}</h4>
                            {c.teamName ? <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">In {c.teamName}</p> : <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">Not on a team</p>}
                          </div>
                          <Icons.ChevronRight size={18} className="text-slate-300 shrink-0" />
                        </button>
                      ))}
                    </>
                  )}
                </div>
              ) : (
                <>
                  <p className="text-[11px] text-slate-500 leading-relaxed">Ask your club admin or head coach for the team access code, then enter it below.</p>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Team Access Code</label>
                    <input value={joinCode} onChange={e => { setJoinCode(e.target.value.toUpperCase()); setJoinErr(''); }} placeholder="e.g. A3F-9KL" className="w-full h-14 bg-slate-50 rounded-2xl px-4 text-center text-lg font-black tracking-[0.3em] uppercase text-slate-900 border border-slate-100 outline-none focus:border-primary/40" style={{ fontSize: 16 }} />
                    {joinErr && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{joinErr}</p>}
                  </div>
                  <button onClick={() => { if (!joinCode || joinCode.length < 4) { setJoinErr('Please enter a valid access code'); return; } setJoinStep('who'); }} disabled={!joinCode} className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50">Continue</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      {sportOpen && (
        <div className="absolute inset-0 z-[90] flex items-end">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setSportOpen(false)} />
          <div className="relative z-[95] w-full bg-white rounded-t-[30px] overflow-hidden anim-modal max-h-[80%] flex flex-col">
            <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
              <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em]">Select Sport</h3>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-2" style={{ color: '#9db4ff' }}>Sets the labels across this team</p>
                </div>
                <button onClick={() => setSportOpen(false)} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-2">
              {SPORTS.map(sp => (
                <button key={sp} type="button" onClick={() => { setCSport(sp); setSportOpen(false); }} className="w-full h-12 flex items-center justify-between text-left active:bg-slate-50" style={{ borderBottom: '1.5px solid #f1f3f8' }}>
                  <span className="text-[14px] font-bold" style={{ color: sp === cSport ? '#2f6bff' : '#0a004f' }}>{sp}</span>
                  {sp === cSport && <Icons.Check size={15} stroke={3} style={{ color: '#2f6bff' }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {modal === 'create' && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={closeCreate} />
          <div className="relative z-[70] w-[92%] max-w-sm max-h-full flex flex-col bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
              <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">Create a Team</h3>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-2" style={{ color: '#9db4ff' }}>{cDone ? 'Share the code' : 'Set up a new squad'}</p>
                </div>
                <button onClick={closeCreate} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
              </div>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto no-scrollbar">
              {cDone ? (
                <div className="space-y-4">
                  <div className="py-2 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center text-green-500 mb-3"><Icons.Check size={28} stroke={3} /></div>
                    <p className="text-sm font-black uppercase italic text-slate-900">{cName || 'Team'} created!</p>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-5 text-center border border-slate-100">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Team Access Code</p>
                    <p className="text-2xl font-black tracking-widest text-slate-900">{code}</p>
                    <button onClick={() => { try { navigator.clipboard.writeText(code); } catch (e) {} setCCopied(true); onToast('Code copied', 'info'); setTimeout(() => setCCopied(false), 2000); }} className={`mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[9px] font-black uppercase tracking-widest active:scale-95 transition-all ${cCopied ? 'bg-green-50 text-green-600' : 'bg-white shadow-sm border border-slate-100 text-slate-500'}`}>{cCopied ? <Icons.Check size={14} stroke={3} /> : <Icons.Copy size={14} />}{cCopied ? 'Copied' : 'Copy Code'}</button>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center leading-relaxed">Share this code with players so they can request to join.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Team Name</label>
                    <input value={cName} onChange={e => setCName(e.target.value)} placeholder="e.g. Kingsford United" className="w-full h-12 bg-slate-50 rounded-2xl px-4 text-sm font-bold text-slate-900 border border-slate-100 outline-none focus:border-primary/40" style={{ fontSize: 16 }} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Sport</label>
                    <button type="button" onClick={() => setSportOpen(true)} className="w-full h-12 rounded-2xl px-4 flex items-center justify-between gap-2 text-left active:scale-[0.99] transition-all" style={{ border: '1.5px solid #0a004f', background: '#fff' }}>
                      <span className="font-bold truncate" style={{ color: '#0a004f', fontSize: 16 }}>{cSport}</span>
                      <Icons.ChevronDown size={16} className="shrink-0" style={{ color: '#2f6bff' }} />
                    </button>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0"><Icons.Copy size={18} /></div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Access Code Auto-Generated</p>
                      <p className="text-[10px] text-slate-400 mt-1">Players use it to join your team.</p>
                    </div>
                  </div>
                  <button onClick={() => { if (!cName.trim()) { onToast('Add a team name'); return; } setCDone(true); onToast('Team created \u2713', 'info'); }} disabled={!cName.trim()} className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50">Create Team</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Team Detail (hub) ----
function TeamDetail({ team, role, onBack, announcements, events, onRsvp, onAddEvent, onDeleteEvent, onDeleteAnn, onEditAnn, onToast, onLineupView }) {
  const [view, setView] = React.useState(null);
  React.useEffect(() => { if (onLineupView) onLineupView(!!view); }, [view]);
  React.useEffect(() => () => { if (onLineupView) onLineupView(false); }, []);
  const [copied, setCopied] = React.useState(false);
  const [dashCopied, setDashCopied] = React.useState(false);
  const dashCode = 'MGR-' + (team.code.split('-')[1] || team.code);
  const [seeAll, setSeeAll] = React.useState(false);
  const [manageAnn, setManageAnn] = React.useState(false);
  const [editAnn, setEditAnn] = React.useState(null);
  const [delAnn, setDelAnn] = React.useState(null);
  const [annView, setAnnView] = React.useState(null);
  const AnnViewModal = window.AnnouncementModal;
  const EditAnnModal = window.EditAnnouncementModal;
  const AnnCard = window.HomeAnnouncementCard;
  const players = teamPlayers(team.id);
  const teamEvents = events.filter(e => e.team === team.id).length ? events.filter(e => e.team === team.id) : events.slice(0, 3);
  const teamAnn = announcements.filter(a => a.team === team.id);
  const isCoach = role === 'coach' || role === 'club';
  const [lineup, setLineup] = React.useState(() => ({ starting: players.slice(0, 11), reserves: players.slice(11) }));
  const [name, setName] = React.useState(team.name);
  const [logo, setLogo] = React.useState(() => (typeof getTeamLogo !== 'undefined' ? getTeamLogo(team.id) : null));
  const [editOpen, setEditOpen] = React.useState(false);
  const [editName, setEditName] = React.useState(team.name);
  const [editLogo, setEditLogo] = React.useState(null);
  const [archiveConfirm, setArchiveConfirm] = React.useState(false);
  const [leaveConfirm, setLeaveConfirm] = React.useState(false);
  const [deleteConfirm, setDeleteConfirm] = React.useState(false);
  const [assignOpen, setAssignOpen] = React.useState(false);
  const [assignType, setAssignType] = React.useState(null);
  const [roles, setRoles] = React.useState({});
  const [optionsOpen, setOptionsOpen] = React.useState(false);
  const [squadEdit, setSquadEdit] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(() => new Set());
  const visibleAnn = teamAnn.filter(a => !dismissed.has(a.id));
  const dismiss = (a) => { setDismissed(prev => new Set([...prev, a.id])); onToast('Note deleted', 'info'); };
  const openAssign = () => { setAssignType(null); setAssignOpen(true); };
  const openEdit = () => { setEditName(name); setEditLogo(logo); setArchiveConfirm(false); setEditOpen(true); };
  const TeamTile = ({ size }) => logo
    ? <img src={logo} alt={name} className="rounded-xl object-cover shrink-0 border border-slate-100" style={{ width: size, height: size }} />
    : <TCr team={{ ...team, name }} size={size} rounded="rounded-xl" />;

  const nextEvent = React.useMemo(() => {
    const sorted = [...teamEvents].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    return sorted[0] || null;
  }, [teamEvents]);

  // Big electric action tile (Schedule / Lineup)
  const ActionTile = ({ icon, label, onClick }) => {
    const I = Icons[icon];
    return (
      <button onClick={onClick} className="relative rounded-[22px] flex flex-col items-center justify-center gap-3 active:scale-[0.97] transition-all"
        style={{ aspectRatio: '1.32 / 1', background: '#f3f6ff', border: '1px solid #e2e9ff' }}>
        <span className="absolute top-3 right-3 w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(47,107,255,0.12)' }}><Icons.ChevronRight size={14} className="text-[#2f6bff]" stroke={2.4} /></span>
        <span className="w-[50px] h-[50px] rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(150deg,#2f6bff,#0a2fb0)', boxShadow: '0 10px 20px -8px rgba(47,107,255,0.55)' }}><I size={24} className="text-white" /></span>
        <span className="text-[11px] font-black uppercase tracking-[0.18em] text-primary">{label}</span>
      </button>
    );
  };

  // Small hub tile (Resources / Gallery / Team)
  const HubCard = ({ icon, label, onClick }) => {
    const I = Icons[icon];
    return (
      <button onClick={onClick} className="bg-white rounded-[18px] border border-slate-100 flex flex-col items-center justify-center gap-2.5 group active:scale-95 transition-all" style={{ aspectRatio: '1 / 1.02' }}>
        <span className="w-[42px] h-[42px] rounded-[13px] flex items-center justify-center transition-colors group-hover:bg-[#2f6bff]" style={{ background: 'rgba(47,107,255,0.1)' }}><I size={22} className="text-[#2f6bff] group-hover:text-white transition-colors" /></span>
        <span className="text-[9px] font-black uppercase tracking-[0.14em] text-primary">{label}</span>
      </button>
    );
  };

  // Navy halftone access-code card
  const CodeCard = ({ label, value, done, onCopy }) => (
    <div className="relative overflow-hidden rounded-[22px] px-[18px] py-[18px] flex items-center justify-between gap-3" style={{ background: '#0a004f' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -10px center', backgroundSize: 'auto 220%', opacity: 0.16 }} />
      <div className="relative min-w-0">
        <p className="text-[8px] font-black uppercase tracking-[0.2em]" style={{ color: '#9db4ff' }}>{label}</p>
        <p className="text-[19px] font-bold uppercase tracking-[0.14em] text-white mt-1.5">{value}</p>
      </div>
      <button onClick={onCopy} className="relative h-[38px] px-4 rounded-xl flex items-center gap-[7px] text-[10px] font-black uppercase tracking-[0.12em] text-white active:scale-95 transition-all shrink-0"
        style={{ background: done ? '#16a34a' : '#2f6bff', boxShadow: '0 10px 22px -10px rgba(47,107,255,0.8)' }}>
        {done ? <Icons.Check size={14} stroke={3} /> : <Icons.Copy size={14} />}{done ? 'Copied' : 'Copy'}
      </button>
    </div>
  );

  // ---- Sub-views ----
  if (view === 'lineup') return <LineupBoard players={players} team={team} events={teamEvents} canEdit={isCoach} onToast={onToast} onLineupView={onLineupView} onBack={() => setView(null)} />;
  if (view === 'schedule') return <window.ScheduleScreen role={role} events={teamEvents} onRsvp={onRsvp || (() => {})} onAddEvent={onAddEvent || (() => {})} onDeleteEvent={onDeleteEvent} onToast={onToast} onBack={() => setView(null)} headerTitle="Team Schedule" />;
  if (view) {
    const titles = { schedule: 'Schedule', lineup: 'Lineup', squad: 'Team Management', resources: 'Team Resources', gallery: 'Team Gallery' };
    return (
      <div className="absolute inset-0 flex flex-col bg-white">
        <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '0 16px 18px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute pointer-events-none" style={{ top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 5, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)' }} />
          <div className="relative z-10">
            <Shell.StatusBar dark />
            <div className="flex items-center gap-3">
              <button onClick={() => setView(null)} className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.1)' }}><Icons.ChevronLeft size={20} /></button>
              <h2 className="text-[21px] font-black italic uppercase text-white flex-1 truncate tracking-[-0.01em] leading-none">{titles[view]}</h2>
              {view === 'squad' && isCoach && <button onClick={() => setSquadEdit(p => !p)} className="h-[34px] px-3.5 rounded-[20px] flex items-center text-[10px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all shrink-0" style={{ background: squadEdit ? '#2f6bff' : 'rgba(255,255,255,0.14)' }}>{squadEdit ? 'Done' : 'Edit'}</button>}
            </div>
            <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] mt-2.5" style={{ color: '#9db4ff' }}>{name}</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8 pt-4">
          {view === 'schedule' && <ScheduleTab events={teamEvents} onToast={onToast} />}
          {view === 'squad' && <SquadTab players={players} team={team} isCoach={isCoach} editMode={squadEdit} onToast={onToast} />}
          {view === 'resources' && <ResourcesView isCoach={isCoach} onToast={onToast} />}
          {view === 'gallery' && <GalleryView team={team} onToast={onToast} />}
        </div>
      </div>
    );
  }

  // ---- Hub ----
  const heroCrest = logo
    ? <img src={logo} alt={name} className="w-14 h-14 rounded-2xl object-cover shrink-0" style={{ boxShadow: '0 8px 20px -8px rgba(0,0,0,0.5)' }} />
    : <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(150deg,#fff,#e9edff)', boxShadow: '0 8px 20px -8px rgba(0,0,0,0.5)' }}>
        <span className="text-[20px] font-black italic tracking-tight text-primary">{name.split(' ').filter(w => /[a-z]/i.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase()}</span>
      </div>;

  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '0 20px 30px' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
        <div className="absolute pointer-events-none" style={{ top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
        <div className="absolute left-0 right-0 bottom-0" style={{ height: 5, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)' }} />
        <div className="relative z-10">
          <Shell.StatusBar dark />
          <div className="flex items-center justify-between gap-3">
            <button onClick={onBack} className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all" style={{ background: 'rgba(255,255,255,0.1)' }}><Icons.ChevronLeft size={20} /></button>
            {isCoach ? (
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={openEdit} className="h-[34px] px-3.5 rounded-[20px] flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.Edit size={13} />Edit</button>
                <button onClick={openAssign} className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all" style={{ background: 'rgba(255,255,255,0.1)' }}><Icons.Plus size={19} /></button>
              </div>
            ) : (
              <button onClick={() => setOptionsOpen(true)} className="h-[34px] px-3.5 rounded-[20px] flex items-center text-[10px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}>Options</button>
            )}
          </div>
          <div className="flex items-center gap-3.5 mt-5">
            {heroCrest}
            <div className="min-w-0">
              <h1 className="text-[23px] font-black italic uppercase text-white leading-[1.02] tracking-[-0.01em] break-words">{name}</h1>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] mt-1.5" style={{ color: '#9db4ff' }}>{team.sport} · {team.members} Members</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-[18px]" style={{ marginTop: -20 }}>
        {nextEvent && (
          <button onClick={() => setView('schedule')} className="relative z-10 w-full bg-white rounded-[24px] px-4 py-[15px] flex items-center gap-3.5 text-left active:scale-[0.99] transition-all" style={{ border: '1px solid #eef1f6', boxShadow: '0 18px 40px -22px rgba(10,0,79,0.4)' }}>
            <span className="w-12 h-12 rounded-[15px] flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(150deg,#2f6bff,#0a2fb0)', boxShadow: '0 10px 20px -8px rgba(47,107,255,0.6)' }}>{(() => { const NI = Icons[{ training: 'Activity', game: 'Trophy', meeting: 'Users', event: 'PartyPopper', testing: 'Clipboard', custom: 'Edit' }[nextEvent.type] || 'Calendar'] || Icons.Calendar; return <NI size={22} className="text-white" />; })()}</span>
            <span className="flex-1 min-w-0 block">
              <span className="block text-[9px] font-black uppercase tracking-[0.2em] text-[#2f6bff]">Next Up</span>
              <span className="block text-[15px] font-extrabold text-slate-900 mt-[3px] truncate">{nextEvent.title}</span>
              <span className="block text-[11px] font-semibold text-slate-400 mt-[3px] truncate">{nextEvent.day} · {nextEvent.time} · {nextEvent.location}</span>
            </span>
            <Icons.ChevronRight size={20} className="text-slate-300 shrink-0" stroke={2.4} />
          </button>
        )}

        <div className="grid grid-cols-2 gap-3.5" style={{ marginTop: nextEvent ? 18 : 24 }}>
          <ActionTile icon="Calendar" label="Schedule" onClick={() => setView('schedule')} />
          <ActionTile icon="Users" label="Lineup" onClick={() => setView('lineup')} />
        </div>

        <div className="mt-7 space-y-3">
          <Shell.SectionBar label="Announcements" count={visibleAnn.length} action={isCoach && visibleAnn.length > 0 ? (
            <button onClick={() => setManageAnn(true)} className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 active:scale-90 transition-all"><Icons.Edit size={13} /></button>
          ) : null} />
          {visibleAnn.length ? (
            <div className="space-y-3">
              {visibleAnn.slice(0, 3).map(a => <AnnCard key={a.id} a={a} hideTeam canDelete={a.own} onDelete={dismiss} onOpen={setAnnView} />)}
              {visibleAnn.length > 3 && (
                <button onClick={() => setSeeAll(true)} className="w-full py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-[#2f6bff] transition-colors flex items-center justify-center gap-1.5">
                  <Icons.ChevronDown size={14} />See {visibleAnn.length - 3} More
                </button>
              )}
            </div>
          ) : (
            <div className="p-8 text-center bg-white rounded-2xl border-2 border-dashed border-slate-100">
              <Icons.AlertCircle size={32} className="text-slate-200 mx-auto mb-2" />
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No notes yet</p>
            </div>
          )}
        </div>

        <div className="mt-7"><Shell.SectionBar label="Team Hub" /></div>
        <div className="grid grid-cols-3 gap-3 mt-3.5">
          <HubCard icon="FolderOpen" label="Resources" onClick={() => setView('resources')} />
          <HubCard icon="Image" label="Gallery" onClick={() => setView('gallery')} />
          <HubCard icon="Activity" label="Team" onClick={() => setView('squad')} />
        </div>

        <div className="mt-[22px] space-y-3">
          <CodeCard label="Team Access Code" value={team.code} done={copied}
            onCopy={() => { try { navigator.clipboard.writeText(team.code); } catch (e) {} setCopied(true); onToast('Code copied', 'info'); setTimeout(() => setCopied(false), 2000); }} />
        </div>
      </div>

      {seeAll && (
        <Mdl title="Announcements" onClose={() => setSeeAll(false)}>
          <div className="space-y-3">{visibleAnn.map(a => <AnnCard key={a.id} a={a} hideTeam canDelete={a.own} onDelete={dismiss} onOpen={setAnnView} />)}</div>
        </Mdl>
      )}
      {annView && AnnViewModal && <AnnViewModal a={annView} onClose={() => setAnnView(null)} />}

      {manageAnn && (
        <Mdl title="Manage Announcements" onClose={() => setManageAnn(false)}>
          <div className="space-y-2.5">
            {teamAnn.map(a => (
              <div key={a.id} className={`bg-white rounded-2xl border ${a.urgent ? 'border-red-200' : 'border-slate-100'} p-3`}>
                <p className="text-[12px] font-black uppercase text-slate-900 leading-tight">{a.title}</p>
                <p className="text-[11px] font-medium text-slate-500 leading-snug mt-0.5 line-clamp-2">{a.content}</p>
                <div className="flex gap-3 mt-3">
                  <button onClick={() => setEditAnn(a)} className="flex-1 h-10 rounded-xl bg-slate-50 hover:bg-primary/10 flex items-center justify-center text-slate-500 hover:text-primary active:scale-95 transition-all"><Icons.Edit size={15} /></button>
                  <button onClick={() => setDelAnn(a)} className="flex-1 h-10 rounded-xl bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-400 active:scale-95 transition-all"><Icons.Trash size={15} /></button>
                </div>
              </div>
            ))}
            {teamAnn.length === 0 && <p className="text-center text-[11px] font-medium text-slate-400 py-8">No announcements left</p>}
          </div>
        </Mdl>
      )}

      {editAnn && EditAnnModal && (
        <EditAnnModal a={editAnn} onClose={() => setEditAnn(null)} onSave={(patch) => { onEditAnn && onEditAnn(editAnn.id, patch); setEditAnn(null); onToast('Announcement updated \u2713', 'info'); }} />
      )}

      {delAnn && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-xs p-6 text-center anim-modal">
            <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><Icons.Trash size={24} className="text-red-500" /></div>
            <h3 className="text-base font-black text-slate-900">Delete announcement?</h3>
            <p className="text-[12px] font-medium text-slate-500 mt-1.5 mb-5">Are you sure you want to delete “{delAnn.title}”? This can't be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDelAnn(null)} className="flex-1 h-11 rounded-2xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
              <button onClick={() => { onDeleteAnn && onDeleteAnn(delAnn); setDelAnn(null); onToast('Announcement deleted', 'info'); }} className="flex-1 h-11 rounded-2xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}

      {editOpen && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => setEditOpen(false)} />
          <div className="relative z-[70] w-[92%] max-w-sm max-h-full flex flex-col bg-white rounded-[2rem] shadow-2xl overflow-hidden anim-modal">
            <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '15px 16px 17px' }}>
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
              <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
              <div className="relative z-10 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[19px] font-black italic uppercase text-white leading-none tracking-[-0.01em] truncate">Edit Team</h3>
                  <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-2" style={{ color: '#9db4ff' }}>Changes apply everywhere</p>
                </div>
                <button onClick={() => setEditOpen(false)} className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={16} /></button>
              </div>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto no-scrollbar">
              {/* Team Photo */}
              <div className="space-y-2">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Team Photo</p>
                <label className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-primary/30 transition-all">
                  {editLogo
                    ? <img src={editLogo} alt="Team" className="w-14 h-14 rounded-xl object-cover border border-slate-100 shrink-0" />
                    : <TCr team={{ ...team, name: editName || name }} size={56} rounded="rounded-xl" />}
                  <div className="flex-1">
                    <p className="text-[11px] font-black uppercase italic text-slate-900">Change Photo</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Tap to upload or take photo</p>
                  </div>
                  <Icons.Camera size={18} className="text-slate-400 shrink-0" />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => setEditLogo(r.result); r.readAsDataURL(f); }} />
                </label>
              </div>
              {/* Team Name */}
              <div className="space-y-2">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Team Name</p>
                <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full h-12 bg-slate-50 rounded-2xl px-4 text-[12px] font-bold text-slate-900 border border-slate-100 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10" style={{ fontSize: 16 }} />
              </div>

              {role !== 'club' && !leaveConfirm && (
                <button onClick={() => setLeaveConfirm(true)} className="w-full h-10 rounded-2xl border border-slate-200 bg-white text-slate-500 text-[9px] font-black uppercase tracking-widest hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"><Icons.LogOut size={14} />Leave Team</button>
              )}
              {role !== 'club' && leaveConfirm && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-3">
                  <p className="text-[11px] font-medium text-slate-600">Leave this team? You'll lose access to its schedule, chats and lineups.</p>
                  <div className="flex gap-2">
                    <button onClick={() => setLeaveConfirm(false)} className="flex-1 h-10 rounded-xl bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
                    <button onClick={() => { setEditOpen(false); onToast('You left the team', 'info'); setTimeout(onBack, 250); }} className="flex-1 h-10 rounded-xl bg-slate-700 text-white text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Leave</button>
                  </div>
                </div>
              )}

              {isCoach && !archiveConfirm && (
                <button onClick={() => setArchiveConfirm(true)} className="w-full h-10 rounded-2xl border border-amber-200 bg-white text-amber-500 text-[9px] font-black uppercase tracking-widest hover:bg-amber-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"><Icons.Archive size={14} />Archive Team</button>
              )}
              {isCoach && archiveConfirm && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-3 space-y-3">
                  <p className="text-[11px] font-medium text-slate-600">Archive this team? It will be hidden but all data will be kept.</p>
                  <div className="flex gap-2">
                    <button onClick={() => setArchiveConfirm(false)} className="flex-1 h-10 rounded-xl bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
                    <button onClick={() => { setEditOpen(false); onToast('Team archived', 'info'); setTimeout(onBack, 250); }} className="flex-1 h-10 rounded-xl bg-amber-500 text-white text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Archive</button>
                  </div>
                </div>
              )}

              {isCoach && !deleteConfirm && (
                <button onClick={() => setDeleteConfirm(true)} className="w-full h-10 rounded-2xl border border-red-200 bg-white text-red-400 text-[9px] font-black uppercase tracking-widest hover:bg-red-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"><Icons.Trash size={14} />Delete Team</button>
              )}
              {isCoach && deleteConfirm && (
                <div className="rounded-2xl border border-red-200 bg-red-50/50 p-3 space-y-3">
                  <p className="text-[11px] font-medium text-slate-600">Delete this team permanently? This can't be undone and all data will be lost.</p>
                  <div className="flex gap-2">
                    <button onClick={() => setDeleteConfirm(false)} className="flex-1 h-10 rounded-xl bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
                    <button onClick={() => { setEditOpen(false); onToast('Team deleted', 'info'); setTimeout(onBack, 250); }} className="flex-1 h-10 rounded-xl bg-red-500 text-white text-[9px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete</button>
                  </div>
                </div>
              )}

              <button onClick={() => { if (editName.trim()) setName(editName.trim()); setLogo(editLogo); if (typeof setTeamLogo !== 'undefined') setTeamLogo(team.id, editLogo); setEditOpen(false); onToast('Team updated \u2713', 'info'); }} className="w-full h-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-[11px] shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {assignOpen && (
        <Mdl title="Assign Responsibilities" onClose={() => setAssignOpen(false)}>
          {!assignType ? (
            <div className="space-y-3">
              <p className="text-[11px] font-medium text-slate-500 mb-1">Promote members to leadership roles.</p>
              {[['manager', 'Add a Manager', 'ShieldCheck', 'text-amber-500', 'bg-amber-50'], ['coach', 'Add a Coach', 'UserCog', 'text-primary', 'bg-primary/10']].map(([k, l, ic, col, bg]) => {
                const I = Icons[ic];
                return (
                  <button key={k} onClick={() => setAssignType(k)} className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-md transition-all text-left active:scale-[0.99]">
                    <div className={`w-10 h-10 rounded-xl ${bg} ${col} flex items-center justify-center`}><I size={20} /></div>
                    <span className="text-sm font-black text-slate-900 uppercase italic flex-1">{l}</span>
                    <Icons.ChevronRight size={16} className="text-slate-300" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              <button onClick={() => setAssignType(null)} className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1 hover:text-slate-600"><Icons.ChevronLeft size={14} />Back</button>
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select member to promote to {assignType}</h4>
              <div className="space-y-2 max-h-[320px] overflow-y-auto no-scrollbar">
                {players.map(p => (
                  <button key={p.name} onClick={() => { setRoles(prev => ({ ...prev, [p.name]: assignType })); setAssignOpen(false); onToast(`${p.name} is now a ${assignType}`, 'info'); }} className="w-full flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors text-left">
                    <TAv name={p.name} size={36} rounded="rounded-lg" />
                    <div className="flex-1 min-w-0"><p className="text-xs font-bold text-slate-900 truncate">{p.name}</p><p className="text-[9px] font-bold text-slate-400 uppercase">{p.pos}</p></div>
                    {roles[p.name] === assignType && <span className="bg-primary text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest">Active</span>}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Mdl>
      )}

      {optionsOpen && (
        <ActionSheet title="Team Options" onClose={() => setOptionsOpen(false)}>
          <TSBtn onClick={() => { setOptionsOpen(false); onToast('Notifications muted', 'info'); }}><Icons.Bell size={16} />Mute Notifications</TSBtn>
          <button onClick={() => { setOptionsOpen(false); onToast('You left the team', 'info'); setTimeout(onBack, 250); }} className="w-full h-12 rounded-2xl border-2 border-red-200 text-red-500 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all"><Icons.LogOut size={16} />Leave Team</button>
        </ActionSheet>
      )}
    </div>
  );
}

function ResourcesView({ isCoach, onToast }) {
  const [items, setItems] = React.useState([['Training Plan — Week 6', 'PDF · 2.4 MB'], ['Match Day Checklist', 'PDF · 480 KB'], ['Season Fixtures', 'Sheet · 1.1 MB'], ['Club Code of Conduct', 'PDF · 320 KB']]);
  const fmtSize = (b) => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const onUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const added = files.map(f => {
      const ext = (f.name.split('.').pop() || '').toUpperCase();
      const kind = ext === 'PDF' ? 'PDF' : (ext === 'XLSX' || ext === 'CSV' || ext === 'NUMBERS') ? 'Sheet' : (ext === 'DOC' || ext === 'DOCX') ? 'Doc' : (ext || 'File');
      return [f.name.replace(/\.[^.]+$/, ''), `${kind} · ${fmtSize(f.size)}`];
    });
    setItems(prev => [...added, ...prev]);
    onToast(files.length > 1 ? `${files.length} files uploaded \u2713` : 'File uploaded \u2713', 'info');
    e.target.value = '';
  };
  return (
    <div className="space-y-3">
      {isCoach && (
        <label className="w-full h-11 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 hover:border-primary/30 hover:text-primary transition-all cursor-pointer">
          <Icons.Plus size={14} />Upload Resource
          <input type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.numbers,.pages,.key,.ppt,.pptx,image/*" className="hidden" onChange={onUpload} />
        </label>
      )}
      {items.map(([t, s]) => (
        <div key={t} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Icons.FolderOpen size={18} /></div>
          <div className="flex-1 min-w-0"><h4 className="text-sm font-bold text-slate-900 truncate">{t}</h4><p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">{s}</p></div>
          <Icons.ChevronRight size={18} className="text-slate-300" />
        </div>
      ))}
    </div>
  );
}

function GalleryView({ team, onToast }) {
  const KEY = `vaulte_gallery_${team ? team.id : 'default'}`;
  const [photos, setPhotos] = React.useState(() => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } });
  const save = (arr) => { setPhotos(arr); try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {} };
  const onUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let pending = files.length;
    const added = [];
    files.forEach(f => {
      const r = new FileReader();
      r.onload = () => { added.push(r.result); if (--pending === 0) { save([...added, ...photos]); onToast && onToast(files.length > 1 ? `${files.length} photos added \u2713` : 'Photo added \u2713', 'info'); } };
      r.readAsDataURL(f);
    });
    e.target.value = '';
  };
  const placeholders = Math.max(0, 8 - photos.length);
  return (
    <div className="grid grid-cols-3 gap-2">
      <label className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-1.5 text-slate-400 hover:border-primary/40 hover:text-primary transition-all cursor-pointer">
        <Icons.Plus size={22} />
        <span className="text-[8px] font-black uppercase tracking-widest">Add Photo</span>
        <input type="file" accept="image/*" multiple className="hidden" onChange={onUpload} />
      </label>
      {photos.map((src, i) => (
        <div key={i} className="aspect-square rounded-xl overflow-hidden relative group">
          <img src={src} alt="Team photo" className="w-full h-full object-cover" />
          <button onClick={() => save(photos.filter((_, j) => j !== i))} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity active:scale-90"><Icons.X size={12} /></button>
        </div>
      ))}
      {Array.from({ length: placeholders }).map((_, i) => (
        <div key={'ph' + i} className="aspect-square rounded-xl overflow-hidden relative" style={{ background: 'repeating-linear-gradient(45deg,#eef2f7,#eef2f7 8px,#e9eef5 8px,#e9eef5 16px)' }}>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[8px] text-slate-300 uppercase tracking-widest">photo</span>
        </div>
      ))}
    </div>
  );
}

function ScheduleTab({ events, onToast }) {
  const week = events.slice(0, 4), extra = events.slice(4, 7);
  return (
    <div className="pt-1">
      <SectionLabel>This Week</SectionLabel>
      <div className="grid grid-cols-2 gap-3 mt-3">
        {week.map(ev => {
          const st = ESTYLE[ev.type];
          return (
            <div key={ev.id} className={`${st.bg} rounded-2xl p-3.5`}>
              <div className="flex items-center justify-between">
                <span className={`text-[9px] font-black uppercase tracking-widest ${st.tc}`}>{ev.day} {ord(ev.dnum)}</span>
                <span className="w-2 h-2 rounded-full" style={{ background: st.dot }} />
              </div>
              <h4 className="text-[13px] font-bold text-slate-900 mt-2 leading-tight">{ev.title}</h4>
              <p className="text-[10px] font-medium text-slate-500 mt-1">{ev.time}</p>
            </div>
          );
        })}
      </div>
      {extra.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mt-3">
          {extra.map(ev => {
            const st = ESTYLE[ev.type];
            return (
              <div key={ev.id} className="bg-white rounded-2xl p-3 shadow-sm text-center">
                <span className={`text-[9px] font-black uppercase tracking-widest ${st.tc}`}>{ev.day}</span>
                <div className="text-lg font-black text-slate-900 leading-none mt-1">{ev.dnum}</div>
              </div>
            );
          })}
        </div>
      )}
      <div className="mt-5 space-y-3">
        <SectionLabel>Events</SectionLabel>
        {events.map(ev => <EventCard key={ev.id} ev={ev} canRsvp={false} />)}
      </div>
    </div>
  );
}

function SquadTab({ players, team, isCoach, editMode, onToast }) {
  const [members, setMembers] = React.useState(players);
  const [viewMember, setViewMember] = React.useState(null);
  const [removeTarget, setRemoveTarget] = React.useState(null);
  const [profEdit, setProfEdit] = React.useState(false);
  const [draft, setDraft] = React.useState({});
  const [overrides, setOverrides] = React.useState({});
  const [q, setQ] = React.useState('');
  const addedChildren = useAddedChildren();
  const teamChildren = addedChildren
    .filter(c => c.teamId === team.id)
    .map(c => ({ id: c.id, name: c.name, role: 'Player', pos: 'New Player', num: '—', age: '—', parent: c.parent, isChild: true, emergency: { name: c.parent || 'Guardian', email: (c.parent || 'guardian').toLowerCase().replace(/[^a-z]/g, '') + '@email.com', phone: '+64 21 000 0000' } }));
  const roster = [...members, ...teamChildren];
  const list = roster.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  const captain = roster.find(p => p.role === 'Captain');
  const vice = roster.find(p => p.role === 'Vice Captain');
  const unitOf = (pos) => {
    const p = (pos || '').toUpperCase();
    if (p === 'GK') return 'Goalkeepers';
    if (['RB', 'LB', 'CB', 'RCB', 'LCB', 'DEF', 'SW'].includes(p)) return 'Defence';
    if (['DM', 'CM', 'CAM', 'RM', 'LM', 'MID'].includes(p)) return 'Midfield';
    if (['RW', 'LW', 'ST', 'CF', 'FWD'].includes(p)) return 'Attack';
    return 'Squad';
  };
  const UNITS = ['Members'];
  const grouped = [['Members', list.filter(p => !/coach|manager/i.test(p.role || '')).slice().sort((a, b) => (a.num || 99) - (b.num || 99))]].filter(([, arr]) => arr.length);
  const staff = [{ name: team.coach, label: 'Head Coach', sub: 'Coach' }].concat(
    roster.filter(p => /coach|manager/i.test(p.role || '') && p.name !== team.coach)
      .map(p => ({ name: p.name, label: p.role, sub: /manager/i.test(p.role) ? 'Manager' : 'Coach' }))
  );
  const assignTeamRole = (name, role) => setMembers(ms => ms.map(m => {
    if (m.name === name) return { ...m, role: m.role === role ? 'Player' : role };
    return m.role === role ? { ...m, role: 'Player' } : m;
  }));
  const LeadCard = ({ label, name, sub, dark }) => (
    <div className="rounded-[16px] p-3 flex flex-col" style={{ flex: '1 1 30%', minWidth: 104, ...(dark ? { background: '#0a004f' } : { border: '1.5px solid #0a004f' }) }}>
      <p className="text-[7.5px] font-black uppercase tracking-[0.18em]" style={{ color: dark ? '#7d92e8' : '#94a3b8' }}>{label}</p>
      <p className="text-[12px] font-black leading-tight mt-1.5 min-h-[28px]" style={{ color: dark ? '#fff' : '#0f172a' }}>{name}</p>
      <p className="text-[8px] font-black uppercase tracking-[0.16em] mt-auto pt-1" style={{ color: dark ? '#9db4ff' : '#64748b' }}>{sub}</p>
    </div>
  );
  return (
    <div className="pt-1 space-y-4">
      <div className="flex flex-wrap gap-2.5">
        {staff.map(s => <LeadCard key={s.name} dark label={s.label} name={s.name} sub={s.sub} />)}
        <LeadCard label="Captain" name={captain ? captain.name : '—'} sub={captain ? captain.pos : 'Unassigned'} />
        <LeadCard label="Vice" name={vice ? vice.name : '—'} sub={vice ? vice.pos : 'Unassigned'} />
      </div>
      <div className="flex items-center gap-2 h-10 px-3 rounded-[13px]" style={{ border: '1.5px solid #0a004f' }}>
        <Icons.Search size={14} className="text-slate-400 shrink-0" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search members…" className="flex-1 bg-transparent border-none text-[11.5px] font-bold text-slate-700 placeholder:text-slate-400 focus:outline-none" style={{ fontSize: 16 }} />
      </div>
      <div>
        {grouped.map(([unit, arr]) => (
          <div key={unit}>
            <p className="text-[8.5px] font-black uppercase tracking-[0.2em] pt-2.5 pb-0.5" style={{ color: '#2f6bff' }}>{unit}</p>
            {arr.map((p, i) => (
              <div key={p.id || p.name} onClick={() => { if (!editMode && isCoach) setViewMember(p); }} className={`flex items-center gap-3 py-2.5 ${isCoach ? 'cursor-pointer active:opacity-70 transition-opacity' : ''}`} style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                <span className="w-6 text-center text-[13px] font-black italic shrink-0" style={{ color: '#2f6bff' }}>{p.num || '—'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] font-black text-slate-900 truncate tracking-[-0.01em]">{p.name}</p>
                  {(p.isChild || p.parent)
                    ? <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>Parent · {p.parent || 'Guardian'}</p>
                    : <p className="text-[8.5px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{p.pos}</p>}
                </div>
                {p.role === 'Captain' && <span className="px-1.5 h-4 rounded-full flex items-center text-[7.5px] font-black uppercase tracking-[0.12em] text-white shrink-0" style={{ background: '#0a004f' }}>C</span>}
                {p.role === 'Vice Captain' && <span className="px-1.5 h-4 rounded-full flex items-center text-[7.5px] font-black uppercase tracking-[0.12em] shrink-0" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}>VC</span>}
                {editMode && !p.isChild
                  ? <button onClick={(e) => { e.stopPropagation(); setRemoveTarget(p); }} className="w-7 h-7 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-400 text-lg font-light shrink-0">−</button>
                  : isCoach ? <Icons.ChevronRight size={15} className="text-slate-300 shrink-0" /> : null}
              </div>
            ))}
          </div>
        ))}
        {list.length === 0 && <p className="text-[11px] font-bold text-slate-400 italic py-8 text-center">No members match that search.</p>}
      </div>

      {viewMember && (() => {
        const parts = viewMember.name.split(' ');
        const surname = parts[parts.length - 1];
        const firstNames = ['Sarah', 'Michael', 'Emma', 'David', 'Lisa', 'James', 'Rachel', 'Mark'];
        const seed = viewMember.name.charCodeAt(0) + (viewMember.num || 0);
        const ec = viewMember.emergency || {
          name: `${firstNames[seed % firstNames.length]} ${surname}`,
          email: `${surname.toLowerCase().replace(/[^a-z]/g, '')}.family@email.com`,
          phone: `+64 21 ${(200 + (seed * 37) % 800)} ${(1000 + (seed * 53) % 9000)}`,
        };
        const pc = {
          email: `${viewMember.name.toLowerCase().replace(/[^a-z]/g, '.').replace(/\.+/g, '.')}@vaulte.app`,
          phone: `+64 21 ${(300 + (seed * 41) % 700)} ${(1000 + (seed * 67) % 9000)}`,
        };
        const ov = overrides[viewMember.name] || {};
        const val = (key, fallback) => (ov[key] !== undefined ? ov[key] : fallback);
        const Field = ({ label, value, full, field }) => (
          <div className={full ? 'col-span-2 min-w-0' : 'min-w-0'}>
            <p className="text-[8px] font-black uppercase tracking-[0.18em]" style={{ color: '#94a3b8' }}>{label}</p>
            {profEdit && field
              ? <input value={draft[field] !== undefined ? draft[field] : value} onChange={(e) => setDraft(d => ({ ...d, [field]: e.target.value }))} className="w-full mt-1 h-8 px-2 rounded-lg text-[12.5px] font-extrabold text-slate-900 bg-slate-50 focus:outline-none" style={{ border: '1.5px solid #0a004f', fontSize: 16 }} />
              : <p className="text-[13px] font-extrabold text-slate-900 mt-0.5 truncate">{value}</p>}
          </div>
        );
        return (
          <div className="absolute inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 anim-fade" onClick={() => { setViewMember(null); setProfEdit(false); setDraft({}); }} />
            <div className="relative z-[70] w-[92%] max-w-sm max-h-[86%] flex flex-col bg-white rounded-[26px] shadow-2xl overflow-hidden anim-modal-solid">
              <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '16px 16px 18px' }}>
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
                <div className="absolute pointer-events-none" style={{ top: -70, right: -40, width: 210, height: 210, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
                <div className="absolute left-0 right-0 bottom-0" style={{ height: 4, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' }} />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2.5">
                    <p className="text-[8px] font-black uppercase tracking-[0.18em] pt-1.5" style={{ color: '#9db4ff' }}>Player Profile · {team.name}</p>
                    <button onClick={() => { setViewMember(null); setProfEdit(false); setDraft({}); }} className="w-8 h-8 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}><Icons.X size={15} /></button>
                  </div>
                  <div className="flex items-center gap-3.5 mt-3">
                    <TAv name={viewMember.name} size={64} rounded="rounded-[18px]" className="shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-black italic uppercase text-white leading-[1.05] tracking-[-0.01em] break-words">{viewMember.name}</h3>
                      <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-1.5" style={{ color: '#9db4ff' }}>{viewMember.isChild || viewMember.parent ? `${viewMember.pos} · Parent ${viewMember.parent || 'Guardian'}` : `${viewMember.pos}${viewMember.role !== 'Player' ? ' · ' + viewMember.role : ''} · Age ${viewMember.age}`}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 overflow-y-auto flex-1 no-scrollbar">
                {!viewMember.isChild && (
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-[9.5px] font-black uppercase tracking-[0.18em]" style={{ color: '#2f6bff' }}>Player Contact</span>
                      <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-3 pl-3" style={{ borderLeft: '4px solid #2f6bff' }}>
                      <Field full field="email" label="Email" value={val('email', pc.email)} />
                      <Field field="phone" label="Phone" value={val('phone', pc.phone)} />
                      <Field field="num" label="Number" value={val('num', '#' + viewMember.num)} />
                    </div>
                  </div>
                )}
                <div className={viewMember.isChild ? '' : 'mt-5'}>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-[9.5px] font-black uppercase tracking-[0.18em]" style={{ color: '#ef4444' }}>Emergency Contact</span>
                    <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-3 pl-3" style={{ borderLeft: '4px solid #ef4444' }}>
                    <Field full field="ecName" label="Name" value={val('ecName', ec.name)} />
                    <Field full field="ecEmail" label="Email" value={val('ecEmail', ec.email)} />
                    <Field field="ecPhone" label="Phone" value={val('ecPhone', ec.phone)} />
                    <Field field="pos" label="Position" value={val('pos', viewMember.pos)} />
                  </div>
                </div>
                <div className="mt-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-[9.5px] font-black uppercase tracking-[0.18em]" style={{ color: '#d97706' }}>Medical Conditions</span>
                    <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-3 pl-3" style={{ borderLeft: '4px solid #d97706' }}>
                    <Field full field="medical" label="Conditions" value={val('medical', viewMember.medical || 'N/A')} />
                    <Field full field="allergies" label="Allergies" value={val('allergies', viewMember.allergies || 'N/A')} />
                  </div>
                </div>
              </div>
              {isCoach && (
                <div className="shrink-0 p-3 flex gap-2" style={{ borderTop: '1.5px solid #e8edf4' }}>
                  {profEdit ? (
                    <React.Fragment>
                      <button onClick={() => { setProfEdit(false); setDraft({}); }} className="h-11 px-5 rounded-2xl text-[9.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}>Cancel</button>
                      <button onClick={() => { setOverrides(o => ({ ...o, [viewMember.name]: { ...(o[viewMember.name] || {}), ...draft } })); setDraft({}); setProfEdit(false); onToast('Profile saved', 'success'); }} className="flex-1 h-11 rounded-2xl text-white text-[9.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all" style={{ background: '#0a004f' }}>Save</button>
                    </React.Fragment>
                  ) : (
                    <React.Fragment>
                      <button onClick={() => setProfEdit(true)} className="h-11 px-4 rounded-2xl flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Edit size={13} />Edit</button>
                      <button onClick={() => { assignTeamRole(viewMember.name, 'Captain'); onToast(viewMember.role === 'Captain' ? 'Captain cleared' : `${viewMember.name} is captain`, 'success'); setViewMember(null); }} className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-[0.12em] active:scale-[0.98] transition-all" style={viewMember.role === 'Captain' ? { background: '#0a004f', color: '#fff' } : { border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Star size={13} />Captain</button>
                      <button onClick={() => { assignTeamRole(viewMember.name, 'Vice Captain'); onToast(viewMember.role === 'Vice Captain' ? 'Vice cleared' : `${viewMember.name} is vice`, 'success'); setViewMember(null); }} className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-[0.12em] active:scale-[0.98] transition-all" style={viewMember.role === 'Vice Captain' ? { background: '#2f6bff', color: '#fff' } : { border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Shield size={13} />Vice</button>
                    </React.Fragment>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {removeTarget && (
        <Mdl title="Remove Member" onClose={() => setRemoveTarget(null)}
          footer={<button onClick={() => { setMembers(m => m.filter(x => x.name !== removeTarget.name)); onToast(`${removeTarget.name} removed`, 'info'); setRemoveTarget(null); }} className="w-full h-12 rounded-2xl bg-red-500 text-white font-bold text-sm active:scale-[0.98] transition-all">Remove Member</button>}>
          <p className="text-sm font-medium text-slate-600 leading-relaxed">Remove <span className="font-bold text-slate-900">{removeTarget.name}</span> from {team.name}? They&rsquo;ll lose access to this team.</p>
        </Mdl>
      )}
    </div>
  );
}

function LineupBoard({ players, team, events, canEdit, onToast, onBack, onLineupView }) {
  React.useEffect(() => { if (onLineupView) { onLineupView(true); return () => onLineupView(false); } }, []);
  const mk = (arr) => arr.map(p => ({ playerId: p.name }));
  const [lineups, setLineups] = React.useState([
    { id: 'l1', name: 'Vs Northshore · Sat', status: 'published', savedAt: '2026-06-06', eventSub: 'SAT 6 JUN · MATCH', squads: [
      { id: 's1', name: 'Starting XI', players: mk(players.slice(0, 11)) },
      { id: 's2', name: 'Reserves', players: mk(players.slice(11)) },
    ] },
    { id: 'l2', name: 'Cup Squad', status: 'draft', savedAt: '2026-06-13', eventSub: 'SAT 13 JUN · MATCH', squads: [
      { id: 's3', name: 'Starting XI', players: mk(players.slice(0, 8)) },
    ] },
    { id: 'l3', name: 'Standard XI', status: 'template', savedAt: '2026-05-20', used: 6, squads: [
      { id: 's4', name: 'Starting XI', players: mk(players.slice(0, 11)) },
    ] },
    { id: 'l4', name: 'Training Pods', status: 'template', savedAt: '2026-05-28', used: 3, squads: [
      { id: 's5', name: 'Pod A', players: mk(players.slice(0, 5)) },
      { id: 's6', name: 'Pod B', players: mk(players.slice(5, 10)) },
      { id: 's7', name: 'Pod C', players: mk(players.slice(10, 15)) },
    ] },
  ]);
  const [activeId, setActiveId] = React.useState(null);
  const [creating, setCreating] = React.useState(false);
  const [newName, setNewName] = React.useState('');
  const [newEventId, setNewEventId] = React.useState('');
  const [eventSearch, setEventSearch] = React.useState('');
  const [delId, setDelId] = React.useState(null);
  const [renaming, setRenaming] = React.useState(false);
  const [renameVal, setRenameVal] = React.useState('');
  const [picker, setPicker] = React.useState(null);
  const [addingSquad, setAddingSquad] = React.useState(false);
  const [squadName, setSquadName] = React.useState('');
  const [drag, setDrag] = React.useState(null);
  const [over, setOver] = React.useState(null);
  const [guestOpen, setGuestOpen] = React.useState(false);
  const [guestName, setGuestName] = React.useState('');
  const [guestPos, setGuestPos] = React.useState('');
  const [slotMenu, setSlotMenu] = React.useState(null);
  const [editSquad, setEditSquad] = React.useState(null);
  const [editSquadName, setEditSquadName] = React.useState('');
  const [sourceChoose, setSourceChoose] = React.useState(false);
  const [pickSaved, setPickSaved] = React.useState(false);
  const [saveOpen, setSaveOpen] = React.useState(false);
  const [saveName, setSaveName] = React.useState('');
  const [notesOpen, setNotesOpen] = React.useState(false);
  const [notesDraft, setNotesDraft] = React.useState('');
  const [editMode, setEditMode] = React.useState(false);
  const [tab, setTab] = React.useState('published');

  const namedCount = (l) => l.squads.reduce((a, s) => a + s.players.filter(Boolean).length, 0);
  const byStatus = (s) => lineups.filter(l => (l.status || 'draft') === s);
  const setStatus = (id, status) => setLineups(prev => prev.map(l => l.id === id ? { ...l, status } : l));

  const active = lineups.find(l => l.id === activeId);
  const findP = (id) => players.find(p => p.name === id);
  const saveActive = (sq) => setLineups(prev => prev.map(l => l.id === activeId ? { ...l, squads: sq } : l));
  const setNotes = (val) => setLineups(prev => prev.map(l => l.id === activeId ? { ...l, notes: val } : l));
  const assignRole = (pid, role) => setLineups(prev => prev.map(l => {
    if (l.id !== activeId) return l;
    const next = { ...l };
    if (role === 'captain') { next.captain = l.captain === pid ? null : pid; if (next.captain && next.vice === pid) next.vice = null; }
    else { next.vice = l.vice === pid ? null : pid; if (next.vice && next.captain === pid) next.captain = null; }
    return next;
  }));
  const doCreate = (squads) => {
    const ev = (events || []).find(e => e.id === newEventId);
    const nl = { id: 'l' + Date.now(), name: newName.trim(), status: 'draft', savedAt: ev ? ev.date : new Date().toISOString().slice(0, 10), eventId: newEventId || null, eventTitle: ev ? ev.title : null, eventSub: ev ? `${ev.day} ${ord(ev.dnum)} ${new Date(ev.date).toLocaleDateString('en-NZ',{month:'short'}).toUpperCase()} \u00b7 ${ev.time}` : null, squads };
    setLineups(prev => [...prev, nl]); setActiveId(nl.id);
    setCreating(false); setSourceChoose(false); setPickSaved(false); setNewEventId(''); setEventSearch('');
  };
  const cloneSquads = (squads) => squads.map((s, i) => ({ id: 'sq' + Date.now() + i, name: s.name, players: s.players.map(p => p ? { ...p } : null) }));
  const useTemplate = (l) => {
    const nl = { id: 'l' + Date.now(), name: l.name, status: 'draft', savedAt: new Date().toISOString().slice(0, 10), squads: cloneSquads(l.squads) };
    setLineups(prev => [...prev.map(x => x.id === l.id ? { ...x, used: (x.used || 0) + 1 } : x), nl]);
    setActiveId(nl.id); onToast('Draft started from template', 'success');
  };

  if (!active) {
    return (
      <div className="absolute inset-0 flex flex-col bg-white">
        <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '0 16px 16px' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
          <div className="absolute pointer-events-none" style={{ top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
          <div className="absolute left-0 right-0 bottom-0" style={{ height: 5, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)' }} />
          <div className="relative z-10">
            <Shell.StatusBar dark />
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all" style={{ background: 'rgba(255,255,255,0.1)' }}><Icons.ChevronLeft size={20} /></button>
              <h2 className="text-[22px] font-black text-white uppercase italic flex-1 tracking-[-0.01em] leading-none">Lineups</h2>
              {canEdit && <button onClick={() => setEditMode(v => !v)} className="h-[34px] px-3.5 rounded-[20px] flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all" style={{ background: editMode ? '#2f6bff' : 'rgba(255,255,255,0.14)' }}>{editMode ? 'Done' : <><Icons.Edit size={13} />Edit</>}</button>}
            </div>
          </div>
        </div>
        <div className="px-4 pt-3 shrink-0">
          <div className="flex gap-7 justify-center" style={{ borderBottom: '1.5px solid #e8edf4' }}>
            {[['published', 'Published'], ['draft', 'Drafts'], ['template', 'Saved']].map(([key, label]) => {
              const on = tab === key, n = byStatus(key).length;
              return (
                <button key={key} onClick={() => setTab(key)} className="relative flex items-center gap-1.5 pb-2.5 active:scale-95 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-[0.14em]" style={{ color: on ? '#0a004f' : '#94a3b8' }}>{label}</span>
                  <span className="min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-black" style={on ? { background: '#2f6bff', color: '#fff' } : { background: '#eef1f6', color: '#64748b' }}>{n}</span>
                  {on && <span className="absolute left-0 right-0 -bottom-[1.5px]" style={{ height: 3, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%)' }} />}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-28">
          {byStatus(tab).length === 0 && (
            <div className="text-center py-16 text-slate-300">
              <Icons.Users size={40} className="mx-auto mb-3 opacity-40" />
              <p className="text-[11px] font-black uppercase tracking-widest">{tab === 'published' ? 'Nothing published yet' : tab === 'draft' ? 'No drafts' : 'No saved templates'}</p>
              {canEdit && <p className="text-[10px] text-slate-400 mt-1">{tab === 'template' ? 'Save a lineup as a template to reuse it' : 'Tap New Lineup to start one'}</p>}
            </div>
          )}
          {tab === 'published' && (
            <div className="grid grid-cols-2 gap-3">
              {byStatus('published').map(l => (
                <div key={l.id} className="relative rounded-[20px] p-3.5 min-h-[128px] flex flex-col justify-between" style={{ background: '#0a004f' }}>
                  <button onClick={() => setActiveId(l.id)} className="absolute inset-0 rounded-[20px] active:scale-[0.98] transition-all" />
                  <div className="relative pointer-events-none">
                    <span className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-[0.16em]" style={{ color: '#9db4ff' }}><span className="w-[5px] h-[5px] rounded-full" style={{ background: '#2f6bff' }} />Live</span>
                    <p className="text-[28px] font-black italic text-white leading-none mt-1.5">{namedCount(l)}</p>
                    <p className="text-[8.5px] font-black uppercase tracking-[0.16em] mt-0.5" style={{ color: '#7d92e8' }}>Named</p>
                  </div>
                  <div className="relative pointer-events-none">
                    <p className="text-[12.5px] font-black text-white leading-tight tracking-[-0.01em]">{l.name}</p>
                    {l.eventSub && <p className="text-[8.5px] font-extrabold uppercase tracking-[0.12em] mt-1" style={{ color: '#9db4ff' }}>{l.eventSub}</p>}
                  </div>
                  {canEdit && editMode && (
                    <button onClick={() => setDelId(l.id)} className="absolute top-2.5 right-2.5 w-7 h-7 rounded-xl flex items-center justify-center text-white/80 active:scale-90 transition-all" style={{ background: 'rgba(255,255,255,0.16)' }}><Icons.X size={13} /></button>
                  )}
                </div>
              ))}
            </div>
          )}
          {tab !== 'published' && (
            <div className="flex flex-col">
              {byStatus(tab).map((l, i) => (
                <div key={l.id} className="relative flex items-center gap-3 py-3.5 pl-[18px]" style={i ? { borderTop: '1px solid #e8edf4' } : undefined}>
                  <span className="absolute left-0 top-3.5 bottom-3.5 w-1 rounded-full" style={{ background: tab === 'draft' ? '#cbd5e1' : '#0a004f' }} />
                  <button onClick={() => setActiveId(l.id)} className="flex-1 min-w-0 text-left active:scale-[0.99] transition-all">
                    <p className="text-[15px] font-black text-slate-900 tracking-[-0.01em] truncate">{l.name}</p>
                    <p className="flex gap-2.5 mt-1 text-[9px] font-extrabold uppercase tracking-[0.11em] text-slate-500">
                      <span>{namedCount(l)} Named</span>
                      <span>· {l.squads.length} {l.squads.length === 1 ? 'Squad' : 'Squads'}</span>
                      {tab === 'template' && <span>· Used {l.used || 0}×</span>}
                    </p>
                  </button>
                  {canEdit && editMode ? (
                    <button onClick={() => setDelId(l.id)} className="w-8 h-8 rounded-xl border border-red-100 flex items-center justify-center text-red-300 hover:bg-red-50 transition-all shrink-0"><Icons.X size={14} /></button>
                  ) : canEdit ? (
                    <button onClick={() => tab === 'draft' ? (setStatus(l.id, 'published'), onToast('Lineup published', 'success')) : useTemplate(l)} className="h-7 px-3 rounded-full flex items-center text-[8.5px] font-black uppercase tracking-[0.14em] shrink-0 active:scale-95 transition-all" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}>{tab === 'draft' ? 'Publish' : 'Use'}</button>
                  ) : (
                    <Icons.ChevronRight size={15} className="text-slate-300 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        {canEdit && (
          <button onClick={() => { setNewName(''); setCreating(true); }} className="absolute left-4 right-4 bottom-6 h-[52px] rounded-full flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-white active:scale-[0.98] transition-all z-20" style={{ background: '#0a004f', boxShadow: '0 14px 30px -12px rgba(10,0,79,0.7)' }}><Icons.Plus size={15} />New Lineup</button>
        )}
        {canEdit && delId && (() => {
          const l = lineups.find(x => x.id === delId);
          return (
            <div className="absolute inset-0 z-[70] flex items-center justify-center bg-black/50 px-6 anim-fade">
              <div className="bg-white rounded-[2rem] w-full max-w-xs p-6 text-center anim-modal">
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><Icons.Trash size={24} className="text-red-500" /></div>
                <h3 className="text-base font-black text-slate-900">Delete lineup?</h3>
                <p className="text-[12px] font-medium text-slate-500 mt-1.5 mb-5">Are you sure you want to delete{l ? ` "${l.name}"` : ' this lineup'}? This can't be undone.</p>
                <div className="flex gap-3">
                  <button onClick={() => setDelId(null)} className="flex-1 h-11 rounded-2xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Cancel</button>
                  <button onClick={() => { setLineups(prev => prev.filter(x => x.id !== delId)); setDelId(null); onToast('Lineup deleted', 'info'); }} className="flex-1 h-11 rounded-2xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Delete</button>
                </div>
              </div>
            </div>
          );
        })()}
        {creating && !sourceChoose && (
          <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 anim-fade">
            <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
              <h3 className="text-base font-black text-slate-900 uppercase italic">New Lineup</h3>
              <input autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Vs Pukekohe Apr 12" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Link to Event (optional)</p>
                <input value={eventSearch} onChange={e => setEventSearch(e.target.value)} placeholder="Search events…" className="w-full h-9 bg-slate-50 rounded-xl px-3 text-[11px] font-bold text-slate-700 outline-none mb-2" style={{ fontSize: 16 }} />
                <div className="max-h-36 overflow-y-auto no-scrollbar space-y-1.5">
                  {(events || []).filter(e => !eventSearch || (e.title || '').toLowerCase().includes(eventSearch.toLowerCase()) || (e.date || '').includes(eventSearch)).map(ev => (
                    <button key={ev.id} type="button" onClick={() => setNewEventId(prev => { const sel = prev === ev.id ? '' : ev.id; if (sel) setNewName(ev.title); else if (newName === ev.title) setNewName(''); return sel; })} className={`w-full text-left px-3 py-2 rounded-xl border-2 transition-all ${newEventId === ev.id ? 'border-primary bg-primary/5' : 'border-transparent bg-slate-50 hover:bg-slate-100'}`}>
                      <p className="text-[11px] font-black text-slate-900">{ev.title}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{ev.day} {ord(ev.dnum)} {new Date(ev.date).toLocaleDateString('en-NZ',{month:'short'}).toUpperCase()} · {ev.time}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => { setCreating(false); setNewEventId(''); setEventSearch(''); }} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
                <button disabled={!newName.trim()} onClick={() => setSourceChoose(true)} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Create</button>
              </div>
            </div>
          </div>
        )}
        {sourceChoose && (
          <div className="absolute inset-0 z-[65] flex items-center justify-center bg-black/50 px-6 anim-fade">
            <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
              {!pickSaved ? (
                <React.Fragment>
                  <div>
                    <h3 className="text-base font-black text-slate-900 uppercase italic">Start From</h3>
                    <p className="text-[10px] font-medium text-slate-400 mt-1">Build on a saved lineup or start fresh.</p>
                  </div>
                  <button onClick={() => setPickSaved(true)} className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all text-left">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icons.Users size={16} /></div>
                    <div><p className="text-xs font-black text-slate-900 uppercase tracking-tight">Saved Lineups</p><p className="text-[10px] font-medium text-slate-400">Auto-fill from an existing lineup</p></div>
                  </button>
                  <button onClick={() => doCreate([{ id: 'sq' + Date.now(), name: 'Main Squad', players: [] }])} className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all text-left">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0"><Icons.Plus size={16} /></div>
                    <div><p className="text-xs font-black text-slate-900 uppercase tracking-tight">Scratch Lineup</p><p className="text-[10px] font-medium text-slate-400">Start fresh with no players</p></div>
                  </button>
                  <button onClick={() => setSourceChoose(false)} className="w-full h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Back</button>
                </React.Fragment>
              ) : (
                <React.Fragment>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setPickSaved(false)} className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"><Icons.ChevronLeft size={18} /></button>
                    <h3 className="text-base font-black text-slate-900 uppercase italic">Saved Lineups</h3>
                  </div>
                  <div className="max-h-72 overflow-y-auto no-scrollbar space-y-2 -mx-1 px-1">
                    {lineups.length === 0 && <p className="text-[11px] font-medium text-slate-400 italic py-6 text-center">No saved lineups yet.</p>}
                    {lineups.map(l => {
                      const count = l.squads.reduce((a, s) => a + s.players.filter(Boolean).length, 0);
                      return (
                        <button key={l.id} onClick={() => doCreate(cloneSquads(l.squads))} className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all text-left">
                          <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0"><Icons.Users size={16} className="text-primary" /></div>
                          <div className="flex-1 min-w-0"><p className="text-xs font-black text-slate-900 truncate">{l.name}</p><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{l.squads.length} squad{l.squads.length !== 1 ? 's' : ''} · {count} player{count !== 1 ? 's' : ''}</p></div>
                          <Icons.ChevronRight size={16} className="text-slate-300 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </React.Fragment>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  const dateLabel = (() => { try { return new Date(active.savedAt).toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'short' }).toUpperCase(); } catch (e) { return ''; } })();
  return (
    <div className="absolute inset-0 flex flex-col bg-white">
      <div className="relative shrink-0 overflow-hidden" style={{ background: '#0a004f', padding: '0 16px 18px' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: V_TEX, backgroundRepeat: 'no-repeat', backgroundPosition: 'right -14px center', backgroundSize: 'auto 210%', opacity: 0.17 }} />
        <div className="absolute pointer-events-none" style={{ top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(47,107,255,0.55), transparent 68%)' }} />
        <div className="absolute left-0 right-0 bottom-0" style={{ height: 5, background: '#2f6bff', clipPath: 'polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%)' }} />
        <div className="relative z-10">
          <Shell.StatusBar dark />
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveId(null)} className="w-[38px] h-[38px] rounded-full flex items-center justify-center text-white active:scale-90 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.1)' }}><Icons.ChevronLeft size={20} /></button>
            <h2 className="text-[21px] font-black italic uppercase text-white flex-1 truncate tracking-[-0.01em] leading-none">{active.name}</h2>
            {canEdit && <button onClick={() => { setRenameVal(active.name); setRenaming(true); }} className="h-[34px] px-3.5 rounded-[20px] flex items-center text-[10px] font-black uppercase tracking-[0.14em] text-white active:scale-95 transition-all shrink-0" style={{ background: 'rgba(255,255,255,0.14)' }}>Rename</button>}
          </div>
          <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] mt-2.5" style={{ color: '#9db4ff' }}>{dateLabel}{active.status === 'template' ? ` \u00b7 Template \u00b7 Used ${active.used || 0}\u00d7` : active.status === 'published' ? ' \u00b7 Published' : ' \u00b7 Draft'}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5 pb-32">
        {(() => {
          const hasNotes = active.notes && active.notes.trim();
          if (!hasNotes && (!canEdit || active.status === 'published') && !notesOpen) return null;
          if (canEdit && !notesOpen && !hasNotes) {
            return (
              <button onClick={() => { setNotesDraft(''); setNotesOpen(true); }} className="flex items-center gap-1.5 py-1 pl-3 text-slate-400 active:scale-[0.98] transition-all" style={{ borderLeft: '4px solid #2f6bff' }}>
                <Icons.Plus size={14} /><span className="text-[10px] font-black uppercase tracking-widest">Notes</span>
              </button>
            );
          }
          if (canEdit && notesOpen) {
            return (
              <textarea value={notesDraft} onChange={(e) => setNotesDraft(e.target.value)} autoFocus rows={2}
                onBlur={() => { setNotes(notesDraft.trim()); setNotesOpen(false); }}
                onKeyDown={(e) => { if (e.key === 'Escape') { setNotes(notesDraft.trim()); setNotesOpen(false); } }}
                placeholder="Add notes about the day…"
                className="w-full pl-3 py-0 text-[13px] font-semibold text-slate-600 placeholder:text-slate-300 bg-transparent outline-none resize-none leading-relaxed"
                style={{ borderLeft: '4px solid #2f6bff', fontSize: 16 }} />
            );
          }
          return (
            <button onClick={() => { if (!canEdit) return; setNotesDraft(active.notes || ''); setNotesOpen(true); }} className={`w-full text-left pl-3 text-[13px] font-semibold text-slate-500 leading-relaxed whitespace-pre-wrap ${canEdit ? 'hover:text-slate-700 transition-colors' : ''}`} style={{ borderLeft: '4px solid #2f6bff' }}>{active.notes}</button>
          );
        })()}
        <div>
          {active.squads.map(squad => {
            const filled = squad.players.filter(s => s).length;
            return (
              <div key={squad.id} className="mb-8">
                <div className="flex items-center gap-2.5 px-1 mb-1">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">{squad.name}</h3>
                  <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">{filled}/{squad.players.length}</span>
                  <span className="flex-1 h-[1.5px]" style={{ background: '#e8edf4' }} />
                  <div className="flex items-center gap-3">
                    {canEdit && <button onClick={() => { setEditSquad(squad.id); setEditSquadName(squad.name); }} className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest transition-colors" style={{ color: '#2f6bff' }}><Icons.Edit size={12} />Edit</button>}
                    {canEdit && active.squads.length > 1 && <button onClick={() => saveActive(active.squads.filter(s => s.id !== squad.id))} className="flex items-center gap-1 text-[9px] font-black text-red-400 uppercase tracking-widest hover:text-red-500 transition-colors"><Icons.X size={12} />Remove</button>}
                  </div>
                </div>
                <div>
                  {squad.players.map((slot, idx) => {
                    const player = slot ? (slot.guest ? { name: slot.playerId, role: 'Guest', pos: slot.pos || 'Fill-in', guest: true } : findP(slot.playerId)) : null;
                    if (!player) {
                      return (
                        <button key={squad.id + idx} onClick={() => canEdit && setPicker({ squadId: squad.id, slotIdx: idx })} className="w-full flex items-center gap-3 py-2.5 group" style={{ borderTop: '1px solid #e8edf4' }}>
                          <span className="w-[26px] text-center text-[14px] font-black italic shrink-0" style={{ color: '#cbd5e1' }}>{idx + 1}</span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-primary/50">Empty Slot</span>
                          {canEdit && <Icons.Plus size={16} className="text-slate-200 ml-auto group-hover:text-primary transition-colors" />}
                        </button>
                      );
                    }
                    const isOver = over && over.squadId === squad.id && over.index === idx;
                    return (
                      <div key={squad.id + idx} draggable={canEdit}
                        onDragStart={() => setDrag({ squadId: squad.id, index: idx })}
                        onDragOver={(e) => { e.preventDefault(); setOver({ squadId: squad.id, index: idx }); }}
                        onDragEnd={() => { setDrag(null); setOver(null); }}
                        onDrop={(e) => { e.preventDefault(); if (!drag || drag.squadId !== squad.id) return; const arr = [...squad.players]; const [m] = arr.splice(drag.index, 1); arr.splice(idx, 0, m); saveActive(active.squads.map(s => s.id === squad.id ? { ...s, players: arr } : s)); setDrag(null); setOver(null); }}
                        onClick={() => canEdit && setSlotMenu({ squadId: squad.id, idx })}
                        className={`flex items-center gap-3 py-2.5 group ${canEdit ? 'cursor-pointer active:opacity-70 transition-opacity' : ''}`} style={isOver ? { borderTop: '2px dashed #2f6bff' } : { borderTop: '1px solid #e8edf4' }}>
                        <span className="w-[26px] text-center text-[14px] font-black italic shrink-0" style={{ color: '#2f6bff' }}>{idx + 1}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-[11.5px] font-black text-slate-900 truncate uppercase tracking-tight leading-tight">{player.name}</p>
                            {(active.captain === player.name || active.vice === player.name) && (
                              <span className="px-1.5 h-[15px] rounded-full flex items-center text-[7.5px] font-black uppercase tracking-[0.12em] shrink-0" style={active.captain === player.name ? { background: '#0a004f', color: '#fff' } : { border: '1.5px solid #0a004f', color: '#0a004f' }}>{active.captain === player.name ? 'C' : 'VC'}</span>
                            )}
                          </div>
                          {(player.role === 'Player' || player.guest) && <p className="text-[8px] font-black uppercase tracking-[0.18em] mt-0.5" style={{ color: '#8b96ab' }}>{player.pos}</p>}
                        </div>
                        {player.status && <div className={`w-2 h-2 rounded-full shrink-0 ${player.status === 'going' ? 'bg-green-500' : player.status === 'absent' ? 'bg-red-500' : 'bg-amber-400'}`} />}
                      </div>
                    );
                  })}
                  {squad.players.length === 0 && <div className="py-4 text-center border-2 border-dashed border-slate-100 rounded-2xl"><p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em]">Empty Squad</p></div>}
                  {canEdit && <button onClick={() => setPicker({ squadId: squad.id })} className="w-full mt-2 py-3 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center gap-1.5 text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"><Icons.Plus size={14} /><span className="text-[9px] font-black uppercase tracking-widest">Add Member</span></button>}
                </div>
              </div>
            );
          })}
          {canEdit && <button onClick={() => { setSquadName(''); setAddingSquad(true); }} className="w-full mt-2 py-5 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center gap-2 text-slate-400 hover:text-primary hover:border-primary/30 transition-all"><Icons.Plus size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Tap To Add Another Squad</span></button>}
        </div>
      </div>
      {canEdit && (
        <div className="absolute left-0 right-0 bottom-0 flex gap-2.5 px-4 pt-3 pb-3.5 bg-white z-20" style={{ borderTop: '1.5px solid #e8edf4' }}>
          <button onClick={() => { setSaveName(active.eventTitle || active.name || ''); setSaveOpen(true); }} className="h-12 px-6 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Check size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Save</span></button>
          <button onClick={() => { setStatus(active.id, 'published'); setActiveId(null); onToast('Lineup published', 'success'); }} className="flex-1 h-12 rounded-2xl text-white flex items-center justify-center gap-2 active:scale-[0.98] transition-all" style={{ background: '#0a004f', boxShadow: '0 14px 30px -14px rgba(10,0,79,0.7)' }}><Icons.Megaphone size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Publish Lineup</span></button>
        </div>
      )}

      {slotMenu && (() => {
        const sq = active.squads.find(s => s.id === slotMenu.squadId);
        const slot = sq && sq.players[slotMenu.idx];
        const pl = slot ? (slot.guest ? { name: slot.playerId } : findP(slot.playerId)) : null;
        return (
          <div className="absolute inset-0 z-[65] flex items-center justify-center bg-black/50 px-6 anim-fade">
            <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
              <div>
                <h3 className="text-base font-black text-slate-900 uppercase italic">{pl ? pl.name : 'Player'}</h3>
                <p className="text-[10px] font-medium text-slate-400 mt-1">Assign a role, swap them out, or remove them.</p>
              </div>
              <div className="flex gap-2.5">
                <button onClick={() => { if (pl) assignRole(pl.name, 'captain'); setSlotMenu(null); }} className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all" style={pl && active.captain === pl.name ? { background: '#0a004f', color: '#fff' } : { border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Star size={14} />{pl && active.captain === pl.name ? 'Captain' : 'Make Captain'}</button>
                <button onClick={() => { if (pl) assignRole(pl.name, 'vice'); setSlotMenu(null); }} className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-[9.5px] font-black uppercase tracking-[0.14em] active:scale-[0.98] transition-all" style={pl && active.vice === pl.name ? { background: '#2f6bff', color: '#fff' } : { border: '1.5px solid #0a004f', color: '#0a004f' }}><Icons.Shield size={14} />{pl && active.vice === pl.name ? 'Vice' : 'Make Vice'}</button>
              </div>
              <button onClick={() => { setPicker({ squadId: slotMenu.squadId, slotIdx: slotMenu.idx }); setSlotMenu(null); }} className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 hover:border-primary hover:bg-primary/5 transition-all text-left">
                <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icons.Repeat size={16} /></div>
                <div><p className="text-xs font-black text-slate-900 uppercase tracking-tight">Change</p><p className="text-[10px] font-medium text-slate-400">Pick a different player</p></div>
              </button>
              <button onClick={() => { saveActive(active.squads.map(s => s.id === slotMenu.squadId ? { ...s, players: s.players.filter((_, i) => i !== slotMenu.idx) } : s)); setSlotMenu(null); }} className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-red-100 hover:bg-red-50 transition-all text-left">
                <div className="w-9 h-9 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0"><Icons.X size={16} /></div>
                <div><p className="text-xs font-black text-red-500 uppercase tracking-tight">Delete</p><p className="text-[10px] font-medium text-slate-400">Remove from lineup</p></div>
              </button>
              <button onClick={() => setSlotMenu(null)} className="w-full h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
            </div>
          </div>
        );
      })()}
      {editSquad && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
            <h3 className="text-base font-black text-slate-900 uppercase italic">Edit Squad Name</h3>
            <input autoFocus value={editSquadName} onChange={e => setEditSquadName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            <div className="flex gap-3">
              <button onClick={() => setEditSquad(null)} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button disabled={!editSquadName.trim()} onClick={() => { saveActive(active.squads.map(s => s.id === editSquad ? { ...s, name: editSquadName.trim() } : s)); setEditSquad(null); }} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Save</button>
            </div>
          </div>
        </div>
      )}
      {saveOpen && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
            <div>
              <h3 className="text-base font-black text-slate-900 uppercase italic">Save Lineup</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-1">Give this lineup a name so you can reuse it later.</p>
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">Lineup Name</p>
              <input autoFocus value={saveName} onChange={e => setSaveName(e.target.value)} placeholder="e.g. Vs Northshore · Sat" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setSaveOpen(false)} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button disabled={!saveName.trim()} onClick={() => { setLineups(prev => prev.map(l => l.id === activeId ? { ...l, name: saveName.trim() } : l)); setSaveOpen(false); setActiveId(null); onToast('Lineup saved \u2713', 'info'); }} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Save Lineup</button>
            </div>
          </div>
        </div>
      )}
      {renaming && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
            <h3 className="text-base font-black text-slate-900 uppercase italic">Rename Lineup</h3>
            <input autoFocus value={renameVal} onChange={e => setRenameVal(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            <div className="flex gap-3">
              <button onClick={() => setRenaming(false)} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button disabled={!renameVal.trim()} onClick={() => { setLineups(prev => prev.map(l => l.id === activeId ? { ...l, name: renameVal.trim() } : l)); setRenaming(false); }} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Save</button>
            </div>
          </div>
        </div>
      )}
      {addingSquad && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
            <h3 className="text-base font-black text-slate-900 uppercase italic">New Squad</h3>
            <input autoFocus value={squadName} onChange={e => setSquadName(e.target.value)} placeholder="e.g. Boat 1, Attack Group" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            <div className="flex gap-3">
              <button onClick={() => setAddingSquad(false)} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button disabled={!squadName.trim()} onClick={() => { saveActive([...active.squads, { id: 'sq' + Date.now(), name: squadName.trim(), players: [] }]); setAddingSquad(false); }} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Create</button>
            </div>
          </div>
        </div>
      )}
      {picker && (() => {
        const sq = active.squads.find(s => s.id === picker.squadId);
        return (
          <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6 py-10 anim-fade">
            <div className="bg-white rounded-[2rem] w-full max-w-sm flex flex-col max-h-[80dvh] overflow-hidden shadow-2xl anim-modal">
              <div className="p-6 shrink-0 flex items-center justify-between" style={{ background: '#0a004f' }}>
                <h3 className="text-base font-black text-white uppercase italic">Add to {sq && sq.name}</h3>
                <button onClick={() => setPicker(null)} className="text-white/40 hover:text-white transition-colors"><Icons.X size={20} /></button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-4 space-y-5 bg-slate-50">
                {(() => {
                  const going = players.filter(p => p.status === 'going');
                  const notGoing = players.filter(p => p.status !== 'going');
                  const renderCard = (p, color) => {
                    const added = sq && sq.players.some(s => s && s.playerId === p.name);
                    return (
                      <button key={p.name} disabled={added} onClick={() => { const arr = [...sq.players]; if (picker.slotIdx != null) arr[picker.slotIdx] = { playerId: p.name }; else arr.push({ playerId: p.name }); saveActive(active.squads.map(s => s.id === picker.squadId ? { ...s, players: arr } : s)); setPicker(null); }} className={`w-full flex items-center gap-3 p-3 bg-white rounded-2xl shadow-sm min-h-[56px] text-left transition-all ${added ? 'border border-dashed border-slate-200 opacity-50 cursor-not-allowed' : `border border-${color}-400 hover:shadow-md active:scale-[0.99]`}`}>
                        <div className={`w-8 h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0 ${added ? 'bg-slate-50 text-slate-300' : `bg-${color}-50 text-${color}-500`}`}>{p.img ? <img src={p.img} alt="" className="w-full h-full object-cover" /> : <Icons.User size={16} />}</div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-black italic ${added ? 'text-slate-400' : 'text-slate-900'}`}>{p.name}</p>
                          {p.role === 'Player' && <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-none mt-1">{p.pos}</p>}
                        </div>
                      </button>
                    );
                  };
                  return (
                    <React.Fragment>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between px-1">
                          <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Going ({going.length})</h5>
                          <div className="h-px flex-1 bg-emerald-100 ml-4" />
                        </div>
                        {going.length ? going.map(p => renderCard(p, 'emerald')) : <p className="text-[10px] font-medium text-slate-400 italic px-1">No players going yet.</p>}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between px-1">
                          <h5 className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Not Going ({notGoing.length})</h5>
                          <div className="h-px flex-1 bg-rose-100 ml-4" />
                        </div>
                        {notGoing.length ? notGoing.map(p => renderCard(p, 'rose')) : <p className="text-[10px] font-medium text-slate-400 italic px-1">Everyone is going.</p>}
                      </div>
                      <button type="button" onClick={() => { setGuestName(''); setGuestPos(''); setGuestOpen(true); }} className="w-full flex items-center justify-center gap-2 p-3 rounded-2xl border-2 border-dashed border-slate-300 text-slate-500 hover:border-primary hover:text-primary transition-all min-h-[52px]"><Icons.Plus size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Add Fill-in Player</span></button>
                    </React.Fragment>
                  );
                })()}
              </div>
              <div className="p-4 border-t border-slate-100 bg-white shrink-0"><button onClick={() => setPicker(null)} style={{ background: '#0a004f' }} className="w-full h-12 rounded-2xl text-white text-[10px] font-black uppercase tracking-widest active:scale-[0.98] transition-all">Close Picker</button></div>
            </div>
          </div>
        );
      })()}
      {guestOpen && picker && (
        <div className="absolute inset-0 z-[70] flex items-center justify-center bg-black/50 px-6 anim-fade">
          <div className="bg-white rounded-[2rem] w-full max-w-sm p-6 space-y-4 anim-modal">
            <h3 className="text-base font-black text-slate-900 uppercase italic">Add Fill-in Player</h3>
            <p className="text-[10px] font-medium text-slate-400 -mt-2">Someone not on the team, just filling in.</p>
            <input autoFocus value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Full name" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            <input value={guestPos} onChange={e => setGuestPos(e.target.value)} placeholder="Position (optional)" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:border-primary/50" style={{ fontSize: 16 }} />
            <div className="flex gap-3">
              <button onClick={() => setGuestOpen(false)} className="flex-1 h-11 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel</button>
              <button disabled={!guestName.trim()} onClick={() => { const sq2 = active.squads.find(s => s.id === picker.squadId); if (sq2) { const arr = [...sq2.players]; const slot = { playerId: guestName.trim(), guest: true, pos: guestPos.trim() || 'Fill-in' }; if (picker.slotIdx != null) arr[picker.slotIdx] = slot; else arr.push(slot); saveActive(active.squads.map(s => s.id === picker.squadId ? { ...s, players: arr } : s)); } setGuestOpen(false); setPicker(null); }} className="flex-1 h-11 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest disabled:opacity-40">Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

window.TeamsScreen = TeamsScreen;
window.TeamDetail = TeamDetail;
