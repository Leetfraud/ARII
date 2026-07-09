import { CLAY } from './theme';
import { PROPERTY_DATA } from './data';

export function deriveProperties(T, role, tasks, vendorJobs) {
  const openCountFor = (name) => tasks.filter((t) => t.prop.indexOf(name) === 0 && t.status !== 'done').length;
  const venCountFor = (name) => vendorJobs.filter((t) => t.prop.indexOf(name) === 0 && t.status !== 'done').length;

  return PROPERTY_DATA.map((p) => {
    const good = p.health >= 85;
    const oc = openCountFor(p.name);
    const vc = venCountFor(p.name);
    return {
      ...p,
      healthColor: good ? T.deep : CLAY,
      borderColor: p.alert ? 'rgba(180,71,47,0.22)' : 'rgba(20,45,36,0.05)',
      vacFg: p.vac === 'Fully let' ? T.pos : p.alert ? '#B4472F' : '#524B43',
      vacBg: p.vac === 'Fully let' ? `rgba(${T.posRGB},0.10)` : p.alert ? 'rgba(180,71,47,0.10)' : 'rgba(20,51,42,0.06)',
      mgrChip: oc + (oc === 1 ? ' open task' : ' open tasks'),
      venChip: vc ? vc + (vc === 1 ? ' active job' : ' active jobs') : 'No active jobs',
    };
  });
}

export function taskStatusMeta(T) {
  return {
    open: { label: 'Open', chipBg: 'rgba(20,51,42,0.06)', fg: '#524B43', dot: '#918A7F' },
    in_progress: { label: 'In progress', chipBg: `rgba(${T.deepRGB},0.12)`, fg: T.deep, dot: T.deep },
    overdue: { label: 'Overdue', chipBg: 'rgba(180,71,47,0.12)', fg: '#B4472F', dot: '#B4472F' },
    done: { label: 'Done', chipBg: `rgba(${T.posRGB},0.10)`, fg: T.doneCol, dot: T.doneCol },
  };
}

export function initials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function ledgerStateFg(T) {
  return { Collected: T.pos, Paid: '#7C766B', Partial: '#C29A54', Scheduled: '#7C766B' };
}
