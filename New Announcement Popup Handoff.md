# Vaulte — New Announcement popup (composer modal)

Navy "energy" header (electric glow + accent baseline + glass megaphone tile),
white body with electric-blue accents (active toggle, accent left-rails on the
inputs), and a full-width navy CTA. Brand colours: navy `#0a004f`, electric `#2f6bff`.

## Layout / spec

| Part | Spec |
|---|---|
| Overlay | full-screen `rgba(0,0,0,0.5)`, click to close |
| Card | white, `max-width 384px`, radius `2rem` (32px), `overflow:hidden` |
| Header | navy `#0a004f`, radial electric glow top-right, 3px electric baseline at its bottom |
| Header icon | 48×48 rounded-2xl glass tile (`rgba(255,255,255,0.14)` + 1px `rgba(255,255,255,0.2)` border), megaphone |
| Header title | white, 20px, weight 900, UPPERCASE, italic |
| Close | 40×40 round glass button, white icon |
| Teams/Direct toggle | 2-col grid; active = electric `#2f6bff` fill, white text, glow shadow; inactive = `#f4f5f9`, slate-400 |
| Send To | `#f4f5f9` field, 48px, label "SEND TO" (10px black 0.18em slate-400), chevron |
| Title input | `#f4f5f9`, 56px, `border-left:3px solid #2f6bff` |
| Message textarea | `#f4f5f9`, ~4 rows, `border-left:3px solid #2f6bff` |
| Mark as Urgent | bell + label; toggle turns **red** (`#ef4444`) when on (semantic, not blue) |
| CTA | full-width, 52px, navy `#0a004f`, white, weight 900 UPPERCASE italic, paper-plane icon, "Send Announcement" |

---

## React + Tailwind (drop-in)

```jsx
function NewAnnouncementModal({ onClose, onSend }) {
  const [mode, setMode] = React.useState('teams');   // 'teams' | 'direct'
  const [sendTo, setSendTo] = React.useState('All Teams');
  const [title, setTitle] = React.useState('');
  const [msg, setMsg] = React.useState('');
  const [urgent, setUrgent] = React.useState(false);

  const accent = '#2f6bff', navy = '#0a004f';
  const send = () => {
    if (!title.trim() || !msg.trim()) return;          // add your own toast
    onSend?.({ mode, sendTo, title: title.trim(), content: msg.trim(), urgent });
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-[92%] max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden">

        {/* Navy energy header */}
        <div className="relative px-5 pt-6 pb-7 text-white overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <radialGradient id="naHdr" cx="0.9" cy="0" r="0.95">
                <stop offset="0" stopColor={accent} stopOpacity="0.85" />
                <stop offset="1" stopColor={accent} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="360" height="120" fill={navy} />
            <rect width="360" height="120" fill="url(#naHdr)" opacity="0.5" />
          </svg>
          <div className="relative flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                 style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.2)' }}>
              <MegaphoneIcon size={22} />
            </div>
            <h3 className="flex-1 text-xl font-black uppercase italic tracking-tight leading-none">New Announcement</h3>
            <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 active:scale-90 transition-all shrink-0"
                    style={{ background: 'rgba(255,255,255,0.12)' }}>
              <XIcon size={18} />
            </button>
          </div>
          <div className="absolute left-0 right-0 bottom-0 h-[3px]" style={{ background: accent }} />
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Teams / Direct toggle */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {['teams', 'direct'].map((m) => {
              const on = mode === m;
              return (
                <button key={m} onClick={() => setMode(m)}
                  className={`h-12 rounded-2xl flex items-center justify-center gap-2 text-[12px] font-black uppercase tracking-widest transition-all ${on ? 'text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}
                  style={on ? { background: accent, boxShadow: '0 8px 18px -8px rgba(47,107,255,0.7)' } : undefined}>
                  {m === 'teams' ? <UsersIcon size={16} /> : <MessageIcon size={16} />}
                  {m === 'teams' ? 'Teams' : 'Direct'}
                </button>
              );
            })}
          </div>

          {/* Send To */}
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Send To</p>
          <button className="w-full h-12 px-4 rounded-2xl bg-slate-50 flex items-center justify-between mb-4">
            <span className="text-[13px] font-black uppercase tracking-widest text-slate-900">{sendTo}</span>
            <ChevronDownIcon size={18} className="text-slate-400" />
          </button>

          {/* Title */}
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" maxLength={100}
            className="w-full h-14 bg-slate-50 rounded-2xl px-4 text-base font-bold text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 mb-4"
            style={{ fontSize: 16, borderLeft: `3px solid ${accent}` }} />

          {/* Message */}
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} maxLength={1000} placeholder="Message"
            className="w-full bg-slate-50 rounded-2xl p-4 text-base font-medium text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20 resize-none mb-4"
            style={{ fontSize: 16, borderLeft: `3px solid ${accent}` }} />

          {/* Mark as urgent (red = semantic) */}
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5 text-[12px] font-black uppercase tracking-widest"
                  style={{ color: urgent ? '#ef4444' : '#334155' }}>
              <BellIcon size={18} style={{ color: urgent ? '#ef4444' : '#94a3b8' }} />
              Mark as Urgent
            </span>
            <button onClick={() => setUrgent(!urgent)}
              className={`w-12 h-6 rounded-full relative shrink-0 transition-colors ${urgent ? 'bg-red-500' : 'bg-slate-200'}`}>
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${urgent ? 'left-[26px]' : 'left-0.5'}`} />
            </button>
          </div>

          {/* CTA */}
          <button onClick={send}
            className="w-full mt-5 flex items-center justify-center gap-2 rounded-2xl text-white text-[13px] font-black uppercase tracking-widest italic active:scale-[0.99] transition-all"
            style={{ height: 52, background: navy }}>
            <SendIcon size={18} /> Send Announcement
          </button>
        </div>
      </div>
    </div>
  );
}
```

### Icons
Uses Lucide-style outline icons at stroke-width ~2.4: `Megaphone`, `X`, `Users`,
`MessageSquare`, `ChevronDown`, `Bell`, `Send`. Swap in your icon set.

### Font
App font is **Geist** (weights to 900). The italic + wide tracking on the
title/CTA gives the sporty feel — any geometric/grotesque black weight works.

### Notes
- The card is `overflow:hidden`; if you add an expanding "Send To" dropdown,
  render it in a portal or allow the card to grow so it isn't clipped.
- Header glow is a single radial gradient rect; the 3px electric baseline sits
  flush at the header's bottom edge.
- Keep the **urgent** toggle red — it's a semantic alert state, not a brand accent.
