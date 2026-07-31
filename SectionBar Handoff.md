# Vaulte — Section Band ("ANNOUNCEMENTS") component

A navy section-title band that bleeds to the left screen edge, ends in an
angled cut, and is trailed by two skewed "speed-stripe" accents that step
down in size. Includes an optional count chip and an electric-blue baseline.

## Design spec

| Token | Value |
|---|---|
| Navy fill | `#0a004f` |
| Electric accent (stripes, baseline, chip-on-electric) | `#2f6bff` |
| Band height | `36px` (`h-9`) |
| Band width | `min 68%`, `max 80%` of container |
| Angled right cut | 14px horizontal over full height |
| Baseline | 3px tall, full width, `#2f6bff`, pinned to band bottom |
| Stripe 1 (solid) | 6px wide × 32px tall, `#2f6bff`, `skewX(-20deg)` |
| Stripe 2 (faded) | 5px wide × 23px tall, `rgba(47,107,255,0.45)`, `skewX(-20deg)` |
| Stripe gaps | even on both sides (≈ -2px / +6px to offset the skew) |
| Label type | 12px, weight 900, UPPERCASE, italic, letter-spacing 0.18em |
| Count chip | white pill, navy text, ~22×20px, radius full |
| Left-edge bleed | the row uses `-ml-4` to cancel its container's `px-4` |

The angled cut is a CSS `clip-path` polygon; the stripes are plain skewed
rectangles (not part of the clip) so they read as detached.

---

## React + Tailwind (matches the existing codebase)

```jsx
// Lives inside a container with horizontal padding `px-4`.
// The `-ml-4` makes the band bleed to the screen's left edge.
function SectionBar({ label, count, action }) {
  return (
    <div className="flex items-center -ml-4" style={{ height: 38 }}>
      {/* Navy band: angled-cut right end + electric baseline */}
      <div
        className="relative flex items-center justify-between h-9 pl-5 pr-5 text-white overflow-hidden"
        style={{
          minWidth: '68%',
          maxWidth: '80%',
          background: '#0a004f',
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
        }}
      >
        <div className="relative flex items-center gap-2.5 min-w-0">
          {/* alert-circle icon, 15px, stroke 2.5 */}
          <AlertCircleIcon size={15} className="shrink-0" />
          <span className="text-[12px] font-black uppercase italic tracking-[0.18em] whitespace-nowrap">
            {label}
          </span>
        </div>

        {count != null && count > 0 && (
          <span className="relative ml-3 min-w-[22px] h-[20px] px-1.5 rounded-full flex items-center justify-center bg-white text-[11px] font-black shrink-0" style={{ color: '#0a004f' }}>
            {count}
          </span>
        )}

        {/* Electric baseline */}
        <div className="absolute left-0 right-0 bottom-0" style={{ height: 3, background: '#2f6bff' }} />
      </div>

      {/* Detached speed stripes (decreasing) */}
      <div className="shrink-0" style={{ marginLeft: -2, width: 6, height: 32, background: '#2f6bff', transform: 'skewX(-20deg)' }} />
      <div className="shrink-0" style={{ marginLeft: 6, width: 5, height: 23, background: 'rgba(47,107,255,0.45)', transform: 'skewX(-20deg)' }} />

      {/* Optional right-aligned action (e.g. a manage button) */}
      {action && <div className="ml-auto pl-2">{action}</div>}
    </div>
  );
}
```

Usage:

```jsx
<div className="px-4">
  <SectionBar label="Announcements" count={3} />
  {/* cards… */}
</div>
```

---

## Framework-agnostic HTML + CSS

```html
<div class="vaulte-bandrow">
  <div class="vaulte-band">
    <span class="vaulte-band__label">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="15" height="15">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
      </svg>
      Announcements
    </span>
    <span class="vaulte-band__chip">3</span>
    <span class="vaulte-band__baseline"></span>
  </div>
  <span class="vaulte-stripe vaulte-stripe--1"></span>
  <span class="vaulte-stripe vaulte-stripe--2"></span>
</div>
```

```css
:root { --navy:#0a004f; --electric:#2f6bff; }

.vaulte-bandrow{ display:flex; align-items:center; height:38px; }

.vaulte-band{
  position:relative; display:flex; align-items:center; justify-content:space-between;
  height:36px; padding:0 20px; min-width:68%; max-width:80%;
  color:#fff; background:var(--navy); overflow:hidden;
  clip-path:polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
}
.vaulte-band__label{
  display:flex; align-items:center; gap:10px;
  font-size:12px; font-weight:900; text-transform:uppercase; font-style:italic;
  letter-spacing:.18em; white-space:nowrap;
}
.vaulte-band__chip{
  margin-left:12px; min-width:22px; height:20px; padding:0 6px;
  display:flex; align-items:center; justify-content:center;
  border-radius:9999px; background:#fff; color:var(--navy);
  font-size:11px; font-weight:900; flex:none;
}
.vaulte-band__baseline{
  position:absolute; left:0; right:0; bottom:0; height:3px; background:var(--electric);
}

.vaulte-stripe{ flex:none; transform:skewX(-20deg); }
.vaulte-stripe--1{ margin-left:-2px; width:6px; height:32px; background:var(--electric); }
.vaulte-stripe--2{ margin-left:6px;  width:5px; height:23px; background:rgba(47,107,255,.45); }
```

Notes
- Font in the live app is **Geist** (weights up to 900). Any geometric/grotesque
  black weight works; the italic + wide tracking is what gives it the sporty feel.
- To bleed to the screen edge, the row sits in a padded container and uses a
  negative left margin equal to that padding (`-ml-4` against `px-4`).
- The two stripes are intentionally *outside* the clip-path so they read as
  separate motion marks.
