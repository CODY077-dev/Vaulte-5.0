// ============ Shared content cards ============
const { PageHeading, PageSubtitle, SectionLabel, PrimaryBtn, SecondaryBtn, PillBtn, IconBtn, Avatar, Crest, RoleBadge, StatusBadge, EVENT_STYLE, Input, FieldLabel, Empty } = UI;

// Header used on every primary screen
function PageHeader({ title, subtitle, profileName, onProfile, action }) {
  return (
    <div className="flex items-start justify-between px-5 pt-2 pb-4">
      <div>
        <PageHeading>{title}</PageHeading>
        <PageSubtitle>{subtitle}</PageSubtitle>
      </div>
      <div className="flex items-center gap-2">
        {action}
        {onProfile && (
          <button onClick={onProfile} className="flex items-center gap-2 pl-1 pr-1 py-1 rounded-full bg-white shadow-sm border border-slate-100 active:scale-95 transition-all">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-2">Profile</span>
            <Avatar name={profileName} size={28} rounded="rounded-xl" />
          </button>
        )}
      </div>
    </div>
  );
}

// Date strip
function DateStrip({ selected, onSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-5 pb-1">
      {DATE_STRIP.map((d) => {
        const on = selected === d.dnum;
        return (
          <button key={d.dnum} onClick={() => onSelect(d.dnum)}
            className={`shrink-0 w-14 h-[68px] rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all active:scale-95 ${on ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-slate-900 shadow-sm border border-slate-100'}`}>
            <span className="text-lg font-black leading-none">{d.dnum}</span>
            <span className={`text-[9px] font-black uppercase tracking-widest ${on ? 'text-white/70' : 'text-slate-400'}`}>{d.day}</span>
          </button>
        );
      })}
    </div>
  );
}

// Event card with live RSVP
function EventCard({ ev, onRsvp, canRsvp = true, onLocation }) {
  const st = EVENT_STYLE[ev.type];
  const team = TEAMS.find(t => t.id === ev.team);
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <div className="flex items-start gap-3">
        <div className={`${st.bg} rounded-2xl w-14 h-14 flex flex-col items-center justify-center shrink-0`}>
          <span className={`text-[9px] font-black uppercase tracking-wider ${st.tc}`}>{ev.day}</span>
          <span className={`text-xl font-black leading-none ${st.tc}`}>{ev.dnum}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`text-[9px] font-black uppercase tracking-widest ${st.tc}`}>{st.label}</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><Icons.Clock size={12} />{ev.time}</span>
          </div>
          <h4 className="text-sm font-bold text-slate-900 mt-1 truncate">{ev.title}</h4>
          <button onClick={() => onLocation && onLocation(ev)} className="flex items-center gap-1 mt-1 text-[11px] font-medium text-slate-500 hover:text-primary transition-colors">
            <Icons.Pin size={12} className="text-slate-400" /><span className="truncate">{ev.location}</span>
          </button>
        </div>
        {team && <Crest team={team} size={36} />}
      </div>
      {canRsvp && (
        <div className="flex gap-2 mt-3.5">
          <button onClick={() => onRsvp(ev.id, 'going')}
            className={`flex-1 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 ${ev.rsvp === 'going' ? 'bg-green-500 text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
            <Icons.Check size={14} stroke={3} />Going
          </button>
          <button onClick={() => onRsvp(ev.id, 'absent')}
            className={`flex-1 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 ${ev.rsvp === 'absent' ? 'bg-red-500 text-white shadow-sm' : 'border-2 border-slate-200 text-slate-500'}`}>
            <Icons.X size={14} stroke={3} />Can&rsquo;t Make It
          </button>
        </div>
      )}
    </div>
  );
}

// Announcement card
function AnnouncementCard({ a, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border-l-[3px] border-primary p-4">
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-900 flex-1">{a.title}</h4>
        {a.own && (
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => onEdit && onEdit(a)} className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary"><Icons.Edit size={14} /></button>
            <button onClick={() => onDelete && onDelete(a)} className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-red-500"><Icons.Trash size={14} /></button>
          </div>
        )}
      </div>
      <p className="text-sm font-medium text-slate-600 mt-1.5 leading-relaxed" style={{ textWrap: 'pretty' }}>{a.content}</p>
      <div className="flex items-center gap-2 mt-3">
        <Avatar name={a.sender} size={22} rounded="rounded-lg" />
        <span className="text-[11px] font-bold text-slate-700">{a.sender}</span>
        <RoleBadge>{a.role}</RoleBadge>
        <span className="text-[10px] font-medium text-slate-400 ml-auto">{a.date}</span>
      </div>
    </div>
  );
}

// Squad attendance card
function AttendanceCard({ team, onTap }) {
  return (
    <button onClick={onTap} className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3 active:scale-[0.99] transition-all text-left">
      <Crest team={team} size={44} />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-slate-900 truncate">{team.name}</h4>
        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">{team.age} · {team.members} players</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-center">
          <div className="text-lg font-black text-green-600 leading-none">{team.going}</div>
          <div className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1">Going</div>
        </div>
        <div className="w-px h-8 bg-slate-100" />
        <div className="text-center">
          <div className="text-lg font-black text-red-500 leading-none">{team.absent}</div>
          <div className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1">Out</div>
        </div>
      </div>
    </button>
  );
}

// Broadcast composer (collapsible)
function Broadcast({ onToast }) {
  const [open, setOpen] = React.useState(false);
  const [team, setTeam] = React.useState(TEAMS[0].id);
  const [title, setTitle] = React.useState('');
  const [msg, setMsg] = React.useState('');
  const send = () => {
    if (!title.trim() || !msg.trim()) { onToast('Add a title and message'); return; }
    onToast('Broadcast sent \u2713', 'info'); setTitle(''); setMsg(''); setOpen(false);
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center"><Icons.Megaphone size={18} className="text-primary" /></div>
        <div className="flex-1 text-left">
          <h4 className="text-sm font-bold text-slate-900">New Broadcast</h4>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Message your squad</p>
        </div>
        <Icons.ChevronDown size={18} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 anim-expand">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select value={team} onChange={(e) => setTeam(e.target.value)} className="w-full h-11 bg-slate-50 rounded-xl border border-slate-100 px-3 pr-8 text-sm font-bold text-slate-700 appearance-none focus:outline-none">
                {TEAMS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <Icons.ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
            <IconBtn className="rounded-xl"><Icons.User size={18} /></IconBtn>
          </div>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" maxLength={100} className="h-11" />
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Write your message\u2026" maxLength={1000} rows={3}
            className="w-full bg-slate-50 rounded-xl border border-slate-100 p-3 text-sm font-medium text-slate-700 placeholder:text-slate-300 focus:outline-none resize-none" style={{ fontSize: 16 }} />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-slate-400">{msg.length}/1000</span>
            <button onClick={send} className="px-5 h-10 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2 active:scale-95 transition-all"><Icons.Send size={14} />Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

window.Cards = { PageHeader, DateStrip, EventCard, AnnouncementCard, AttendanceCard, Broadcast };
