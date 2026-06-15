import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie,
} from 'recharts'
import {
  TrendingUp, TrendingDown, Wallet, BarChart3,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockMonthlyDataByYear, mockTransactions, mockAccounts, type MonthlyEntry } from '../data'

const YEARS = [2025, 2026] as const
type Year = (typeof YEARS)[number]

function sumYear(data: MonthlyEntry[]): MonthlyEntry {
  return {
    month:   'Ano todo',
    income:  data.reduce((s, m) => s + m.income,  0),
    expense: data.reduce((s, m) => s + m.expense, 0),
    result:  data.reduce((s, m) => s + m.result,  0),
  }
}

// ─── Tooltips ────────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-standard)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.8125rem' }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 6, fontWeight: 600 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color, margin: '2px 0' }}>
          {p.name === 'income' ? 'Receita' : p.name === 'expense' ? 'Despesa' : 'Resultado'}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-standard)', borderRadius: 10, padding: '0.625rem 0.875rem', fontSize: '0.8125rem' }}>
      <p style={{ color: payload[0].payload.fill }}>{payload[0].name}</p>
      <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

// ─── Componente ───────────────────────────────────────────────────────────────
export default function VisaoGeral() {
  const [selectedYear, setSelectedYear]     = useState<Year>(2026)
  const [selectedMonth, setSelectedMonth]   = useState<number | null>(null) // null = Ano todo

  const yearData     = mockMonthlyDataByYear[selectedYear]
  const prevYearData = mockMonthlyDataByYear[(selectedYear - 1) as Year]

  function handleYearChange(year: Year) {
    setSelectedYear(year)
    setSelectedMonth(null)
  }

  // Dados do período selecionado (mês específico ou acumulado anual)
  const month = selectedMonth !== null ? yearData[selectedMonth] : sumYear(yearData)

  // Período anterior para cálculo de variação
  const prevPeriod = selectedMonth !== null
    ? yearData[selectedMonth - 1]                          // mês anterior
    : (prevYearData ? sumYear(prevYearData) : undefined)   // ano anterior

  const revenueChange = prevPeriod ? ((month.income  - prevPeriod.income)  / prevPeriod.income)  * 100 : 0
  const expenseChange = prevPeriod ? ((month.expense - prevPeriod.expense) / prevPeriod.expense) * 100 : 0
  const resultChange  = prevPeriod ? ((month.result  - prevPeriod.result)  / Math.abs(prevPeriod.result))  * 100 : 0

  const totalCash = mockAccounts.reduce((s, a) => s + a.balance, 0)
  const recentTx  = mockTransactions.slice(0, 5)

  const pieData = [
    { name: 'Equipe',       value: 18000, fill: '#FCD34D' },
    { name: 'Tráfego Pago', value: 8200,  fill: '#EF4444' },
    { name: 'Locação',      value: 3000,  fill: '#DC2626' },
    { name: 'Alimentação',  value: 1500,  fill: '#F59E0B' },
    { name: 'Software',     value: 1800,  fill: '#A78BFA' },
    { name: 'Material',     value: 1000,  fill: '#FB923C' },
    { name: 'Marketing',    value:  620,  fill: '#F97316' },
  ]

  const isAnoTodo   = selectedMonth === null
  const hasPrevComp = prevPeriod !== undefined

  const kpis = [
    { label: 'Saldo Total em Caixa',                          value: totalCash,     change: null,                             icon: Wallet,       color: 'rgb(89,106,255)', positive: true               },
    { label: isAnoTodo ? 'Receita do Ano'    : 'Receita do Mês',  value: month.income,  change: hasPrevComp ? revenueChange : null, icon: TrendingUp,   color: '#22C55E',         positive: revenueChange >= 0 },
    { label: isAnoTodo ? 'Despesas do Ano'   : 'Despesas do Mês', value: month.expense, change: hasPrevComp ? expenseChange : null, icon: TrendingDown, color: '#EF4444',         positive: expenseChange <= 0 },
    { label: 'Resultado Líquido',                             value: month.result,  change: hasPrevComp ? resultChange  : null, icon: BarChart3,    color: '#F59E0B',         positive: resultChange  >= 0 },
  ]

  // Estilo dos botões de filtro
  const filterBtn = (active: boolean): React.CSSProperties => ({
    padding: '0.375rem 1rem', borderRadius: 8, fontSize: '0.8125rem', fontWeight: 500,
    border: '1px solid', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s ease',
    background:  active ? 'rgba(89,106,255,0.15)' : 'transparent',
    borderColor: active ? 'rgba(89,106,255,0.4)'  : 'var(--border-subtle)',
    color:       active ? 'rgb(89,106,255)'        : 'var(--text-muted)',
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ─── Seletores de ano e mês ─── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>

        {/* Ano */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.04em', flexShrink: 0 }}>
            ANO
          </span>
          <div style={{ display: 'flex', gap: '0.375rem' }}>
            {YEARS.map(year => (
              <button key={year} onClick={() => handleYearChange(year)} style={filterBtn(selectedYear === year)}>
                {year}
              </button>
            ))}
          </div>

          {/* Totais do ano — resumo rápido */}
          {(() => {
            const yr = sumYear(yearData)
            return (
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Receita anual: <strong style={{ color: '#4ADE80' }}>{formatCurrency(yr.income)}</strong>
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Resultado: <strong style={{ color: yr.result >= 0 ? 'rgb(89,106,255)' : '#F87171' }}>{formatCurrency(yr.result)}</strong>
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Margem: <strong style={{ color: 'rgb(89,106,255)' }}>
                    {yr.income > 0 ? ((yr.result / yr.income) * 100).toFixed(1) + '%' : '—'}
                  </strong>
                </span>
              </div>
            )
          })()}
        </div>

        {/* Meses */}
        <div style={{ display: 'flex', gap: '0.375rem', overflowX: 'auto', paddingBottom: 2 }}>
          <button onClick={() => setSelectedMonth(null)} style={filterBtn(selectedMonth === null)}>
            Ano todo
          </button>
          {yearData.map((m, i) => (
            <button key={m.month} onClick={() => setSelectedMonth(i)} style={filterBtn(i === selectedMonth)}>
              {m.month}
            </button>
          ))}
        </div>
      </div>

      {/* ─── KPI Cards ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {kpis.map((k, i) => (
          <div key={k.label} className={`kpi-card animate-entry delay-${(i + 1) * 100}`}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${k.color}18`, border: `1px solid ${k.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <k.icon size={17} style={{ color: k.color }} />
              </div>
              {k.change !== null && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 3,
                  fontSize: '0.75rem', fontWeight: 600,
                  color: k.positive ? '#4ADE80' : '#F87171',
                  background: k.positive ? 'rgba(74,222,128,0.1)' : 'rgba(248,113,113,0.1)',
                  padding: '2px 7px', borderRadius: 999,
                }}>
                  {k.positive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                  {Math.abs(k.change).toFixed(1)}%
                </div>
              )}
            </div>
            <div className="kpi-value">{formatCurrency(k.value)}</div>
            <div className="kpi-label" style={{ marginTop: 4 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* ─── Gráficos ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1rem' }}>

        {/* Bar chart */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Receitas × Despesas</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Comparativo mensal {selectedYear}</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={yearData} barGap={4} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="income"  name="income"  radius={[6, 6, 0, 0]} maxBarSize={28}>
                {yearData.map((_, idx) => (
                  <Cell key={idx} fill={selectedMonth === null || idx === selectedMonth ? 'rgb(89,106,255)' : 'rgba(89,106,255,0.3)'} />
                ))}
              </Bar>
              <Bar dataKey="expense" name="expense" radius={[6, 6, 0, 0]} maxBarSize={28}>
                {yearData.map((_, idx) => (
                  <Cell key={idx} fill={selectedMonth === null || idx === selectedMonth ? '#EF4444' : 'rgba(239,68,68,0.3)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '1rem', marginTop: 8 }}>
            {[['rgb(89,106,255)', 'Receita'], ['#EF4444', 'Despesa']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: c }} /> {l}
              </div>
            ))}
          </div>
        </div>

        {/* Pie chart */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: 4 }}>Despesas por Categoria</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{month.month}</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} strokeWidth={0}>
                {pieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
            {pieData.slice(0, 4).map(d => (
              <div key={d.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: d.fill, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{d.name}</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 600 }}>{formatCurrency(d.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Lançamentos + Contas ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1rem' }}>

        {/* Últimas transações */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Últimos Lançamentos</h3>
            <span style={{ fontSize: '0.75rem', color: 'rgb(89,106,255)', cursor: 'pointer' }}>Ver todos →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recentTx.map((tx, i) => (
              <div key={tx.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.875rem',
                padding: '0.75rem 0',
                borderBottom: i < recentTx.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: tx.category_color, flexShrink: 0, boxShadow: `0 0 6px ${tx.category_color}80` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {tx.description}
                  </div>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: 1 }}>
                    {tx.category_name} · {tx.bank_account_name} · {new Date(tx.date).toLocaleDateString('pt-BR')}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: tx.type === 'income' ? '#4ADE80' : '#F87171' }}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </div>
                  <span style={{ fontSize: '0.625rem', fontWeight: 600, color: tx.status === 'confirmed' ? '#4ADE80' : '#FCD34D', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {tx.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contas bancárias */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '1rem' }}>Contas Bancárias</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mockAccounts.map(acc => (
              <div key={acc.id} style={{ padding: '0.875rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-subtle)', borderRadius: 12, transition: 'all 0.2s ease' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>{acc.name}</div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{acc.bank_name}</div>
                  </div>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: acc.color, boxShadow: `0 0 8px ${acc.color}60` }} />
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 300, fontFamily: 'Bricolage Grotesque, sans-serif', letterSpacing: '-0.02em', color: acc.color }}>
                  {formatCurrency(acc.balance)}
                </div>
              </div>
            ))}
          </div>
          <div className="divider" style={{ margin: '1rem 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total consolidado</span>
            <span style={{ fontSize: '1rem', fontWeight: 700, color: 'rgb(89,106,255)' }}>
              {formatCurrency(totalCash)}
            </span>
          </div>
        </div>
      </div>

    </div>
  )
}
