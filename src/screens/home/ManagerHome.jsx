import { AlertTriangleIcon, ChevronRightIcon } from '../../icons';

export default function ManagerHome({ T, onAskOverdue }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 14px 30px -18px rgba(15,40,30,0.2)',
            border: '1px solid rgba(20,45,36,0.05)',
            animation: 'riseIn .5s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>Open tasks</div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 40, color: T.ink, marginTop: 4 }}>4</div>
          <div style={{ fontSize: 11.5, color: '#7C766B' }}>across 3 properties</div>
        </div>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 14px 30px -18px rgba(15,40,30,0.2)',
            border: '1px solid rgba(180,71,47,0.2)',
            animation: 'riseIn .5s .06s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#B4472F' }}>Overdue</div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 40, color: '#B4472F', marginTop: 4 }}>1</div>
          <div style={{ fontSize: 11.5, color: '#7C766B' }}>needs action today</div>
        </div>
      </div>

      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 20,
          padding: 18,
          boxShadow: '0 10px 26px -16px rgba(15,40,30,0.18)',
          border: '1px solid rgba(20,45,36,0.05)',
          animation: 'riseIn .5s .12s ease both',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#7C766B' }}>Upcoming inspections</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: T.ink }}>2 this week</span>
        </div>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: T.ink, fontWeight: 500 }}>HVAC service · Harbor Lofts</span>
            <span style={{ color: '#7C766B' }}>Jul 14</span>
          </div>
          <div style={{ height: 1, background: 'rgba(20,45,36,0.07)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: T.ink, fontWeight: 500 }}>Roof follow-up · Maple Court</span>
            <span style={{ color: '#7C766B' }}>Jul 16</span>
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: T.ink, padding: '0 4px 10px' }}>Needs attention</div>
        <button
          onClick={onAskOverdue}
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            background: '#FFFFFF',
            borderRadius: 18,
            padding: 15,
            display: 'flex',
            gap: 13,
            alignItems: 'center',
            boxShadow: '0 8px 22px -16px rgba(15,40,30,0.18)',
            border: '1px solid rgba(180,71,47,0.18)',
          }}
        >
          <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: 12, background: 'rgba(180,71,47,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangleIcon />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>Fire compliance overdue</div>
            <div style={{ fontSize: 12, color: '#7C766B' }}>Cedar Row · assigned to Marcus R.</div>
          </div>
          <ChevronRightIcon size={17} color="#B4A99A" />
        </button>
      </div>
    </div>
  );
}
