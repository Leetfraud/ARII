import { CloseIcon } from '../icons';

const STEPS = ['Details', 'Units', 'Team'];

export default function PropertyWizard({ open, step, onNext, onBack, onClose, T }) {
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 26, color: T.ink, margin: 0 }}>New property</h2>
            <button
              onClick={onClose}
              aria-label="Close new property wizard"
              style={{ cursor: 'pointer', width: 32, height: 32, borderRadius: '50%', background: 'rgba(20,45,36,0.06)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <CloseIcon size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 22 }}>
            {STEPS.map((label, idx) => (
              <div key={label} style={{ flex: 1 }}>
                <div style={{ height: 4, borderRadius: 999, background: idx <= step ? '#B58A4A' : 'rgba(20,45,36,0.12)' }} />
                <div style={{ fontSize: 11.5, fontWeight: 600, color: idx <= step ? '#8A6A34' : '#A49B8F', marginTop: 7 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ minHeight: 150 }}>
            {step === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Field label="Property name" value="e.g. Willow Terrace" T={T} />
                <Field label="City" value="Seattle, WA" T={T} />
              </div>
            )}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Field label="Number of units" value="16" T={T} />
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <Field label="Unit type" value="Apartments" T={T} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Field label="Avg rent" value="$1,900" T={T} />
                  </div>
                </div>
              </div>
            )}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontSize: 13, color: '#7C766B' }}>Invite your team to manage this property.</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#FFF', borderRadius: 14, padding: '13px 15px', border: '1px solid rgba(20,45,36,0.1)' }}>
                  <span style={{ width: 36, height: 36, borderRadius: '50%', background: T.deep, color: '#F7F2E6', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    MR
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: T.ink }}>Marcus Reyes</div>
                    <div style={{ fontSize: 12, color: '#7C766B' }}>Property Manager</div>
                  </div>
                  <span style={{ fontSize: 12, color: T.pos, fontWeight: 600 }}>Added</span>
                </div>
                <button
                  style={{ cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, color: '#8A6A34', background: 'none', border: '1px dashed rgba(197,154,91,0.6)', padding: 12, borderRadius: 12 }}
                >
                  + Invite vendor or owner
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
            {step > 0 && (
              <button
                onClick={onBack}
                style={{ cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: T.ink, background: 'rgba(20,45,36,0.06)', border: 'none', padding: '14px 22px', borderRadius: 14 }}
              >
                Back
              </button>
            )}
            <button
              onClick={onNext}
              style={{
                flex: 1,
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 14,
                fontWeight: 600,
                color: '#F7F2E6',
                background: T.ink,
                border: 'none',
                padding: 14,
                borderRadius: 14,
                boxShadow: '0 10px 22px -10px rgba(20,51,42,0.5)',
              }}
            >
              {step >= 2 ? 'Create property' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({ label, value, T }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: '#524B43', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 14, color: T.ink, padding: '13px 15px', borderRadius: 12, background: '#FFF', border: '1px solid rgba(20,45,36,0.14)' }}>{value}</div>
    </div>
  );
}
