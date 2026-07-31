// ============ Vaulte sample data ============

// Default square-rounded avatar (grey silhouette) as data — we render initials tiles instead of photos.
const AV_COLORS = ['#1e1b4b', '#0f766e', '#9a3412', '#7c2d12', '#3730a3', '#155e75', '#831843', '#1e3a8a'];
const avatarColor = (name) => AV_COLORS[(name||'?').split('').reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];
const initials = (name) => (name||'?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
// Ordinal day-of-month: '02' -> '2nd', '13' -> '13th'
const ord = (d) => { const n = parseInt(d, 10); if (!n) return d; const s = ['th','st','nd','rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

const TEAMS = [
  { id: 'kingsford', name: 'Kingsford United', sport: 'Football', code: 'KRK-7741', color: '#1e1b4b', members: 18, coach: 'Daniel Reeve', age: 'U17', going: 14, absent: 2, pending: 2 },
  { id: 'harbour', name: 'Harbour City FC', sport: 'Football', code: 'KRK-2208', color: '#0f766e', members: 22, coach: 'Daniel Reeve', age: 'Senior A', going: 16, absent: 4, pending: 2 },
  { id: 'eastside', name: 'Eastside Rovers', sport: 'Football', code: 'KRK-5530', color: '#9a3412', members: 16, coach: 'Mia Tanaka', age: 'U15', going: 11, absent: 3, pending: 2 },
  { id: 'juniors', name: 'Kingsford United U8', sport: 'Football', code: 'KRK-0808', color: '#155e75', members: 9, coach: 'Mia Tanaka', age: 'U8', going: 7, absent: 1, pending: 1 },
];

const PLAYERS = {
  kingsford: [
    { name: 'Jordan Pierce', role: 'Captain', pos: 'GK', num: 1, age: 16, status: 'going' },
    { name: 'Marcus Webb', role: 'Player', pos: 'RB', num: 2, age: 16, status: 'going' },
    { name: 'Tane Wiremu', role: 'Player', pos: 'CB', num: 4, age: 17, status: 'going' },
    { name: 'Eli Brooks', role: 'Player', pos: 'CB', num: 5, age: 16, status: 'absent', reason: 'Away with family this weekend' },
    { name: 'Sam O\u2019Connor', role: 'Player', pos: 'LB', num: 3, age: 17, status: 'going' },
    { name: 'Leo Faata', role: 'Vice Captain', pos: 'CM', num: 8, age: 17, status: 'going' },
    { name: 'Ravi Singh', role: 'Player', pos: 'CM', num: 6, age: 16, status: 'pending' },
    { name: 'Noah Clarke', role: 'Player', pos: 'CAM', num: 10, age: 16, status: 'going' },
    { name: 'Kai Nakamura', role: 'Player', pos: 'RW', num: 7, age: 17, status: 'going' },
    { name: 'Diego Alvarez', role: 'Player', pos: 'LW', num: 11, age: 16, status: 'going' },
    { name: 'Hone Witana', role: 'Player', pos: 'ST', num: 9, age: 17, status: 'absent', reason: 'Recovering from a hamstring strain' },
    { name: 'Caleb Moana', role: 'Player', pos: 'ST', num: 19, age: 16, status: 'going' },
    { name: 'Finn Doyle', role: 'Player', pos: 'GK', num: 12, age: 16, status: 'going' },
    { name: 'Oscar Bennett', role: 'Player', pos: 'CB', num: 15, age: 17, status: 'pending' },
    { name: 'Aroha Ngata', role: 'Player', pos: 'CM', num: 14, age: 16, status: 'going' },
    { name: 'Theo Russell', role: 'Player', pos: 'RW', num: 17, age: 16, status: 'going' },
  ],
  juniors: [
    { name: 'Charlie Mason', role: 'Captain', pos: 'FWD', num: 9, age: 8, status: 'going', parent: 'Sarah Mason' },
    { name: 'Ollie Park', role: 'Player', pos: 'MID', num: 7, age: 7, status: 'going', parent: 'James Park' },
    { name: 'Mia Cooper', role: 'Player', pos: 'MID', num: 8, age: 8, status: 'going', parent: 'Emma Cooper' },
    { name: 'Lucas Reid', role: 'Player', pos: 'DEF', num: 4, age: 7, status: 'going', parent: 'David Reid' },
    { name: 'Ava Nguyen', role: 'Player', pos: 'DEF', num: 5, age: 8, status: 'absent', reason: 'Family holiday', parent: 'Linh Nguyen' },
    { name: 'Max Tahana', role: 'Player', pos: 'GK', num: 1, age: 8, status: 'going', parent: 'Hana Tahana' },
    { name: 'Ruby Sloan', role: 'Player', pos: 'FWD', num: 11, age: 7, status: 'pending', parent: 'Kate Sloan' },
    { name: 'Noah Patel', role: 'Player', pos: 'MID', num: 6, age: 8, status: 'going', parent: 'Raj Patel' },
  ],
};
const teamPlayers = (id) => PLAYERS[id] || PLAYERS.kingsford;

const EVENTS = [
  { id: 'e1', type: 'training', title: 'Squad Training', time: '5:30 PM', end: '7:00 PM', date: '2026-06-02', day: 'TUE', dnum: '02', location: 'Kingsford Park, Pitch 2', team: 'kingsford', rsvp: 'going' },
  { id: 'e2', type: 'game', title: 'vs Northshore Albion', time: '2:00 PM', end: '4:00 PM', date: '2026-06-06', day: 'SAT', dnum: '06', location: 'Memorial Stadium', team: 'kingsford', rsvp: null },
  { id: 'e3', type: 'meeting', title: 'Pre-Season Briefing', time: '6:30 PM', end: '7:15 PM', date: '2026-06-04', day: 'THU', dnum: '04', location: 'Clubhouse Lounge', team: 'kingsford', rsvp: 'going' },
  { id: 'e4', type: 'training', title: 'Fitness & Conditioning', time: '6:00 PM', end: '7:30 PM', date: '2026-06-09', day: 'TUE', dnum: '09', location: 'Kingsford Park, Pitch 1', team: 'harbour', rsvp: null },
  { id: 'e5', type: 'event', title: 'Club Fundraiser BBQ', time: '12:00 PM', end: '3:00 PM', date: '2026-06-13', day: 'SAT', dnum: '13', location: 'Kingsford Clubhouse', team: 'kingsford', rsvp: null },
  { id: 'e6', type: 'game', title: 'vs Westgate Wanderers', time: '11:00 AM', end: '1:00 PM', date: '2026-06-14', day: 'SUN', dnum: '14', location: 'Westgate Domain', team: 'harbour', rsvp: null },
  { id: 't1', type: 'testing', title: '2 km Erg Test', time: '5:30 PM', end: '6:30 PM', date: '2026-06-02', day: 'TUE', dnum: '02', location: 'Club Gym', team: 'kingsford', rsvp: null },
];

const ANNOUNCEMENTS = [
  { id: 'a1', teamName: 'Kingsford United', urgent: false, title: 'Kit collection this Thursday', content: 'New home kits have arrived. Please collect yours from the clubhouse before Thursday training \u2014 sizes are labelled at the front desk.', sender: 'Daniel Reeve', role: 'Coach', team: 'kingsford', date: 'Today', own: true },
  { id: 'a2', teamName: 'Kingsford United', urgent: false, title: 'Carpool for Saturday away game', content: 'We\u2019re organising carpools to Memorial Stadium. Reply in the team chat if you can offer or need a ride. Meet at the clubhouse 12:30 PM.', sender: 'Sara Lindqvist', role: 'Manager', team: 'kingsford', date: 'Today', own: false },
  { id: 'a3', teamName: 'Kingsford United', urgent: false, title: 'Subs due end of month', content: 'A friendly reminder that monthly subscriptions are due by the 30th. Tap the link in your profile to pay online.', sender: 'Kingsford United', role: 'Club', team: 'kingsford', date: 'Yesterday', own: false },
  { id: 'a4', teamName: 'Kingsford United', urgent: true, title: 'Photo day rescheduled', content: 'Team photo day has moved to the 20th due to the weather forecast. Wear your full home kit.', sender: 'Daniel Reeve', role: 'Coach', team: 'kingsford', date: '29/05/2026', own: true },
  { id: 'a5', teamName: 'Kingsford United', urgent: false, title: 'Welcome to our new keeper', content: 'Please give a warm welcome to Finn Doyle who joins us from Eastside Rovers. Great to have you, Finn!', sender: 'Daniel Reeve', role: 'Coach', team: 'kingsford', date: '28/05/2026', own: true },
];

const CHANNELS = [
  { id: 'c1', name: 'All Team', team: 'Kingsford United', type: 'all', last: 'Leo: See everyone at training \u26bd', sender: 'Leo Faata', time: '4:12 PM', unread: 3 },
  { id: 'c2', name: 'Coaches', team: 'Kingsford United', type: 'coaches', last: 'Sara: Lineup looks good for Saturday', sender: 'Sara Lindqvist', time: '2:48 PM', unread: 0 },
  { id: 'c3', name: 'Players & Captains', team: 'Kingsford United', type: 'players', last: 'Jordan: Who\u2019s bringing the bibs?', sender: 'Jordan Pierce', time: '1:30 PM', unread: 1 },
  { id: 'c4', name: 'Harbour City FC', team: 'Harbour City FC', type: 'all', last: 'You: Sounds good, thanks coach', sender: 'You', time: 'Yesterday', unread: 0 },
];

const MESSAGES = [
  { id: 'm1', sender: 'Daniel Reeve', role: 'Coach', text: 'Evening all \u2014 quick reminder that Tuesday training moves to Pitch 2 this week.', time: '3:58 PM', own: false },
  { id: 'm2', sender: 'Daniel Reeve', role: 'Coach', text: 'We\u2019ll focus on set pieces and pressing triggers. Bring boots for grass and turf.', time: '3:58 PM', own: false },
  { id: 'm3', sender: 'Jordan Pierce', role: 'Captain', text: 'Got it. I\u2019ll grab the cones from the shed beforehand.', time: '4:02 PM', own: false },
  { id: 'm4', sender: 'You', role: 'Player', text: 'Will be 5 mins late, coming straight from work \ud83d\ude4f', time: '4:05 PM', own: true },
  { id: 'm5', sender: 'Leo Faata', role: 'Vice Captain', text: 'See everyone at training \u26bd', time: '4:12 PM', own: false },
];

const GAMES = [
  { id: 'g1', when: 'TODAY', home: 'Kingsford United', away: 'Northshore Albion', hc: '#1e1b4b', ac: '#9a3412', hs: null, as: null, status: 'upcoming', time: '2:00 PM', date: 'Sat 6 Jun', location: 'Memorial Stadium' },
  { id: 'g2', when: 'UPCOMING', home: 'Harbour City FC', away: 'Westgate Wanderers', hc: '#0f766e', ac: '#7c2d12', hs: null, as: null, status: 'upcoming', time: '11:00 AM', date: 'Sun 14 Jun', location: 'Westgate Domain' },
  { id: 'g3', when: 'RESULTS', home: 'Kingsford United', away: 'Eastside Rovers', hc: '#1e1b4b', ac: '#9a3412', hs: 3, as: 1, status: 'won', time: 'FT', date: 'Sat 30 May', location: 'Kingsford Park' },
  { id: 'g4', when: 'RESULTS', home: 'Riverside FC', away: 'Kingsford United', hc: '#155e75', ac: '#1e1b4b', hs: 2, as: 2, status: 'draw', time: 'FT', date: 'Sat 23 May', location: 'Riverside Reserve' },
  { id: 'g5', when: 'RESULTS', home: 'Kingsford United', away: 'Harbour City FC', hc: '#1e1b4b', ac: '#0f766e', hs: 0, as: 2, status: 'lost', time: 'FT', date: 'Sat 16 May', location: 'Kingsford Park' },
];

const DATE_STRIP = [
  { dnum: '01', day: 'MON' }, { dnum: '02', day: 'TUE' }, { dnum: '03', day: 'WED' },
  { dnum: '04', day: 'THU' }, { dnum: '05', day: 'FRI' }, { dnum: '06', day: 'SAT' },
  { dnum: '07', day: 'SUN' }, { dnum: '08', day: 'MON' }, { dnum: '09', day: 'TUE' },
];

// Per-role profile + greeting config
const PROFILES = {
  coach: { name: 'Daniel Reeve', email: 'daniel.reeve@vaulte.app', phone: '+64 21 554 0192', role: 'Coach', team: 'Kingsford United', meta: 'Head Coach \u00b7 U17' },
  player: { name: 'Sam O\u2019Connor', email: 'sam.oconnor@vaulte.app', phone: '+64 22 887 4410', role: 'Player', team: 'Kingsford United', meta: 'Left Back \u00b7 #3' },
  club: { name: 'Kingsford United', email: 'admin@kingsfordutd.nz', phone: '+64 9 410 2200', role: 'Club', team: '3 teams', meta: 'Club Administrator' },
  supporter: { name: 'Rachel O\u2019Connor', email: 'rachel.oconnor@vaulte.app', phone: '+64 27 220 6633', role: 'Supporter', team: 'Kingsford United', meta: 'Supporting 1 player' },
};

const CHILDREN = [
  { name: 'Sam O\u2019Connor', team: 'Kingsford United', age: 17, pos: 'Left Back' },
];

// --- Shared, persisted team-logo store (keyed by team id) ---
const TEAM_LOGO_KEY = 'vaulte_team_logos';
function loadTeamLogos() { try { return JSON.parse(localStorage.getItem(TEAM_LOGO_KEY) || '{}') || {}; } catch (e) { return {}; } }
let __teamLogos = loadTeamLogos();
function getTeamLogo(id) { return id ? (__teamLogos[id] || null) : null; }
function setTeamLogo(id, dataUrl) {
  if (!id) return;
  __teamLogos = { ...__teamLogos, [id]: dataUrl };
  if (!dataUrl) delete __teamLogos[id];
  try { localStorage.setItem(TEAM_LOGO_KEY, JSON.stringify(__teamLogos)); } catch (e) {}
}

// --- Shared, persisted added-children store (set by a parent via "Add Child") ---
// A child links to a team when the parent joins one as "My Child". The team
// roster then shows the child's name with the parent's name beneath it.
const ADDED_CHILDREN_KEY = 'vaulte_added_children';
function loadAddedChildren() { try { return JSON.parse(localStorage.getItem(ADDED_CHILDREN_KEY) || '[]') || []; } catch (e) { return []; } }
let __addedChildren = loadAddedChildren();
const __childSubs = new Set();
function __saveChildren() {
  try { localStorage.setItem(ADDED_CHILDREN_KEY, JSON.stringify(__addedChildren)); } catch (e) {}
  __childSubs.forEach(fn => fn(__addedChildren));
}
function getAddedChildren() { return __addedChildren; }
function addChild(firstName, lastName, parent) {
  const f = (firstName || '').trim(), l = (lastName || '').trim();
  const child = { id: 'ch' + Date.now(), firstName: f, lastName: l, name: `${f} ${l}`.trim(), parent: parent || '', teamId: null, teamName: null };
  __addedChildren = [...__addedChildren, child];
  __saveChildren();
  return child;
}
function linkChildToTeam(id, teamId, teamName) {
  __addedChildren = __addedChildren.map(c => c.id === id ? { ...c, teamId, teamName } : c);
  __saveChildren();
}
function childrenForTeam(teamId) { return __addedChildren.filter(c => c.teamId === teamId); }
function useAddedChildren() {
  const [list, setList] = React.useState(__addedChildren);
  React.useEffect(() => {
    const fn = (l) => setList(l);
    __childSubs.add(fn); setList(__addedChildren);
    return () => __childSubs.delete(fn);
  }, []);
  return list;
}

// Announcements auto-expire after 3 days. "Today" reference is 2026-06-02.
const ANN_TODAY = new Date(2026, 5, 2);
function annAgeDays(a) {
  const d = ((a && a.date) || '').trim();
  if (!d || /just now|today/i.test(d)) return 0;
  if (/yesterday/i.test(d)) return 1;
  const m = d.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return Math.round((ANN_TODAY - new Date(+m[3], +m[2] - 1, +m[1])) / 86400000);
  return 0;
}
const annActive = (a) => annAgeDays(a) <= 3;

Object.assign(window, {
  TEAMS, PLAYERS, teamPlayers, EVENTS, ANNOUNCEMENTS, CHANNELS, MESSAGES, GAMES,
  DATE_STRIP, PROFILES, CHILDREN, avatarColor, initials, getTeamLogo, setTeamLogo,
  getAddedChildren, addChild, linkChildToTeam, childrenForTeam, useAddedChildren,
  annAgeDays, annActive,
});
