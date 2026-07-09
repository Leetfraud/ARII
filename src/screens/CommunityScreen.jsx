import { COMMUNITY_FEED } from '../data';

function tagColors(tone, T) {
  if (tone === 'clay') return { bg: 'rgba(180,71,47,0.1)', fg: '#B4472F' };
  if (tone === 'resident') return { bg: T.deep, fg: '#F7F2E6' };
  return { bg: `rgba(${T.deepRGB},0.1)`, fg: T.deep };
}

export default function CommunityScreen({ T }) {
  return (
    <div className="screen-scroll" style={{ padding: '64px 20px 20px' }}>
      <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: T.ink, margin: '0 0 16px' }}>Community</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {COMMUNITY_FEED.map((c, i) => {
          const tag = tagColors(c.tone, T);
          const kind = c.tone === 'resident' ? { bg: 'rgba(20,51,42,0.06)', fg: '#524B43' } : tag;
          return (
            <div
              key={i}
              style={{
                background: '#FFFFFF',
                borderRadius: 20,
                padding: 17,
                boxShadow: '0 10px 26px -18px rgba(15,40,30,0.2)',
                border: '1px solid rgba(20,45,36,0.05)',
                animation: 'riseIn .45s ease both',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 11,
                    background: tag.bg,
                    color: tag.fg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                  }}
                >
                  {c.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.ink }}>{c.author}</div>
                  <div style={{ fontSize: 11.5, color: '#7C766B' }}>
                    {c.prop} · {c.time}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: 0.4,
                    textTransform: 'uppercase',
                    color: kind.fg,
                    background: kind.bg,
                    padding: '4px 9px',
                    borderRadius: 999,
                  }}
                >
                  {c.kind}
                </span>
              </div>
              <div style={{ fontSize: 14, color: '#322E28', lineHeight: 1.5, marginTop: 12 }}>{c.body}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
