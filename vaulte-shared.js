/* ============================================================================
   VAULTE SHARED CONTRACT  —  single source of truth for the app AND the web
   dashboard. Plain JS, no build step, no framework. Load it FIRST, before any
   other script, in both products:

       <script src="vaulte-shared.js"></script>

   Everything here is data the two products must agree on. Anything visual or
   screen-specific belongs in the product, not in this file.

   Rules of engagement
     - Change this file in the repo, not in one product. Both pull it.
     - Additive changes are safe. Renaming a key is a breaking change: bump
       VAULTE.version and note it in the changelog at the bottom.
   ========================================================================== */
(function (root) {
  'use strict';

  // ---------------------------------------------------------------- tokens
  // Brand palette. Every navy surface, chip and outline in both products
  // resolves to one of these — no ad-hoc hexes.
  var COLORS = {
    navy: '#0a004f',          // primary surface + hard outlines
    electric: '#2f6bff',      // accent: rules, ticks, active states
    onNavy: '#9db4ff',        // secondary text ON navy
    onNavyStrong: '#d5deff',  // primary text ON navy (not pure white)
    ink: '#0f172a',           // body text on white
    muted: '#64748b',
    faint: '#94a3b8',
    line: '#e8edf4',          // hairline dividers
    surface: '#ffffff',
    canvas: '#f7f8fb',
    // status
    going: '#2f9e6b',
    out: '#d63b4b',
    tbd: '#9aa6bf',
    required: '#e5484d',      // required-field asterisk
    warn: '#d97706',          // medical / caution
    danger: '#ef4444'         // emergency contact
  };

  // The Vaulte "V" watermark used on every navy surface, traced from
  // assets/vaulte-full.png. viewBox 0 0 429 284.
  var V_PATH = 'M0,0 H101 L196,218 L342,0 H429 L231,284 H156 Z';
  var V_TEX = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 429 284\'%3E%3Cpath d=\'' +
    V_PATH + '\' fill=\'%232f6bff\'/%3E%3C/svg%3E")';

  // Standard navy-surface treatment (app: inline styles; dashboard: same values).
  var SURFACE = {
    watermark: {
      backgroundImage: V_TEX,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right -14px center',
      backgroundSize: 'auto 210%',
      opacity: 0.17
    },
    // slanted electric baseline under navy headers
    baseline: { height: 4, background: COLORS.electric, clipPath: 'polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)' },
    outline: '1.5px solid ' + COLORS.navy,
    radius: { card: 22, sheet: 30, chip: 999, field: 16 }
  };

  var TYPE = {
    family: "Archivo, 'Archivo', system-ui, sans-serif",
    // Titles are black italic uppercase with negative tracking.
    title: { weight: 900, italic: true, uppercase: true, tracking: '-0.01em' },
    // Section labels / eyebrows are black uppercase with wide tracking.
    label: { weight: 900, uppercase: true, tracking: '0.18em' },
    minSize: 8 // never smaller than this in either product
  };

  // ------------------------------------------------------------ sport config
  // Sport is a TEAM-level property, set once (dashboard) and inherited by the
  // app. The app never asks for it. Adding a sport here is all it takes for
  // both products to relabel.
  //
  //   kinds      H2H  head-to-head fixture (home vs away)
  //              RACE regatta / meet with placings
  //              LOG  training log / testing
  //   scoreWord  what the result is called
  //   timeLabel  what the start time is called
  //   matchLabel what a competitive event is called
  //   roleWords  captain-equivalents offered on a profile
  //   seatWord   what a lineup slot is called (null = unordered squad)
  var SPORT_CONFIG = {
    'Football':         { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Kickoff',      matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Rugby Union':      { kinds: ['H2H', 'LOG'], scoreWord: 'Points',   timeLabel: 'Kickoff',      matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Rugby League':     { kinds: ['H2H', 'LOG'], scoreWord: 'Points',   timeLabel: 'Kickoff',      matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Netball':          { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Centre pass',  matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Basketball':       { kinds: ['H2H', 'LOG'], scoreWord: 'Points',   timeLabel: 'Tip-off',      matchLabel: 'Game',    roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Cricket':          { kinds: ['H2H', 'LOG'], scoreWord: 'Runs',     timeLabel: 'First ball',   matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Hockey':           { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Push-back',    matchLabel: 'Match',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true },
    'Volleyball':       { kinds: ['H2H', 'LOG'], scoreWord: 'Sets',     timeLabel: 'First serve',  matchLabel: 'Match',   roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Touch':            { kinds: ['H2H', 'LOG'], scoreWord: 'Tries',    timeLabel: 'Kickoff',      matchLabel: 'Match',   roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Softball':         { kinds: ['H2H', 'LOG'], scoreWord: 'Runs',     timeLabel: 'First pitch',  matchLabel: 'Game',    roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Baseball':         { kinds: ['H2H', 'LOG'], scoreWord: 'Runs',     timeLabel: 'First pitch',  matchLabel: 'Game',    roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Futsal':           { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Kickoff',      matchLabel: 'Match',   roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Water Polo':       { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'First whistle', matchLabel: 'Match',  roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Handball':         { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Throw-off',    matchLabel: 'Match',   roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Lacrosse':         { kinds: ['H2H', 'LOG'], scoreWord: 'Goals',    timeLabel: 'Face-off',     matchLabel: 'Match',   roleWords: ['Captain'],                 seatWord: null, numbers: true },
    'Ultimate':         { kinds: ['H2H', 'LOG'], scoreWord: 'Points',   timeLabel: 'Pull',         matchLabel: 'Game',    roleWords: ['Captain'],                 seatWord: null, numbers: false },
    'Tennis':           { kinds: ['H2H', 'LOG'], scoreWord: 'Sets',     timeLabel: 'First serve',  matchLabel: 'Match',   roleWords: [],                          seatWord: null, numbers: false },
    'Badminton':        { kinds: ['H2H', 'LOG'], scoreWord: 'Sets',     timeLabel: 'First serve',  matchLabel: 'Match',   roleWords: [],                          seatWord: null, numbers: false },
    'Squash':           { kinds: ['H2H', 'LOG'], scoreWord: 'Games',    timeLabel: 'First serve',  matchLabel: 'Match',   roleWords: [],                          seatWord: null, numbers: false },
    'Rowing':           { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'First race',  matchLabel: 'Regatta', roleWords: ['Stroke', 'Cox'],           seatWord: 'Seat', numbers: false },
    'Waka Ama':         { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'First race',  matchLabel: 'Regatta', roleWords: ['Steerer'],                 seatWord: 'Seat', numbers: false },
    'Surf Life Saving': { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'First event', matchLabel: 'Carnival', roleWords: ['Captain'],                seatWord: null, numbers: false },
    'Athletics':        { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'First event', matchLabel: 'Meet',    roleWords: ['Captain'],                 seatWord: null, numbers: false },
    'Swimming':         { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'First heat',  matchLabel: 'Meet',    roleWords: ['Captain'],                 seatWord: 'Lane', numbers: false },
    'Cycling':          { kinds: ['RACE', 'LOG'], scoreWord: 'Placings', timeLabel: 'Roll-out',    matchLabel: 'Race',    roleWords: ['Captain'],                 seatWord: null, numbers: false },
    'Golf':             { kinds: ['RACE', 'LOG'], scoreWord: 'Strokes',  timeLabel: 'Tee time',    matchLabel: 'Round',   roleWords: ['Captain'],                 seatWord: null, numbers: false },
    'Other':            { kinds: ['H2H', 'RACE', 'LOG'], scoreWord: 'Score', timeLabel: 'Start',   matchLabel: 'Event',   roleWords: ['Captain', 'Vice Captain'], seatWord: null, numbers: true }
  };

  // Ordered list for the sport picker. Keep in sync with SPORT_CONFIG keys.
  var SPORTS = Object.keys(SPORT_CONFIG);

  function sportCfg(sport) {
    return SPORT_CONFIG[sport] || SPORT_CONFIG['Other'];
  }
  // true when a sport has no home/away fixture — use regatta/meet fields.
  function isRaceSport(sport) {
    var c = sportCfg(sport);
    return c.kinds.indexOf('RACE') > -1 && c.kinds.indexOf('H2H') === -1;
  }

  // -------------------------------------------------------------- event model
  // ONE event object, three views. Both products read and write this shape.
  var EVENT_TYPES = [
    { key: 'training', label: 'Training', icon: 'Activity' },
    { key: 'game',     label: 'Match',    icon: 'Trophy'  },   // relabelled per sport (matchLabel)
    { key: 'meeting',  label: 'Meeting',  icon: 'Users'   },
    { key: 'event',    label: 'Event',    icon: 'PartyPopper' },
    { key: 'custom',   label: 'Custom',   icon: 'Edit'    },
    { key: 'testing',  label: 'Testing',  icon: 'Clipboard' }
  ];

  // Reference shape — documentation, and a template for new events.
  var EVENT_SCHEMA = {
    id: 'string',
    team: 'team id',
    type: 'training | game | meeting | event | custom | testing',
    title: 'string (required)',
    date: 'YYYY-MM-DD (required)',
    time: 'h:mm AM/PM (required)',
    end: 'h:mm AM/PM | null',
    location: 'string | null',
    notes: 'string | null',
    repeat: 'false | { weekly: true, days: ["Tue","Thu"] }',
    rsvp: 'going | absent | null   (per signed-in member)',
    // type === 'game', H2H sports
    home: 'string', away: 'string', competition: 'string | null',
    hs: 'number | null', as: 'number | null',
    status: 'upcoming | won | lost | draw',
    // type === 'game', RACE sports
    meet: 'string', heat: 'string | null', lane: 'string | null',
    placing: 'number | null', fieldSize: 'number | null',
    // type === 'testing'
    selfInput: 'boolean', metrics: '[TESTING_METRIC]'
  };

  function newEvent(over) {
    var e = {
      id: 'e' + Math.random().toString(36).slice(2, 8),
      team: null, type: 'training', title: '', date: null, time: null, end: null,
      location: null, notes: null, repeat: false, rsvp: null
    };
    for (var k in (over || {})) e[k] = over[k];
    return e;
  }

  // ------------------------------------------------------------- build blocks
  // Training blocks are authored on the dashboard and READ-ONLY in the app.
  // When on === false the app shows no trace of them.
  // NOTE: currently one cycle for the whole account. Per-team cycles will move
  // this to { byTeam: { teamId: {...} } } — a breaking change when it lands.
  var BUILD_BLOCKS = {
    on: true,
    cycleDays: 7,
    start: '2026-06-01',
    blocks: [
      ['Build 1', 'Base Work'],
      ['Build 2', 'Load Building'],
      ['Build 3', 'Heavy Load'],
      ['Peak', 'Sharpening'],
      ['Taper', 'Easing Off'],
      ['Recovery', 'Rest Week']
    ],
    note: 'Two full-squad sessions plus a match each week. Volume steps up before Peak.'
  };

  // Which block a date falls in, or -1 for outside the cycle / blocks off.
  function bbWeekIndex(dateStr, cfg) {
    var B = cfg || BUILD_BLOCKS;
    if (!B.on || !dateStr) return -1;
    var s = new Date(B.start + 'T00:00:00');
    var d = new Date(dateStr + 'T00:00:00');
    var i = Math.floor((d - s) / (B.cycleDays * 86400000));
    return i >= 0 && i < B.blocks.length ? i : -1;
  }

  // Human date range for block i, e.g. "1 Jun – 7 Jun".
  function bbRange(i, cfg) {
    var B = cfg || BUILD_BLOCKS;
    var s = new Date(B.start + 'T00:00:00');
    s.setDate(s.getDate() + i * B.cycleDays);
    var e = new Date(s);
    e.setDate(e.getDate() + B.cycleDays - 1);
    var f = function (x) { return x.getDate() + ' ' + x.toLocaleDateString('en-NZ', { month: 'short' }); };
    return f(s) + ' \u2013 ' + f(e);
  }

  // ----------------------------------------------------------------- testing
  // Vocabulary: METRIC, UNIT, PARAMETER, BETTER IS, SELF / COACH.
  var TESTING_UNITS = ['Time mm:ss.s', 'Distance (m)', 'Weight (kg)', 'Reps', 'Watts', 'Height (cm)'];
  var TESTING_METRIC = {
    id: 'string', name: 'string', unit: 'one of TESTING_UNITS',
    parameter: 'string — e.g. "2000 m"', better: 'LOWER | HIGHER'
  };
  // A saved result. source records who entered it; COACH overrides SELF.
  var TESTING_ENTRY = { value: 'string', source: 'self | coach', date: 'YYYY-MM-DD' };

  function newMetric() {
    return { id: 'm' + Math.random().toString(36).slice(2, 7), name: '', unit: TESTING_UNITS[0], parameter: '', better: 'LOWER' };
  }
  // 'Time mm:ss.s' -> seconds; everything else -> float.
  function toNum(v) {
    if (v == null || v === '') return null;
    var s = String(v).trim();
    if (s.indexOf(':') > -1) {
      var p = s.split(':');
      var n = parseFloat(p[0]) * 60 + parseFloat(p[1]);
      return isNaN(n) ? null : n;
    }
    var f = parseFloat(s);
    return isNaN(f) ? null : f;
  }
  // seconds -> "7:18.2"
  function fmtTime(sec) {
    if (sec == null) return '';
    var m = Math.floor(sec / 60), s = sec - m * 60;
    return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
  }
  // /500 m split for rowing-style metrics.
  function split500(sec, metres) {
    if (sec == null || !metres) return null;
    return fmtTime(sec / (metres / 500));
  }

  // ------------------------------------------------------------------ roles
  var ROLES = {
    club:      { label: 'Club Admin', canEditTeams: true,  canPost: true,  canScore: true,  canTest: true  },
    coach:     { label: 'Coach',      canEditTeams: true,  canPost: true,  canScore: true,  canTest: true  },
    manager:   { label: 'Manager',    canEditTeams: true,  canPost: true,  canScore: true,  canTest: false },
    member:    { label: 'Member',     canEditTeams: false, canPost: false, canScore: false, canTest: false },
    supporter: { label: 'Supporter',  canEditTeams: false, canPost: false, canScore: false, canTest: false }
  };

  var RSVP = ['going', 'absent', null];

  // ------------------------------------------------------------------ export
  root.VAULTE = {
    version: '1.0.0',
    COLORS: COLORS, TYPE: TYPE, SURFACE: SURFACE, V_PATH: V_PATH, V_TEX: V_TEX,
    SPORTS: SPORTS, SPORT_CONFIG: SPORT_CONFIG, sportCfg: sportCfg, isRaceSport: isRaceSport,
    EVENT_TYPES: EVENT_TYPES, EVENT_SCHEMA: EVENT_SCHEMA, newEvent: newEvent,
    BUILD_BLOCKS: BUILD_BLOCKS, bbWeekIndex: bbWeekIndex, bbRange: bbRange,
    TESTING_UNITS: TESTING_UNITS, TESTING_METRIC: TESTING_METRIC, TESTING_ENTRY: TESTING_ENTRY,
    newMetric: newMetric, toNum: toNum, fmtTime: fmtTime, split500: split500,
    ROLES: ROLES, RSVP: RSVP
  };

  // Back-compat globals the app already references. New code should read
  // from VAULTE.* so the dashboard and app stay symmetrical.
  root.V_TEX = V_TEX;
  root.SPORTS = SPORTS;
  root.BUILD_BLOCKS = BUILD_BLOCKS;
  root.bbWeekIndex = bbWeekIndex;
  root.bbRange = bbRange;
}(typeof window !== 'undefined' ? window : globalThis));

/* ----------------------------------------------------------------- changelog
   1.0.0  Extracted from the app: tokens, V watermark, 27-sport config table
          (all sports mapped — previously only 4), event schema + types,
          build blocks, testing units/helpers, roles.
   -------------------------------------------------------------------------- */
