export const PROPERTY_DATA = [
  { id: 'maple', name: 'Maple Court', meta: 'Austin, TX · 12 units', monogram: 'M', health: 92, occ: '92% occupied', vac: '1 vacant', alert: false },
  { id: 'harbor', name: 'Harbor Lofts', meta: 'Portland, OR · 8 units', monogram: 'H', health: 88, occ: '100% occupied', vac: 'Fully let', alert: false },
  { id: 'cedar', name: 'Cedar Row', meta: 'Denver, CO · 24 units', monogram: 'C', health: 74, occ: '88% occupied', vac: '3 vacant', alert: true, alertText: 'Compliance overdue' },
];

export const INITIAL_TASKS = [
  { id: 't1', title: 'Fire compliance inspection', prop: 'Cedar Row · Denver', due: 'Jul 2', status: 'overdue', assignee: 'Marcus R.' },
  { id: 't2', title: 'Fix leaking faucet — Unit 4B', prop: 'Maple Court · Austin', due: 'Jul 9', status: 'in_progress', assignee: 'Dana P.' },
  { id: 't3', title: 'Quarterly HVAC service', prop: 'Harbor Lofts · Portland', due: 'Jul 14', status: 'open', assignee: 'CoolAir' },
  { id: 't4', title: 'Unit 12 turnover clean', prop: 'Cedar Row · Denver', due: 'Jul 11', status: 'open', assignee: 'Sofia L.' },
  { id: 't5', title: 'Replace lobby lighting', prop: 'Cedar Row · Denver', due: 'Jul 10', status: 'in_progress', assignee: 'BrightCo' },
  { id: 't6', title: 'Roof inspection', prop: 'Maple Court · Austin', due: 'Jun 28', status: 'done', assignee: 'Marcus R.' },
];

export const INITIAL_VENDOR_JOBS = [
  { id: 'v1', title: 'Quarterly HVAC service', prop: 'Harbor Lofts · Portland', due: 'Jul 14', status: 'open', pay: '$540' },
  { id: 'v2', title: 'Replace lobby lighting', prop: 'Cedar Row · Denver', due: 'Jul 10', status: 'in_progress', pay: '$320' },
  { id: 'v3', title: 'Unit 12 turnover clean', prop: 'Cedar Row · Denver', due: 'Jul 11', status: 'open', pay: '$180' },
  { id: 'v4', title: 'Repair gate motor', prop: 'Maple Court · Austin', due: 'Jun 30', status: 'done', pay: '$260' },
];

export const LEDGER = [
  { label: 'Rent — Maple Court 9', sub: 'Received Jul 1', amount: '+$1,900', kind: 'income', state: 'Collected' },
  { label: 'Rent — Harbor Lofts 2', sub: 'Received Jul 1', amount: '+$2,400', kind: 'income', state: 'Collected' },
  { label: 'Payout — BrightCo Lighting', sub: 'Cedar Row · lobby', amount: '−$320', kind: 'payout', state: 'Paid' },
  { label: 'Rent — Cedar Row 12', sub: '$800 of $1,600 received', amount: '+$800', kind: 'income', state: 'Partial' },
  { label: 'Rent — Cedar Row 7', sub: 'Autopay Jul 9', amount: '$1,750', kind: 'income', state: 'Scheduled' },
  { label: 'Payout — CoolAir HVAC', sub: 'Harbor Lofts · Jul 12', amount: '−$540', kind: 'payout', state: 'Scheduled' },
];

export const VEN_LEDGER = [
  { label: 'Repair gate motor', sub: 'Maple Court · Jun 30', amount: '+$260', state: 'Paid', paid: true },
  { label: 'Deep clean — Unit 9', sub: 'Maple Court · Jun 22', amount: '+$210', state: 'Paid', paid: true },
  { label: 'Replace lobby lighting', sub: 'Cedar Row · in progress', amount: '$320', state: 'Scheduled', paid: false },
  { label: 'Quarterly HVAC service', sub: 'Harbor Lofts · Jul 14', amount: '$540', state: 'Scheduled', paid: false },
];

export const COMMUNITY_FEED = [
  { author: 'Building Management', prop: 'Cedar Row', time: '2h', icon: '📢', kind: 'Notice', body: 'Elevator maintenance scheduled Thursday 9am–12pm. Please use the west stairwell during this window.', tone: 'deep' },
  { author: 'Building Management', prop: 'Cedar Row', time: '1d', icon: '🔥', kind: 'Reminder', body: 'Reminder: the annual fire-safety inspection takes place this week. Access to all units will be required.', tone: 'clay' },
  { author: 'Priya N.', prop: 'Maple Court', time: '5h', icon: 'P', kind: 'Resident', body: 'Anyone have a spare guest parking permit for this weekend? Family visiting from out of town.', tone: 'resident' },
  { author: 'Building Management', prop: 'Harbor Lofts', time: '1d', icon: '🚲', kind: 'Announcement', body: 'The new secure bike storage room on level P1 is now open. Request your fob at the front desk.', tone: 'deep' },
];

export const INITIAL_MESSAGE = {
  from: 'arii',
  text: "Good morning, Elena. One thing needs a decision today: Cedar Row's fire-safety compliance inspection is overdue, and 3 units there are behind on rent. Want to start with the compliance task?",
  widget: 'task',
  data: { title: 'Fire compliance inspection', prop: 'Cedar Row · Denver', due: 'Due Jul 2' },
  chips: ['Nudge Marcus', "How's rent collection?", 'How is Cedar Row doing?'],
};

export const TASK_FILTERS = [
  ['all', 'All'],
  ['open', 'Open'],
  ['in_progress', 'In progress'],
  ['overdue', 'Overdue'],
  ['done', 'Done'],
];

export const STATUS_ORDER = { open: 'in_progress', in_progress: 'done', overdue: 'in_progress', done: 'open' };
