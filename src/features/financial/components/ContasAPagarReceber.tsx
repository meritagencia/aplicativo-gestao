import { useState, useMemo } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, AlertCircle, Clock, CalendarDays } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockPendingBills, mockTransactions, type Transaction } from '../data'

type Tab = 'pagar' | 'receber'

function dueDateColor(due: string): string {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const d = new Date(due + 'T00:00:00')
  const diff = Math.floor((d.getTime() - today.getTime()) / 86400000)
  if (diff < 0)  return '#EF4444'   // vencida
  if (diff === 0) return '#F97316'  // hoje
  if (diff <= 7)  return '#F59E0B'  // em breve
  return 'var(--text-secondary)'
}

function dueDateLabel(due: string): string {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const d = new Date(due + 'T00:00:00')
  const diff = Math.floor((d.getTime() - today.getTime()) / 86400000)
  if (diff < 0)   return `Vencida há ${Math.abs(diff)}d`
  if (diff === 0)  return 'Vence hoje'
  if (diff === 1)  return 'Vence amanhã'
  if (diff <= 7)   return `Em ${diff} dias`
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

function dueDateIcon(due: string) {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const d = new Date(due + 'T00:00:00')
  const diff = Math.floor((d.getTime() - today.getTime()) / 86400000)
  if (diff < 0)  return AlertCircle
  if (diff <= 7) return Clock
  return CalendarDays
}

export default function ContasAPagarReceber() {
  const [activeTab, setActiveTab] = useState<Tab>('receber')
  const [bills, setBills] = useState<Transaction[]>(() => {
    const pendingFromTx = mockTransactions.filter(t => t.status === 'pending')
    return [...mockPendingBills, ...pendingFromTx]
  })

  const payables   = useMemo(() => bills.filter(b => b.type === 'expense').sort((a, b) => (a.due_date ?? a.date).localeCompare(b.due_date ?? b.date)), [bills])
  const receivables = useMemo(() => bills.filter(b => b.type === 'income').sort((a, b) => (a.due_date ?? a.date).localeCompare(b.due_date ?? b.date)), [bills])

  const totalPagar   = payables.reduce((s, b) => s + b.amount, 0)
  const totalReceber = receivables.reduce((s, b) => s + b.amount, 0)
  const overdueCount = bills.filter(b => {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    const due = new Date((b.due_date ?? b.date) + 'T00:00:00')
    return due < today
  }).length

  function confirmPayment(id: string) {
    setBills(prev => prev.filter(b => b.id !== id))
  }

  const list = activeTab === 'pagar' ? payables : receivables

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {[
          { label: 'Total a Receber', value: totalReceber, color: '#4ADE80',  Icon: ArrowUpRight   },
          { label: 'Total a Pagar',   value: totalPagar,   color: '#F87171',  Icon: ArrowDownRight },
          { label: 'Saldo Previsto',  value: totalReceber - totalPagar,
            color: (totalReceber - totalPagar) >= 0 ? '#4ADE80' : '#F87171', Icon: CalendarDays },
        ].map(({ label, value, color, Icon }) => (
          <div key={label} className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, background: `${color}15`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={16} style={{ color }} />
            </div>
            <div>
              <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              <div style={{ fontSize: '1.125rem', fontWeight: 700, color, fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                {formatCurrency(value)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab toggle + badge vencidas */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4 }}>
          {([['receber', 'A Receber', '#4ADE80'], ['pagar', 'A Pagar', '#F87171']] as const).map(([v, l, color]) => (
            <button key={v} onClick={() => setActiveTab(v)}
              style={{
                padding: '0.5rem 1.25rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
                border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                background: activeTab === v ? `${color}18` : 'transparent',
                color: activeTab === v ? color : 'var(--text-muted)',
                outline: activeTab === v ? `1px solid ${color}40` : 'none',
              }}>
              {l}
              <span style={{
                marginLeft: 8, fontSize: '0.75rem', fontWeight: 700,
                background: activeTab === v ? `${color}25` : 'rgba(255,255,255,0.06)',
                color: activeTab === v ? color : 'var(--text-muted)',
                borderRadius: 20, padding: '1px 7px',
              }}>
                {v === 'receber' ? receivables.length : payables.length}
              </span>
            </button>
          ))}
        </div>
        {overdueCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.375rem 0.875rem', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>
            <AlertCircle size={13} style={{ color: '#EF4444' }} />
            <span style={{ fontSize: '0.8125rem', color: '#EF4444', fontWeight: 600 }}>
              {overdueCount} vencida{overdueCount !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Conta</th>
                <th>Vencimento</th>
                <th style={{ textAlign: 'right' }}>Valor</th>
                <th style={{ textAlign: 'center', width: 120 }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    Nenhuma conta pendente
                  </td>
                </tr>
              ) : list.map((bill) => {
                const dueStr = bill.due_date ?? bill.date
                const color  = dueDateColor(dueStr)
                const label  = dueDateLabel(dueStr)
                const Icon   = dueDateIcon(dueStr)
                return (
                  <tr key={bill.id}>
                    <td>
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                        {bill.description}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 2, background: bill.category_color, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.8125rem' }}>{bill.category_name}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.8125rem' }}>{bill.bank_account_name}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icon size={13} style={{ color, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.8125rem', fontWeight: color !== 'var(--text-secondary)' ? 600 : 400, color }}>
                          {label}
                        </span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: activeTab === 'receber' ? '#4ADE80' : '#F87171' }}>
                        {activeTab === 'receber' ? '+' : '-'}{formatCurrency(bill.amount)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn-sm"
                        onClick={() => confirmPayment(bill.id)}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                          background: activeTab === 'receber' ? 'rgba(34,197,94,0.12)' : 'rgba(89,106,255,0.12)',
                          color: activeTab === 'receber' ? '#4ADE80' : 'rgb(89,106,255)',
                          border: `1px solid ${activeTab === 'receber' ? 'rgba(34,197,94,0.3)' : 'rgba(89,106,255,0.3)'}`,
                          borderRadius: 8, padding: '0.375rem 0.75rem', fontSize: '0.8125rem',
                          fontWeight: 600, cursor: 'pointer',
                        }}>
                        <Check size={13} />
                        {activeTab === 'receber' ? 'Confirmar recebimento' : 'Confirmar pagamento'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {list.length > 0 && (
          <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              {list.length} conta{list.length !== 1 ? 's' : ''} pendente{list.length !== 1 ? 's' : ''}
            </span>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: activeTab === 'receber' ? '#4ADE80' : '#F87171' }}>
              Total: {formatCurrency(list.reduce((s, b) => s + b.amount, 0))}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
