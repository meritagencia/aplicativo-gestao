import { Menu, Bell, Search } from 'lucide-react'
import { useUIStore } from '@/store'
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/':               { title: 'Dashboard',    subtitle: 'Visão geral operacional' },
  '/financeiro':     { title: 'Financeiro',   subtitle: 'DRE, fluxo de caixa e lançamentos' },
  '/eventos':        { title: 'Eventos',      subtitle: 'Ciclo de vida de eventos presenciais' },
  '/crm':            { title: 'CRM / Leads',  subtitle: 'Pipeline comercial e relacionamento' },
  '/tarefas':        { title: 'Tarefas',      subtitle: 'Gestão de atividades da equipe' },
  '/projetos':       { title: 'Projetos',     subtitle: 'Projetos internos e de clientes' },
  '/disparos':       { title: 'Disparos',     subtitle: 'Comunicação em massa' },
  '/configuracoes':  { title: 'Configurações',subtitle: 'Preferências e integrações' },
}

export default function Topbar() {
  const { toggleSidebar } = useUIStore()
  const location = useLocation()

  const page = pageTitles[location.pathname] ?? { title: 'Alta Office OS', subtitle: '' }

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="btn-icon" onClick={toggleSidebar}>
          <Menu size={18} />
        </button>
        <div>
          <h1 style={{
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.2,
          }}>
            {page.title}
          </h1>
          {page.subtitle && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.2 }}>
              {page.subtitle}
            </p>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {/* Search */}
        <div className="search-input" style={{ display: 'none' }}>
          {/* hidden on mobile via CSS */}
          <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input placeholder="Buscar..." />
        </div>

        {/* Notifications */}
        <button className="btn-icon" style={{ position: 'relative' }}>
          <Bell size={17} />
          <span style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'rgb(89,106,255)',
            boxShadow: '0 0 6px rgba(89,106,255,0.8)',
          }} />
        </button>

        {/* Live badge */}
        <div className="badge-live">
          <span className="pulse-dot" />
          Sistema ativo
        </div>
      </div>
    </header>
  )
}
