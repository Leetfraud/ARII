import Ring from '../components/Ring';
import { PlusIcon } from '../icons';
import { deriveProperties } from '../derive';

export default function PropertiesScreen({ T, role, tasks, vendorJobs, onOpenWizard, onAskAbout }) {
  const properties = deriveProperties(T, role, tasks, vendorJobs);
  const propsSub =
    role === 'owner'
      ? '3 properties · 44 units · 91% occupied'
      : role === 'manager'
      ? '3 properties · 4 open tasks · 1 overdue'
      : '3 properties · 3 active jobs';

  return (
    <div className="screen-scroll" style={{ padding: '64px 20px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: T.ink, margin: 0 }}>Properties</h1>
        <button
          onClick={onOpenWizard}
          aria-label="Add property"
          style={{
            cursor: 'pointer',
            width: 40,
            height: 40,
            borderRadius: 14,
            background: T.ink,
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 18px -8px rgba(20,51,42,0.5)',
          }}
        >
          <PlusIcon />
        </button>
      </div>
      <div style={{ fontSize: 13, color: '#7C766B', marginBottom: 18 }}>{propsSub}</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {properties.map((p) => (
          <button
            key={p.id}
            onClick={() => onAskAbout(`How is ${p.name} doing?`)}
            style={{
              width: '100%',
              textAlign: 'left',
              cursor: 'pointer',
              background: '#FFFFFF',
              borderRadius: 22,
              padding: 18,
              boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 14px 32px -20px rgba(15,40,30,0.22)',
              border: `1px solid ${p.borderColor}`,
              animation: 'riseIn .45s ease both',
            }}
          >
            <div style={{ display: 'flex', gap: 15, alignItems: 'center' }}>
              <div
                style={{
                  flexShrink: 0,
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `linear-gradient(145deg,${T.heroA},${T.mono})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Instrument Serif',serif",
                  fontSize: 24,
                  color: '#E4C588',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
                }}
              >
                {p.monogram}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 21, color: T.ink, lineHeight: 1.1 }}>{p.name}</div>
                <div style={{ fontSize: 12.5, color: '#7C766B', marginTop: 3 }}>{p.meta}</div>
              </div>
              <Ring size={52} strokeWidth={6} radius={21} value={p.health} color={p.healthColor}>
                <span style={{ fontSize: 15, fontWeight: 700, color: p.healthColor, lineHeight: 1 }}>{p.health}</span>
              </Ring>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 15, flexWrap: 'wrap' }}>
              {role === 'owner' && (
                <>
                  <span style={{ whiteSpace: 'nowrap', fontSize: 11.5, fontWeight: 600, color: '#524B43', background: 'rgba(20,51,42,0.06)', padding: '5px 11px', borderRadius: 999 }}>
                    {p.occ}
                  </span>
                  <span style={{ whiteSpace: 'nowrap', fontSize: 11.5, fontWeight: 600, color: p.vacFg, background: p.vacBg, padding: '5px 11px', borderRadius: 999 }}>
                    {p.vac}
                  </span>
                </>
              )}
              {role === 'manager' && (
                <span style={{ whiteSpace: 'nowrap', fontSize: 11.5, fontWeight: 600, color: '#524B43', background: 'rgba(20,51,42,0.06)', padding: '5px 11px', borderRadius: 999 }}>
                  {p.mgrChip}
                </span>
              )}
              {role === 'vendor' && (
                <span style={{ whiteSpace: 'nowrap', fontSize: 11.5, fontWeight: 600, color: '#524B43', background: 'rgba(20,51,42,0.06)', padding: '5px 11px', borderRadius: 999 }}>
                  {p.venChip}
                </span>
              )}
              {p.alert && (
                <span style={{ whiteSpace: 'nowrap', fontSize: 11.5, fontWeight: 600, color: '#B4472F', background: 'rgba(180,71,47,0.10)', padding: '5px 11px', borderRadius: 999 }}>
                  ⚠ {p.alertText}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
