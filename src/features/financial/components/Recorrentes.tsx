import { useState } from 'react'
import { Plus, Pencil, X, Check, Repeat, Zap } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockRecurring, mockCategories, mockAccounts, type RecurringPayment, type TransactionType, type RecurringFrequency } from '../data'

const FREQ_LABEL: Record<RecurringFrequency, string> = {
  weekly:  'Semanal',
  monthly: 'Mensal',
  yearly:  'Anual',
}

function RecurrenteModal({ item, onClose, onSave }: {
  item?: RecurringPayment
  onClose: () => void
  onSave: (r: RecurringPayment) => void
}) {
  const [form, setForm] = useState({
    type:            item?.type            ?? 'expense' as TransactionType,
    description:     item?.description     ?? '',
    amount:          item ? String(item.amount) : '',
    frequency:       item?.frequency       ?? 'monthly' as RecurringFrequency,
    next_date:       item?.next_date       ?? new Date().toISOString().split('T')[0],
    category_id:     item?.category_id     ?? '',
    bank_account_id: item?.bank_account_id ?? '',
    notes:           item?.notes           ?? '',
  })

  const filteredCats = mockCategories.filter(c => c.type === form.type)

  function handleSave() {
    if (!form.description || !form.amount || !form.category_id || !form.bank_account_id) return
    const cat = mockCategories.find(c => c.id === form.category_id)
    const acc = mockAccounts.find(a => a.id === form.bank_account_id)
    onSave({
      id:               item?.id ?? `rec_${Date.now()}`,
      type:             form.type,
      description:      form.description,
      amount:           parseFloat(form.amount.replace(',', '.')),
      frequency:        form.frequency,
      next_date:        form.next_date,
      category_id:      form.category_id,
      category_name:    cat?.name ?? '',
      category_color:   cat?.color ?? '#596AFF',
      bank_account_id:  form.bank_account_id,
      bank_account_name: acc?.name ?? '',
      is_active:        item?.is_active ?? true,
      notes:            form.notes || undefined,
    })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 520, padding: '2rem', background: 'var(--bg-overlay)', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {item ? 'Editar Recorrente' : 'Novo Pagamento Recorrente'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        {/* Type toggle */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4, marginBottom: '1.25rem' }}>
          {(['income', 'expense'] as const).map((val) => {
            const isActive = form.type === val
            const color = val === 'income' ? '#22C55E' : '#EF4444'
            return (
              <button key={val} onClick={() => setForm(f => ({ ...f, type: val, category_id: '' }))}
                style={{ padding: '0.625rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: isActive ? `${color}18` : 'transparent', color: isActive ? color : 'var(--text-muted)', outline: isActive ? `1px solid ${color}40` : 'none' }}>
                {val === 'income' ? '↑ Receita' : '↓ Despesa'}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="input-label">Descrição *</label>
            <input className="input" placeholder="Ex: Salários equipe"
              value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Valor (R$) *</label>
              <input className="input" type="number" placeholder="0,00"
                value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div>
              <label className="input-label">Frequência</label>
              <select className="select" value={form.frequency} onChange={e => setForm(f => ({ ...f, frequency: e.target.value as RecurringFrequency }))}>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensal</option>
                <option value="yearly">Anual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="input-label">Próximo vencimento *</label>
            <input className="input" type="date"
              value={form.next_date} onChange={e => setForm(f => ({ ...f, next_date: e.target.value }))} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Categoria *</label>
              <select className="select" value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}>
                <option value="">Selecione...</option>
                {filteredCats.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Conta *</label>
              <select className="select" value={form.bank_account_id} onChange={e => setForm(f => ({ ...f, bank_account_id: e.target.value }))}>
                <option value="">Selecione...</option>
                {mockAccounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="input-label">Observações</label>
            <textarea className="input" rows={2} placeholder="Opcional..."
              value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} style={{ resize: 'none' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {item ? 'Salvar' : 'Criar Recorrente'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Recorrentes() {
  const [items, setItems] = useState<RecurringPayment[]>(mockRecurring)
  const [modal, setModal] = useState<{ open: boolean; item?: RecurringPayment }>({ open: false })
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const totalExpense = items.filter(r => r.is_active && r.type === 'expense').reduce((s, r) => {
    if (r.frequency === 'monthly') return s + r.amount
    if (r.frequency === 'weekly')  return s + r.amount * 4.33
    return s + r.amount / 12
  }, 0)

  const totalIncome = items.filter(r => r.is_active && r.type === 'income').reduce((s, r) => {
    if (r.frequency === 'monthly') return s + r.amount
    if (r.frequency === 'weekly')  return s + r.amount * 4.33
    return s + r.amount / 12
  }, 0)

  function handleSave(r: RecurringPayment) {
    setItems(prev => {
      const exists = prev.find(i => i.id === r.id)
      return exists ? prev.map(i => i.id === r.id ? r : i) : [r, ...prev]
    })
  }

  function toggleActive(id: string) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, is_active: !i.is_active } : i))
  }

  function handleDelete(id: string) {
    setItems(prev => prev.filter(i => i.id !== id))
    setConfirmDelete(null)
  }

  function generateTransaction(item: RecurringPayment) {
    // Advances next_date and marks as if generated (in a real app would create a transaction)
    setItems(prev => prev.map(i => {
      if (i.id !== item.id) return i
      const d = new Date(i.next_date + 'T00:00:00')
      if (i.frequency === 'weekly')  d.setDate(d.getDate() + 7)
      if (i.frequency === 'monthly') d.setMonth(d.getMonth() + 1)
      if (i.frequency === 'yearly')  d.setFullYear(d.getFullYear() + 1)
      return { ...i, next_date: d.toISOString().split('T')[0] }
    }))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {modal.open && (
        <RecurrenteModal item={modal.item} onClose={() => setModal({ open: false })} onSave={handleSave} />
      )}

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {[
          { label: 'Receita recorrente/mês', value: totalIncome,           color: '#4ADE80'         },
          { label: 'Despesa recorrente/mês', value: totalExpense,          color: '#F87171'         },
          { label: 'Comprometimento líquido', value: totalIncome - totalExpense, color: (totalIncome - totalExpense) >= 0 ? '#4ADE80' : '#F87171' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: '1.5rem', fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 300, letterSpacing: '-0.02em', color }}>
              {formatCurrency(Math.abs(value))}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>estimativa mensal</div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          {items.filter(r => r.is_active).length} ativo{items.filter(r => r.is_active).length !== 1 ? 's' : ''} de {items.length} recorrentes
        </p>
        <button className="btn-primary btn-sm" onClick={() => setModal({ open: true })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Novo Recorrente
        </button>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: 44 }}>Status</th>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Frequência</th>
              <th>Próximo venc.</th>
              <th>Conta</th>
              <th style={{ textAlign: 'right' }}>Valor</th>
              <th style={{ textAlign: 'center', width: 130 }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const color = item.type === 'income' ? '#4ADE80' : '#F87171'
              const nextDate = new Date(item.next_date + 'T00:00:00')
              const today = new Date(); today.setHours(0,0,0,0)
              const isOverdue = nextDate < today
              return (
                <tr key={item.id} style={{ opacity: item.is_active ? 1 : 0.45 }}>
                  <td>
                    <button
                      title={item.is_active ? 'Desativar' : 'Ativar'}
                      onClick={() => toggleActive(item.id)}
                      style={{
                        width: 32, height: 18, borderRadius: 9, border: 'none', cursor: 'pointer',
                        background: item.is_active ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.1)',
                        position: 'relative', transition: 'background 0.2s', display: 'block',
                      }}>
                      <span style={{
                        position: 'absolute', top: 2, left: item.is_active ? 14 : 2,
                        width: 14, height: 14, borderRadius: '50%',
                        background: item.is_active ? '#4ADE80' : 'var(--text-muted)',
                        transition: 'left 0.2s', display: 'block',
                      }} />
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: color }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{item.description}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: item.category_color, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.8125rem' }}>{item.category_name}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.8125rem', color: 'rgb(89,106,255)', background: 'rgba(89,106,255,0.1)', padding: '2px 8px', borderRadius: 6 }}>
                      <Repeat size={11} />
                      {FREQ_LABEL[item.frequency]}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8125rem', color: isOverdue ? '#EF4444' : 'var(--text-secondary)', fontWeight: isOverdue ? 600 : 400 }}>
                    {nextDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' })}
                    {isOverdue && <span style={{ marginLeft: 4, fontSize: '0.75rem' }}>⚠</span>}
                  </td>
                  <td style={{ fontSize: '0.8125rem' }}>{item.bank_account_name}</td>
                  <td style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.9375rem', fontWeight: 700, color }}>
                      {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                      {confirmDelete === item.id ? (
                        <>
                          <button className="btn-icon" onClick={() => setConfirmDelete(null)}><X size={13} /></button>
                          <button className="btn-icon" style={{ color: '#EF4444' }} onClick={() => handleDelete(item.id)}><Check size={13} /></button>
                        </>
                      ) : (
                        <>
                          <button className="btn-icon" title="Gerar lançamento agora"
                            style={{ color: 'rgb(89,106,255)' }}
                            onClick={() => generateTransaction(item)}>
                            <Zap size={13} />
                          </button>
                          <button className="btn-icon" title="Editar" onClick={() => setModal({ open: true, item })}>
                            <Pencil size={13} />
                          </button>
                          <button className="btn-icon" title="Remover"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                            onClick={() => setConfirmDelete(item.id)}>
                            <X size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
