import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Iván Solís — Analista Programador & Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          padding: '80px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Decorative accent line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #3b82f6, #6366f1)',
        }} />

        {/* Location badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '32px',
        }}>
          <div style={{
            background: 'rgba(59,130,246,0.15)',
            border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: '999px',
            padding: '6px 16px',
            color: '#93c5fd',
            fontSize: '16px',
          }}>
            📍 Talca, Chile
          </div>
        </div>

        {/* Name */}
        <div style={{
          fontSize: '80px',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1,
          marginBottom: '16px',
          letterSpacing: '-2px',
        }}>
          Iván Solís
        </div>

        {/* Title */}
        <div style={{
          fontSize: '32px',
          fontWeight: 600,
          color: '#93c5fd',
          marginBottom: '32px',
        }}>
          Analista Programador &amp; Full Stack Developer
        </div>

        {/* Divider */}
        <div style={{
          width: '80px',
          height: '4px',
          background: '#3b82f6',
          borderRadius: '2px',
          marginBottom: '32px',
        }} />

        {/* Tech stack badges */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {['Next.js', 'Node.js', 'Laravel', 'React', 'PostgreSQL', 'TypeScript'].map((tech) => (
            <div key={tech} style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '8px',
              padding: '8px 18px',
              color: '#e2e8f0',
              fontSize: '18px',
              fontWeight: 600,
            }}>
              {tech}
            </div>
          ))}
        </div>

        {/* URL */}
        <div style={{
          position: 'absolute',
          bottom: '48px',
          right: '80px',
          color: '#475569',
          fontSize: '20px',
        }}>
          dev.iasmtech.com
        </div>
      </div>
    ),
    { ...size }
  );
}
