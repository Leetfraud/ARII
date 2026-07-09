import Ring from '../../components/Ring';
import { AlertTriangleIcon, ChevronRightIcon } from '../../icons';

export default function OwnerHome({ T, onAskRent, onAskOverdue }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 22,
          padding: 20,
          boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 18px 40px -18px rgba(15,40,30,0.22)',
          border: '1px solid rgba(20,45,36,0.05)',
          animation: 'riseIn .5s ease both',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#7C766B', letterSpacing: 0.2 }}>Portfolio value</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: T.pos, background: `rgba(${T.posRGB},0.10)`, padding: '3px 9px', borderRadius: 999 }}>
            ▲ 2.3% MoM
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 6 }}>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 46, lineHeight: 1, color: T.ink, fontVariantNumeric: 'tabular-nums' }}>
            $8.4M
          </div>
          <svg width="96" height="42" viewBox="0 0 96 42" fill="none" style={{ marginBottom: 4 }}>
            <path
              d="M2 34 L16 30 L28 33 L42 22 L56 25 L70 14 L84 12 L94 4"
              stroke={T.pos}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 34 L16 30 L28 33 L42 22 L56 25 L70 14 L84 12 L94 4 L94 42 L2 42 Z"
              fill="url(#spg)"
              opacity="0.14"
            />
            <defs>
              <linearGradient id="spg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={T.pos} />
                <stop offset="1" stopColor={T.pos} stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div style={{ fontSize: 12.5, color: '#7C766B', marginTop: 2 }}>Across 3 properties · 44 units</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 10px 26px -16px rgba(15,40,30,0.18)',
            border: '1px solid rgba(20,45,36,0.05)',
            animation: 'riseIn .5s .06s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>Net income</div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 30, color: T.ink, marginTop: 8, fontVariantNumeric: 'tabular-nums' }}>
            $41.2k
          </div>
          <div style={{ fontSize: 11.5, color: '#7C766B', marginTop: 2 }}>per month</div>
        </div>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 10px 26px -16px rgba(15,40,30,0.18)',
            border: '1px solid rgba(20,45,36,0.05)',
            animation: 'riseIn .5s .12s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>Occupancy</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
            <Ring size={58} strokeWidth={7} radius={24} value={91} color={T.deep}>
              <span style={{ fontSize: 14, fontWeight: 700, color: T.ink }}>91%</span>
            </Ring>
            <div style={{ fontSize: 12.5, color: '#7C766B', lineHeight: 1.4 }}>
              40 of 44
              <br />
              units let
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onAskRent}
        style={{
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          background: '#FFFFFF',
          borderRadius: 20,
          padding: 18,
          boxShadow: '0 1px 2px rgba(20,45,36,0.04),0 10px 26px -16px rgba(15,40,30,0.18)',
          border: '1px solid rgba(20,45,36,0.05)',
          animation: 'riseIn .5s .18s ease both',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: '#7C766B' }}>July rent collection</span>
          <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, color: T.ink }}>91%</span>
        </div>
        <div style={{ marginTop: 10, height: 9, borderRadius: 999, background: 'rgba(20,51,42,0.08)', overflow: 'hidden', display: 'flex' }}>
          <div
            style={{
              width: '91%',
              background: `linear-gradient(90deg,${T.deep},${T.pos})`,
              borderRadius: 999,
              transformOrigin: 'left',
              animation: 'barGrow .7s .2s cubic-bezier(.4,0,.2,1) both',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 11 }}>
          <span style={{ fontSize: 12.5, color: '#7C766B', fontVariantNumeric: 'tabular-nums' }}>$54,600 of $59,900</span>
          <span style={{ fontSize: 11.5, fontWeight: 600, color: '#B4472F', background: 'rgba(180,71,47,0.10)', padding: '4px 10px', borderRadius: 999 }}>
            3 units outstanding
          </span>
        </div>
      </button>

      <div style={{ marginTop: 6 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: T.ink, padding: '0 4px 10px', letterSpacing: 0.2 }}>Needs your attention</div>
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
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>Fire compliance overdue</div>
            <div style={{ fontSize: 12, color: '#7C766B', marginTop: 1 }}>Cedar Row · 6 days past due</div>
          </div>
          <ChevronRightIcon size={17} color="#B4A99A" />
        </button>
      </div>
    </div>
  );
}
