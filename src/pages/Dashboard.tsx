import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  CalendarDays,
  Users,
  CheckSquare,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  MapPin,
  Clock,
} from 'lucide-react'
import { formatCurrency, formatDateShort } from '@/lib/utils'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// ─── Mock data (substituir por dados reais do Supabase) ───────────────────────
const kpiCards = [
  {
    id: 'cash',
    label: 'Saldo Total em Caixa',
    value: 248_750.00,
    change: +12.4,
    icon: DollarSign,
    prefix: 'R$',
    color: 'rgb(89,106,255)',
  },
  {
    id: 'revenue',
    label: 'Receita do Mês',
    value: 87_300.00,
    goal: 120_000.00,
    change: +8.2,
    icon: TrendingUp,
    prefix: 'R$',
    color: '#22C55E',
  },
  {
    id: 'expenses',
    label: 'Despesas do Mês',
    value: 34_120.00,
    change: -3.1,
    icon: TrendingDown,
    prefix: 'R$',
    color: '#EF4444',
  },
  {
    id: 'result',
    label: 'Resultado do Mês',
    value: 53_180.00,
    change: +15.7,
    icon: BarChart3,
    prefix: 'R$',
    color: '#F59E0B',
  },
]

const cashflowData = [
  { month: 'Jan', receita: 62000, despesas: 28000 },
  { month: 'Fev', receita: 74000, despesas: 31000 },
  { month: 'Mar', receita: 68000, despesas: 29500 },
  { month: 'Abr', receita: 91000, despesas: 37000 },
  { month: 'Mai', receita: 83000, despesas: 33000 },
  { month: 'Jun', receita: 87300, despesas: 34120 },
]

const upcomingEvents = [
  { id: 1, name: 'Imersão Vendas Premium', city: 'São Paulo', date: '2026-06-15', status: 'planned',     attendees: 120 },
  { id: 2, name: 'Workshop Liderança B2B',  city: 'Curitiba', date: '2026-06-22', status: 'in_progress', attendees: 45  },
  { id: 3, name: 'Alta Conference 2026',    city: 'Rio de Janeiro', date: '2026-07-10', status: 'planned', attendees: 350 },
]

const leadsByStage = [
  { stage: 'Novos',       count: 24, color: 'rgb(89,106,255)' },
  { stage: 'Qualificado', count: 17, color: '#22C55E'          },
  { stage: 'Proposta',    count: 9,  color: '#F59E0B'          },
  { stage: 'Negociação',  count: 5,  color: '#A78BFA'          },
]

const tasksDueSoon = [
  { id: 1, title: 'Confirmar locação SP',         due: '2026-06-03', priority: 'urgent' },
  { id: 2, title: 'Enviar proposta Empresa ABC',  due: '2026-06-05', priority: 'high'   },
  { id: 3, title: 'Revisar DRE de Maio',          due: '2026-06-07', priority: 'medium' },
  { id: 4, title: 'Onboarding cliente XYZ',       due: '2026-06-10', priority: 'high'   },
]

const priorityStyles: Record<string, { label: string; cls: string }> = {
  urgent: { label: 'Urgente', cls: 'badge badge-danger' },
  high:   { label: 'Alta',    cls: 'badge badge-warning' },
  medium: { label: 'Média',   cls: 'badge badge-primary' },
  low:    { label: 'Baixa',   cls: 'badge badge-neutral' },
}

