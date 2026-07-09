import { TASK_FILTERS } from '../data';
import { taskStatusMeta, initials } from '../derive';

export default function TasksScreen({ T, role, tasks, vendorJobs, taskFilter, setTaskFilter, onAdvanceTask, onAdvanceVendorJob }) {
  const meta = taskStatusMeta(T);

  const rows =
    role === 'vendor'
      ? vendorJobs.map((t) => ({
          ...t,
          ...meta[t.status],
          statusLabel: meta[t.status].label,
          due: (t.status === 'overdue' ? 'Was due ' : 'Due ') + t.due,
          hasPay: true,
          showAssignee: false,
          onAdvance: () => onAdvanceVendorJob(t.id),
        }))
      : tasks.map((t) => ({
          ...t,
          ...meta[t.status],
          statusLabel: meta[t.status].label,
          initials: initials(t.assignee),
          avBg: t.status === 'overdue' ? 'rgba(180,71,47,0.14)' : T.deep,
          avFg: t.status === 'overdue' ? '#B4472F' : '#F7F2E6',
          due: (t.status === 'overdue' ? 'Was due ' : 'Due ') + t.due,
          hasPay: false,
          showAssignee: true,
          onAdvance: () => onAdvanceTask(t.id),
        }));

  const visible = taskFilter === 'all' ? rows : rows.filter((t) => t.status === taskFilter);

  const tasksTitle = role === 'vendor' ? 'My jobs' : 'Tasks';
  const tasksSub =
    role === 'vendor' ? 'Your assigned work — tap to update' : role === 'manager' ? 'Tap a task to advance its status' : 'Portfolio-wide overview';

  return (
    <div className="screen-scroll" style={{ padding: '64px 20px 20px' }}>
      <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: T.ink, margin: '0 0 4px' }}>{tasksTitle}</h1>
      <div style={{ fontSize: 13, color: '#7C766B', marginBottom: 16 }}>{tasksSub}</div>

      <div className="arii-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 16, paddingBottom: 2 }}>
        {TASK_FILTERS.map(([key, label]) => {
          const active = taskFilter === key;
          return (
            <button
              key={key}
              onClick={() => setTaskFilter(key)}
              style={{
                flexShrink: 0,
                cursor: 'pointer',
                border: `1px solid ${active ? T.ink : 'rgba(20,45,36,0.12)'}`,
                background: active ? T.ink : '#FFFFFF',
                color: active ? '#F7F2E6' : '#524B43',
                fontFamily: 'inherit',
                fontSize: 12.5,
                fontWeight: 600,
                padding: '7px 14px',
                borderRadius: 999,
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.map((t) => (
          <button
            key={t.id}
            onClick={t.onAdvance}
            style={{
              width: '100%',
              textAlign: 'left',
              cursor: 'pointer',
              background: '#FFFFFF',
              borderRadius: 18,
              padding: 16,
              boxShadow: '0 10px 26px -18px rgba(15,40,30,0.2)',
              border: '1px solid rgba(20,45,36,0.05)',
              animation: 'riseIn .4s ease both',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  whiteSpace: 'nowrap',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: t.fg,
                  background: t.chipBg,
                  padding: '4px 10px',
                  borderRadius: 999,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.dot }} />
                {t.statusLabel}
              </span>
              <span style={{ fontSize: 12, color: '#7C766B', fontWeight: 500 }}>{t.due}</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginTop: 11 }}>{t.title}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <span style={{ fontSize: 12.5, color: '#7C766B' }}>{t.prop}</span>
              {t.showAssignee && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: t.avBg,
                      color: t.avFg,
                      fontSize: 10,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {t.initials}
                  </span>
                  <span style={{ fontSize: 12.5, color: '#524B43', fontWeight: 500 }}>{t.assignee}</span>
                </span>
              )}
              {t.hasPay && (
                <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontSize: 11, color: '#7C766B', fontWeight: 600 }}>Payout</span>
                  <span style={{ fontSize: 14, color: T.ink, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{t.pay}</span>
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
