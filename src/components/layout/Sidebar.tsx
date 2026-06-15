import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  DollarSign,
  CalendarDays,
  Users,
  CheckSquare,
  Send,
  FolderKanban,
  Settings,
  LogOut,
  Zap,
  Menu,
  X,
  Package,
} from 'lucide-react'
import { useAuthStore, useUIStore } from '@/store'

const navSections = [
  {
    label: 'Principal',
    items: [
      { to: '/',          icon: LayoutDashboard, label: 'Dashboard'  },
    ],
  },
  {
    label: 'Gestão',
    items: [
      { to: '/financeiro', icon: DollarSign,    label: 'Financeiro'  },
      { to: '/produtos',   icon: Package,       label: 'Produtos'    },
      { to: '/eventos',    icon: CalendarDays,  label: 'Eventos'     },
      { to: '/crm',        icon: Users,         label: 'CRM / Leads' },
      { to: '/tarefas',    icon: CheckSquare,   label: 'Tarefas'     },
      { to: '/projetos',   icon: FolderKanban,  label: 'Projetos'    },
    ],
  },
  {
    label: 'Comunicação',
    items: [
      { to: '/disparos', icon: Send, label: 'Disparos' },
    ],
  },
]

export default function Sidebar() {
  const { user, logout } = useAuthStore()
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const location = useLocation()

  const initials = user?.full_name
    ? user.full_name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
    : 'AO'

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Zap size={18} style={{ color: 'rgb(89,106,255)' }} />
          </div>
          <div>
            <div className="sidebar-logo-text">
              Alta<span>Office</span>
            </div>
            <div style={{ fontSize: '0.625rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              OS — Painel
            </div>
          </div>

          {/* Close btn mobile */}
          <button
            className="btn-icon ml-auto md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to)
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon className="nav-item-icon" />
                    {item.label}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <NavLink to="/configuracoes" className="nav-item" style={{ marginBottom: '4px' }}>
            <Settings className="nav-item-icon" />
            Configurações
          </NavLink>
          <div className="user-profile" style={{ marginTop: '8px' }}>
            <div className="user-avatar">{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.full_name ?? 'Alta Office'}
              </div>
              <div className="user-role">{user?.role ?? 'admin'}</div>
            </div>
            <button className="btn-icon" onClick={logout} title="Sair">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
