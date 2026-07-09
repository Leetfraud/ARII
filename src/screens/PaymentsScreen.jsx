import { LEDGER, VEN_LEDGER } from '../data';
import { ledgerStateFg } from '../derive';
import { ArrowUpIcon, ArrowDownIcon, FilterIcon, StarIcon } from '../icons';

export default function PaymentsScreen({ T, role }) {
  const stateFg = ledgerStateFg(T);

  return (
    <div className="screen-scroll" style={{ padding: '64px 20px 20px' }}>
      <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: T.ink, margin: '0 0 16px' }}>Payments</h1>

      {role !== 'vendor' ? (
        <>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 24,
              padding: 22,
              background: `linear-gradient(158deg,${T.heroA},${T.mono})`,
              boxShadow: '0 20px 44px -20px rgba(15,40,30,0.4)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -50,
                right: -40,
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: 'radial-gradient(circle,rgba(120,160,140,0.2),transparent 70%)',
              }}
            />
            <div style={{ position: 'relative', fontSize: 12.5, fontWeight: 600, color: 'rgba(228,197,136,0.85)', letterSpacing: 0.4 }}>
              Collected in July
            </div>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6 }}>
              <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 44, color: '#F7F2E6', fontVariantNumeric: 'tabular-nums' }}>
                $54,600
              </span>
              <span style={{ fontSize: 14, color: '#ADA69A' }}>of $59,900</span>
            </div>
            <div style={{ position: 'relative', marginTop: 16, height: 10, borderRadius: 999, background: 'rgba(0,0,0,0.28)', overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: '83%', background: T.pos }} />
              <div style={{ width: '8%', background: '#C29A54' }} />
            </div>
            <div style={{ position: 'relative', display: 'flex', gap: 16, marginTop: 14 }}>
              <Legend color={T.pos} label="Collected 83%" />
              <Legend color="#C29A54" label="Partial 8%" />
              <Legend color="rgba(255,255,255,0.2)" label="Due 9%" />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '22px 4px 12px' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>Recent activity</span>
            <span style={{ fontSize: 12, color: '#7C766B', display: 'flex', alignItems: 'center', gap: 5 }}>
              <FilterIcon />
              Filter
            </span>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 20, boxShadow: '0 10px 26px -18px rgba(15,40,30,0.2)', border: '1px solid rgba(20,45,36,0.05)', overflow: 'hidden' }}>
            {LEDGER.map((l, i) => (
              <div
                key={i}
                style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 16px', borderBottom: '1px solid rgba(20,45,36,0.06)' }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: l.kind === 'income' ? `rgba(${T.posRGB},0.10)` : 'rgba(20,51,42,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {l.kind === 'income' ? <ArrowUpIcon color={T.pos} /> : <ArrowDownIcon color="#524B43" />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{l.label}</div>
                  <div style={{ fontSize: 12, color: '#7C766B', marginTop: 1 }}>{l.sub}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      fontSize: 14.5,
                      fontWeight: 700,
                      color: l.state === 'Collected' ? T.pos : l.state === 'Partial' ? '#C29A54' : T.ink,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {l.amount}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: stateFg[l.state], marginTop: 2 }}>{l.state}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 24,
              padding: 22,
              background: `linear-gradient(158deg,${T.heroA},${T.mono})`,
              boxShadow: '0 20px 44px -20px rgba(15,40,30,0.4)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -50,
                right: -40,
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: 'radial-gradient(circle,rgba(228,197,136,0.18),transparent 70%)',
              }}
            />
            <div style={{ position: 'relative', fontSize: 12.5, fontWeight: 600, color: 'rgba(228,197,136,0.85)', letterSpacing: 0.4 }}>
              Earnings this month
            </div>
            <div style={{ position: 'relative', fontFamily: "'Instrument Serif',serif", fontSize: 44, color: '#F7F2E6', fontVariantNumeric: 'tabular-nums', marginTop: 6 }}>
              $4,280
            </div>
            <div style={{ position: 'relative', fontSize: 13, color: '#ADA69A', marginTop: 2 }}>Next payout Jul 12 · $860 pending</div>
            <div
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginTop: 16,
                background: 'rgba(228,197,136,0.14)',
                border: '1px solid rgba(228,197,136,0.4)',
                padding: '7px 12px',
                borderRadius: 999,
              }}
            >
              <StarIcon size={14} />
              <span style={{ fontSize: 12, fontWeight: 600, color: '#F7E4B4' }}>2 jobs to Gold tier</span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '22px 4px 12px' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>Recent payouts</span>
          </div>
          <div style={{ background: '#FFFFFF', borderRadius: 20, boxShadow: '0 10px 26px -18px rgba(15,40,30,0.2)', border: '1px solid rgba(20,45,36,0.05)', overflow: 'hidden' }}>
            {VEN_LEDGER.map((l, i) => (
              <div
                key={i}
                style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 16px', borderBottom: '1px solid rgba(20,45,36,0.06)' }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    background: l.paid ? `rgba(${T.posRGB},0.10)` : 'rgba(20,51,42,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowUpIcon color={l.paid ? T.pos : '#524B43'} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{l.label}</div>
                  <div style={{ fontSize: 12, color: '#7C766B', marginTop: 1 }}>{l.sub}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: l.paid ? T.pos : T.ink, fontVariantNumeric: 'tabular-nums' }}>{l.amount}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: l.paid ? T.pos : '#7C766B', marginTop: 2 }}>{l.state}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#DBD4C7' }}>
      <span style={{ width: 9, height: 9, borderRadius: 3, background: color }} />
      {label}
    </span>
  );
}
