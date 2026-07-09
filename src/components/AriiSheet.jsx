import AriiOrb from './AriiOrb';
import Ring from './Ring';
import { CloseIcon, SendIcon } from '../icons';
import { CLAY } from '../theme';

function TaskWidget({ data }) {
  return (
    <div style={{ marginTop: 12, borderRadius: 14, background: 'rgba(180,71,47,0.06)', border: '1px solid rgba(180,71,47,0.2)', padding: 13 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', color: '#B4472F', background: 'rgba(180,71,47,0.12)', padding: '3px 8px', borderRadius: 999 }}>
          Overdue
        </span>
        <span style={{ fontSize: 11.5, color: '#B4472F', fontWeight: 600 }}>{data.due}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 9 }}>{data.title}</div>
      <div style={{ fontSize: 12, color: '#7C766B', marginTop: 2 }}>{data.prop}</div>
    </div>
  );
}

function RentWidget({ T, data }) {
  return (
    <div style={{ marginTop: 12, borderRadius: 14, background: `rgba(${T.deepRGB},0.05)`, border: `1px solid rgba(${T.deepRGB},0.14)`, padding: 13 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#7C766B' }}>Collection</span>
        <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 20 }}>{data.pct}%</span>
      </div>
      <div style={{ marginTop: 9, height: 8, borderRadius: 999, background: 'rgba(20,51,42,0.08)', overflow: 'hidden' }}>
        <div style={{ width: data.width, height: '100%', borderRadius: 999, background: `linear-gradient(90deg,${T.deep},${T.pos})` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9, fontSize: 11.5 }}>
        <span style={{ color: '#7C766B', fontVariantNumeric: 'tabular-nums' }}>{data.amt}</span>
        <span style={{ color: '#B4472F', fontWeight: 600 }}>{data.out}</span>
      </div>
    </div>
  );
}

function HealthWidget({ T, data }) {
  const good = data.score >= 85;
  const color = good ? T.deep : CLAY;
  return (
    <div style={{ marginTop: 12, borderRadius: 14, background: `rgba(${T.deepRGB},0.04)`, border: `1px solid rgba(${T.deepRGB},0.12)`, padding: 13, display: 'flex', alignItems: 'center', gap: 14 }}>
      <Ring size={56} strokeWidth={6} radius={23} value={data.score} color={color}>
        <span style={{ fontSize: 17, fontWeight: 700, color }}>{data.score}</span>
      </Ring>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{data.name}</div>
        <div style={{ fontSize: 12, color: '#7C766B', marginTop: 2 }}>{data.city}</div>
        <div style={{ fontSize: 11.5, color: '#7C766B', marginTop: 5 }}>Health score</div>
      </div>
    </div>
  );
}

export default function AriiSheet({ open, onClose, T, messages, input, setInput, onSubmit, onChip, msgRef }) {
  return (
    <>
      <div
        onClick={onClose}
        className="sheet-overlay"
        style={{
          zIndex: 50,
          background: 'rgba(10,20,15,0.5)',
          backdropFilter: 'blur(2px)',
          transition: 'opacity .35s ease',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      />
      <div className="sheet-overlay" style={{ zIndex: 51, alignItems: 'flex-end', pointerEvents: 'none' }}>
        <div
          className="sheet-overlay-inner"
          aria-hidden={!open}
          inert={!open}
          style={{
            height: '90dvh',
            background: '#F4EEE2',
            borderRadius: '28px 28px 0 0',
            boxShadow: '0 -20px 50px -20px rgba(0,0,0,0.4)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform .46s cubic-bezier(.32,1.28,.5,1)',
            transform: `translateY(${open ? '0%' : '101%'})`,
            pointerEvents: open ? 'auto' : 'none',
            color: T.ink,
          }}
        >
          <div style={{ padding: '12px 20px 14px', borderBottom: '1px solid rgba(20,45,36,0.07)' }}>
            <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(20,45,36,0.15)', margin: '0 auto 14px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AriiOrb size={44} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, color: T.ink, lineHeight: 1 }}>ARII</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: T.pos, animation: 'dotPulse 1.8s ease-in-out infinite' }} />
                  <span style={{ fontSize: 12, color: '#7C766B' }}>Your portfolio concierge</span>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close ARII"
                style={{ cursor: 'pointer', width: 34, height: 34, borderRadius: '50%', background: 'rgba(20,45,36,0.06)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div ref={msgRef} className="arii-scroll" style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {messages.map((m, i) =>
              m.from === 'user' ? (
                <div
                  key={i}
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '82%',
                    background: T.ink,
                    color: '#F7F2E6',
                    fontSize: 14,
                    lineHeight: 1.45,
                    padding: '11px 15px',
                    borderRadius: '18px 18px 4px 18px',
                    boxShadow: '0 6px 16px -10px rgba(20,51,42,0.5)',
                  }}
                >
                  {m.text}
                </div>
              ) : (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', maxWidth: '92%' }}>
                  <div style={{ marginTop: 2 }}>
                    <AriiOrb size={28} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        background: '#FFFFFF',
                        fontSize: 14,
                        lineHeight: 1.5,
                        color: '#322E28',
                        padding: '13px 15px',
                        borderRadius: '4px 18px 18px 18px',
                        boxShadow: '0 8px 20px -14px rgba(15,40,30,0.3)',
                        border: '1px solid rgba(228,197,136,0.22)',
                      }}
                    >
                      <div>{m.text}</div>
                      {m.widget === 'task' && <TaskWidget data={m.data} />}
                      {m.widget === 'rent' && <RentWidget T={T} data={m.data} />}
                      {m.widget === 'health' && <HealthWidget T={T} data={m.data} />}
                    </div>
                    {(m.chips || []).length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                        {m.chips.map((label) => (
                          <button
                            key={label}
                            onClick={() => onChip(label)}
                            style={{
                              cursor: 'pointer',
                              fontFamily: 'inherit',
                              fontSize: 12.5,
                              fontWeight: 600,
                              color: '#8A6A34',
                              background: 'rgba(228,197,136,0.14)',
                              border: '1px solid rgba(228,197,136,0.5)',
                              padding: '7px 13px',
                              borderRadius: 999,
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          <form
            onSubmit={onSubmit}
            style={{ padding: '14px 18px calc(26px + env(safe-area-inset-bottom))', borderTop: '1px solid rgba(20,45,36,0.07)', display: 'flex', gap: 10, alignItems: 'center' }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask ARII anything…"
              style={{
                flex: 1,
                fontFamily: 'inherit',
                fontSize: 14,
                color: T.ink,
                padding: '13px 16px',
                borderRadius: 999,
                border: '1px solid rgba(20,45,36,0.14)',
                background: '#FFFFFF',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                cursor: 'pointer',
                width: 46,
                height: 46,
                flexShrink: 0,
                borderRadius: '50%',
                border: 'none',
                background: 'linear-gradient(145deg,#C29A54,#9A7333)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 18px -8px rgba(120,88,36,0.6)',
              }}
            >
              <SendIcon />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
