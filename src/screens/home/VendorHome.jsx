import AriiOrb from '../../components/AriiOrb';
import { StarIcon } from '../../icons';

export default function VendorHome({ T }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 14px 30px -18px rgba(15,40,30,0.2)',
            border: '1px solid rgba(20,45,36,0.05)',
            animation: 'riseIn .5s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>Jobs this week</div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 40, color: T.ink, marginTop: 4 }}>3</div>
          <div style={{ fontSize: 11.5, color: '#7C766B' }}>2 done · 1 open</div>
        </div>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            boxShadow: '0 14px 30px -18px rgba(15,40,30,0.2)',
            border: '1px solid rgba(20,45,36,0.05)',
            animation: 'riseIn .5s .06s ease both',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>This month</div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: T.ink, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
            $4,280
          </div>
          <div style={{ fontSize: 11.5, color: '#7C766B' }}>payout Jul 12</div>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 22,
          padding: 20,
          background: 'linear-gradient(150deg,#3a2c14 0%,#241a0c 100%)',
          boxShadow: '0 18px 40px -18px rgba(120,88,36,0.5)',
          border: '1px solid rgba(228,197,136,0.3)',
          animation: 'riseIn .5s .12s ease both',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -30,
            width: 150,
            height: 150,
            borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(228,197,136,0.3),rgba(228,197,136,0) 70%)',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.8, color: '#E4C588', textTransform: 'uppercase' }}>
              On-time streak
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 42, color: '#F7E4B4' }}>6</span>
              <span style={{ fontSize: 14, color: '#D8B579' }}>weeks</span>
            </div>
          </div>
          <AriiOrb size={52} />
        </div>
        <div style={{ position: 'relative', marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#D8B579', marginBottom: 7 }}>
            <span>Silver</span>
            <span style={{ color: '#F7E4B4', fontWeight: 600 }}>2 jobs to Gold ★</span>
          </div>
          <div style={{ height: 8, borderRadius: 999, background: 'rgba(0,0,0,0.35)', overflow: 'hidden' }}>
            <div
              style={{
                width: '76%',
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg,#C29A54,#F7E4B4)',
                transformOrigin: 'left',
                animation: 'barGrow .8s .3s cubic-bezier(.4,0,.2,1) both',
              }}
            />
          </div>
        </div>
        <div style={{ position: 'relative', marginTop: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
          <StarIcon />
          <span style={{ fontSize: 13, color: '#F7E4B4', fontWeight: 600 }}>4.9</span>
          <span style={{ fontSize: 12, color: '#D8B579' }}>· 47 reviews · top 5% in Denver</span>
        </div>
      </div>
    </div>
  );
}
