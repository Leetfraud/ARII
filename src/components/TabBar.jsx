import { HomeIcon, PropertiesIcon, TasksIcon, PaymentsIcon, CommunityIcon } from '../icons';
import { MUTED } from '../theme';

const TABS = [
  ['home', 'Home', HomeIcon],
  ['properties', 'Properties', PropertiesIcon],
  ['tasks', 'Tasks', TasksIcon],
  ['payments', 'Payments', PaymentsIcon],
  ['community', 'Community', CommunityIcon],
];

export default function TabBar({ tab, setTab, ink }) {
  return (
    <div
      style={{
        position: 'relative',
        background: 'rgba(252,250,244,0.92)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderTop: '1px solid rgba(20,45,36,0.07)',
        display: 'flex',
        paddingTop: 10,
        paddingLeft: 8,
        paddingRight: 8,
        paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
        pointerEvents: 'auto',
      }}
    >
      {TABS.map(([key, label, Icon]) => {
        const active = tab === key;
        const color = active ? ink : MUTED;
        return (
          <button
            key={key}
            onClick={() => setTab(key)}
            style={{
              flex: 1,
              cursor: 'pointer',
              border: 'none',
              background: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              color,
            }}
          >
            <Icon color={color} />
            <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