const eventStatusStyles: Record<string, { label: string; color: string }> = {
  planned:     { label: 'Planejado',    color: 'rgb(89,106,255)' },
  in_progress: { label: 'Em andamento', color: '#22C55E'         },
  finished:    { label: 'Finalizado',   color: 'var(--text-muted)' },
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-overlay)',
      border: '1px solid var(--border-standard)',
      borderRadius: 10,
      padding: '0.75rem 1rem',
      fontSize: '0.8125rem',
    }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 6 }}>{label}</p>
      <p style={{ color: '#22C55E' }}>Receita: {formatCurrency(payload[0]?.value)}</p>
      <p style={{ color: '#EF4444' }}>Despesas: {formatCurrency(payload[1]?.value)}</p>
    </div>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const now = new Date()
  const monthName = now.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Welcome */}
      <div className="animate-entry">
        <h2 style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontSize: '1.5rem',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          color: 'var(--text-primary)',
        }}>
          Bom dia, <span style={{ color: 'rgb(89,106,255)' }}>Miqueias</span> 👋
        </h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 4 }}>
          {monthName} · Aqui está o resumo operacional de hoje
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
      }}>
        {kpiCards.map((kpi, i) => {
          const positive = kpi.change >= 0
          return (
            <div key={kpi.id} className={`kpi-card animate-entry delay-${(i + 1) * 100}`}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: `${kpi.color}18`,
                  border: `1px solid ${kpi.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <kpi.icon size={18} style={{ color: kpi.color }} />
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: positive ? '#4ADE80' : '#F87171',
                  background: positive ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
                  padding: '2px 8px',
                  borderRadius: 999,
                }}>
                  {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {Math.abs(kpi.change)}%
                </div>
              </div>

              <div className="kpi-value">
                {kpi.prefix}{formatCurrency(kpi.value).replace('R$\u00a0', '')}
              </div>
              <div className="kpi-label" style={{ marginTop: 4 }}>{kpi.label}</div>

              {kpi.goal && (
                <div style={{ marginTop: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6875rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                    <span>Meta: {formatCurrency(kpi.goal)}</span>
                    <span style={{ color: 'rgb(89,106,255)' }}>{Math.round((kpi.value / kpi.goal) * 100)}%</span>
                  </div>
                  <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min(100, (kpi.value / kpi.goal) * 100)}%`,
                      background: 'linear-gradient(90deg, rgb(89,106,255), #7B8FFF)',
                      borderRadius: 999,
                      transition: 'width 1s ease',
                    }} />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Charts + Right Column */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1rem' }}>

        {/* Cashflow Chart */}
        <div className="card animate-entry delay-200" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Fluxo de Caixa
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Receitas vs Despesas — últimos 6 meses</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.6875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: 'rgb(89,106,255)' }} />
                <span style={{ color: 'var(--text-muted)' }}>Receita</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: '#EF4444' }} />
                <span style={{ color: 'var(--text-muted)' }}>Despesa</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={cashflowData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="rgb(89,106,255)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="rgb(89,106,255)" stopOpacity={0}    />
                </linearGradient>
                <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="receita"  stroke="rgb(89,106,255)" strokeWidth={2} fill="url(#gradRevenue)" />
              <Area type="monotone" dataKey="despesas" stroke="#EF4444"         strokeWidth={2} fill="url(#gradExpense)"  />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Leads by Stage */}
        <div className="card animate-entry delay-300" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1.25rem' }}>
            <Users size={16} style={{ color: 'rgb(89,106,255)' }} />
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Leads em Aberto</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {leadsByStage.map((item) => {
              const total = leadsByStage.reduce((s, l) => s + l.count, 0)
              const pct = Math.round((item.count / total) * 100)
              return (
                <div key={item.stage}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: '0.8125rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.stage}</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.count}</span>
                  </div>
                  <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: item.color,
                      borderRadius: 999,
                    }} />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="divider" style={{ margin: '1.25rem 0' }} />

          {/* Total */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '2rem',
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontWeight: 300,
              background: 'linear-gradient(135deg, #fff 30%, rgb(89,106,255) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {leadsByStage.reduce((s, l) => s + l.count, 0)}
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Total de leads ativos
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events + Tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

        {/* Upcoming Events */}
        <div className="card animate-entry delay-300" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarDays size={16} style={{ color: 'rgb(89,106,255)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Próximos Eventos</h3>
            </div>
            <a href="/eventos" style={{ fontSize: '0.75rem', color: 'rgb(89,106,255)', textDecoration: 'none' }}>Ver todos →</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {upcomingEvents.map((ev) => {
              const st = eventStatusStyles[ev.status]
              return (
                <div key={ev.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 10,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: 'rgba(89,106,255,0.1)',
                    border: '1px solid rgba(89,106,255,0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.6rem',
                    color: 'rgb(89,106,255)',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    <span style={{ fontSize: '1rem', lineHeight: 1 }}>
                      {new Date(ev.date).getDate()}
                    </span>
                    <span style={{ textTransform: 'uppercase', fontSize: '0.5rem' }}>
                      {new Date(ev.date).toLocaleDateString('pt-BR', { month: 'short' })}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {ev.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <MapPin size={10} style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{ev.city}</span>
                      <span style={{ color: 'var(--border-standard)', margin: '0 2px' }}>·</span>
                      <Users size={10} style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{ev.attendees}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.6875rem', color: st.color, fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {st.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tasks Due Soon */}
        <div className="card animate-entry delay-400" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckSquare size={16} style={{ color: 'rgb(89,106,255)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Tarefas Vencendo</h3>
            </div>
            <a href="/tarefas" style={{ fontSize: '0.75rem', color: 'rgb(89,106,255)', textDecoration: 'none' }}>Ver todas →</a>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {tasksDueSoon.map((task) => {
              const prio = priorityStyles[task.priority]
              return (
                <div key={task.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 10,
                }}>
                  <div style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    border: '2px solid rgba(89,106,255,0.4)',
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {task.title}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <Clock size={10} style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                        {formatDateShort(task.due)}
                      </span>
                    </div>
                  </div>
                  <span className={prio.cls} style={{ flexShrink: 0 }}>{prio.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

    </div>
  )
}
