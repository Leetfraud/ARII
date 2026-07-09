export default function AriiOrb({ size = 44, style }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: '50%', flexShrink: 0, ...style }}>
      <div
        style={{
          position: 'absolute',
          inset: '-34%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 50%, rgba(228,197,136,0.6) 0%, rgba(197,154,91,0.28) 42%, rgba(197,154,91,0) 72%)',
          filter: 'blur(4px)',
          animation: 'ariiGlow 4.2s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          animation: 'ariiBreathe 5.4s ease-in-out infinite',
          willChange: 'transform',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 34% 26%, #F7E4B4 0%, #E4C588 22%, #C29A54 52%, #9A7333 78%, #6E4F22 100%)',
            boxShadow:
              'inset 0 -7px 16px rgba(64,42,14,0.7), inset 0 5px 12px rgba(255,244,214,0.65), 0 6px 18px rgba(120,88,36,0.35)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '6%',
            borderRadius: '50%',
            background:
              'conic-gradient(from 0deg, rgba(255,248,226,0) 0%, rgba(255,248,226,0.85) 18%, rgba(255,248,226,0) 42%, rgba(255,248,226,0) 100%)',
            mixBlendMode: 'screen',
            animation: 'ariiSpin 6.5s linear infinite',
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '16%',
            borderRadius: '50%',
            background:
              'conic-gradient(from 180deg, rgba(120,88,36,0) 0%, rgba(120,88,36,0.4) 22%, rgba(120,88,36,0) 46%)',
            mixBlendMode: 'multiply',
            animation: 'ariiSpinRev 9s linear infinite',
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '32%',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,251,238,0.95) 0%, rgba(232,203,146,0.35) 62%, rgba(232,203,146,0) 100%)',
            animation: 'ariiCore 3.4s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '21%',
            width: '32%',
            height: '24%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 68%)',
            filter: 'blur(0.5px)',
          }}
        />
      </div>
    </div>
  );
}
