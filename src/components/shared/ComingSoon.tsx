import { Construction, Zap } from 'lucide-react'

interface ComingSoonProps {
  module: string
  description: string
  phase: string
}

export default function ComingSoon({ module, description, phase }: ComingSoonProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      gap: '1.5rem',
    }}>
      {/* Electric card */}
      <div className="card-electric" style={{ maxWidth: 480, width: '100%' }}>
        <div className="card-electric-inner" style={{ padding: '2.5rem', alignItems: 'center', textAlign: 'center' }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: 'rgba(89,106,255,0.12)',
            border: '1px solid rgba(89,106,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            boxShadow: '0 0 30px rgba(89,106,255,0.2)',
          }}>
            <Zap size={28} style={{ color: 'rgb(89,106,255)' }} />
          </div>

          <div className="badge badge-primary" style={{ margin: '0 auto 1rem' }}>
            {phase}
          </div>

          <h2 style={{
            fontFamily: 'Bricolage Grotesque, sans-serif',
            fontSize: '1.75rem',
            fontWeight: 300,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '0.75rem',
          }}>
            {module}
          </h2>

          <p style={{
            fontSize: '0.9375rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            marginBottom: '1.5rem',
          }}>
            {description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
            <Construction size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Em desenvolvimento</span>
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: '1.5rem', width: '100%' }}>
            <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: '35%',
                background: 'linear-gradient(90deg, rgb(89,106,255), #7B8FFF)',
                borderRadius: 999,
                animation: 'none',
              }} />
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: 6 }}>
              Fase de desenvolvimento: 35%
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
