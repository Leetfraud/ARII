import AriiOrb from '../../components/AriiOrb';
import { BellIcon, ChevronRightIcon, SettingsIcon } from '../../icons';

const ROLES = [
  ['owner', 'Owner'],
  ['manager', 'Manager'],
  ['vendor', 'Vendor'],
];

export default function Hero({ T, role, setRole, briefingText, onOpenArii, onOpenSettings }) {
  const roleIdx = { owner: 0, manager: 1, vendor: 2 }[role];

  return (
    <div
      style={{
        position: 'relative',
        padding: 'calc(28px + env(safe-area-inset-top)) 22px 54px',
        background: `linear-gradient(158deg,${T.heroA} 0%,${T.heroB} 58%,${T.heroC} 100%)`,
        borderRadius: '0 0 34px 34px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -60,
          right: -40,
          width: 220,
          height: 220,
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(228,197,136,0.22),rgba(228,197,136,0) 68%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -30,
          left: -50,
          width: 180,
          height: 180,
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(120,160,140,0.16),rgba(120,160,140,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.5, color: 'rgba(228,197,136,0.85)', textTransform: 'uppercase' }}>
            Wednesday, July 8
          </div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 38, lineHeight: 1.05, color: '#F7F2E6', marginTop: 8 }}>
            Good morning,
            <br />
            Elena
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={onOpenSettings}
            aria-label="Settings"
            style={{
              border: '1px solid rgba(255,255,255,0.12)',
              cursor: 'pointer',
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SettingsIcon />
          </button>
          <button
            style={{
              border: '1px solid rgba(255,255,255,0.12)',
              cursor: 'pointer',
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <BellIcon />
            <span
              style={{
                position: 'absolute',
                top: 9,
                right: 10,
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#D8735A',
                border: '1.5px solid #1a3a2e',
              }}
            />
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          marginTop: 22,
          display: 'flex',
          background: 'rgba(0,0,0,0.22)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 12,
          padding: 4,
          gap: 2,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 4,
            bottom: 4,
            left: 4,
            width: 'calc((100% - 8px)/3)',
            borderRadius: 9,
            background: 'rgba(247,242,230,0.96)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
            transition: 'transform .38s cubic-bezier(.34,1.56,.64,1)',
            transform: `translateX(${roleIdx * 100}%)`,
          }}
        />
        {ROLES.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setRole(key)}
            style={{
              position: 'relative',
              flex: 1,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              padding: '8px 0',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'inherit',
              color: role === key ? T.ink : 'rgba(247,242,230,0.7)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        onClick={onOpenArii}
        style={{
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          marginTop: 18,
          display: 'flex',
          gap: 14,
          alignItems: 'center',
          padding: 16,
          borderRadius: 18,
          background: 'linear-gradient(135deg,rgba(228,197,136,0.16),rgba(228,197,136,0.05))',
          border: '1px solid rgba(228,197,136,0.32)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <AriiOrb size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: 'rgba(228,197,136,0.95)', textTransform: 'uppercase' }}>
            ARII Briefing
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.4, color: '#EDE7D8', marginTop: 3 }}>{briefingText}</div>
        </div>
        <ChevronRightIcon />
      </button>
    </div>
  );
}
