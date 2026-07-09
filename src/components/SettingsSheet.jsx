import { CloseIcon } from '../icons';
import { COLOR_SCHEMES } from '../theme';

const ROLE_OPTIONS = [
  ['owner', 'Owner'],
  ['manager', 'Manager'],
  ['vendor', 'Vendor'],
];

function SegmentRow({ options, value, onChange, T }) {
  return (
    <div style={{ display: 'flex', background: 'rgba(20,45,36,0.05)', border: '1px solid rgba(20,45,36,0.08)', borderRadius: 12, padding: 4, gap: 2 }}>
      {options.map(([key, label]) => {
        const active = value === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            style={{
              flex: 1,
              cursor: 'pointer',
              border: 'none',
              borderRadius: 9,
              padding: '9px 4px',
              fontFamily: 'inherit',
              fontSize: 12.5,
              fontWeight: 600,
              background: active ? T.ink : 'transparent',
              color: active ? '#F7F2E6' : '#524B43',
              transition: 'background .25s ease, color .25s ease',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ checked, onChange, T }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      style={{
        cursor: 'pointer',
        border: 'none',
        width: 46,
        height: 27,
        borderRadius: 999,
        background: checked ? T.pos : 'rgba(20,45,36,0.15)',
        position: 'relative',
        transition: 'background .25s ease',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: checked ? 22 : 3,
          width: 21,
          height: 21,
          borderRadius: '50%',
          background: '#FFFFFF',
          boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
          transition: 'left .25s cubic-bezier(.34,1.56,.64,1)',
        }}
      />
    </button>
  );
}

export default function SettingsSheet({
  open,
  onClose,
  T,
  colorScheme,
  setColorScheme,
  keepGreenForMoney,
  setKeepGreenForMoney,
  startRole,
  setStartRole,
}) {
  return (
    <>
      <div
        onClick={onClose}
        className="sheet-overlay"
        style={{
          zIndex: 60,
          background: 'rgba(10,20,15,0.5)',
          transition: 'opacity .35s ease',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      />
      <div className="sheet-overlay" style={{ zIndex: 61, alignItems: 'flex-end', pointerEvents: 'none' }}>
        <div
          className="sheet-overlay-inner"
          aria-hidden={!open}
          inert={!open}
          style={{
            background: '#F4EEE2',
            borderRadius: '28px 28px 0 0',
            boxShadow: '0 -20px 50px -20px rgba(0,0,0,0.4)',
            transition: 'transform .46s cubic-bezier(.32,1.28,.5,1)',
            transform: `translateY(${open ? '0%' : '101%'})`,
            padding: '14px 22px calc(30px + env(safe-area-inset-bottom))',
            pointerEvents: open ? 'auto' : 'none',
          }}
        >
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(20,45,36,0.15)', margin: '0 auto 16px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <h2 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 26, color: T.ink, margin: 0 }}>Settings</h2>
            <button
              onClick={onClose}
              aria-label="Close settings"
              style={{ cursor: 'pointer', width: 32, height: 32, borderRadius: '50%', background: 'rgba(20,45,36,0.06)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <CloseIcon size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: T.ink, marginBottom: 4 }}>Color scheme</div>
              <div style={{ fontSize: 12, color: '#7C766B', marginBottom: 10 }}>Brass stays reserved for ARII and gamification, whichever scheme you pick.</div>
              <SegmentRow options={COLOR_SCHEMES.map((s) => [s, s])} value={colorScheme} onChange={setColorScheme} T={T} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: T.ink }}>Keep green for money</div>
                <div style={{ fontSize: 12, color: '#7C766B', marginTop: 2 }}>Restores a refined emerald just for positive amounts.</div>
              </div>
              <Toggle checked={keepGreenForMoney} onChange={setKeepGreenForMoney} T={T} />
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: T.ink, marginBottom: 4 }}>Default role on load</div>
              <div style={{ fontSize: 12, color: '#7C766B', marginBottom: 10 }}>Which view ARII opens to next time — not a permissions change, just this demo's starting seat.</div>
              <SegmentRow options={ROLE_OPTIONS} value={startRole} onChange={setStartRole} T={T} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
