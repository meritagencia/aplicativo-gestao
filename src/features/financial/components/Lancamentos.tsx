import { useState, useMemo } from 'react'
import { Plus, Search, Filter, ArrowUpRight, ArrowDownRight, X, Check, CalendarDays, MapPin, Pencil, Trash2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockTransactions, mockCategories, mockAccounts, mockEvents, mockCentrosCusto, mockLinhasProduto, type Transaction, type TransactionType } from '../data'

// ─── Modal de novo / editar lançamento ───────────────────────────────────────
function LancamentoModal({ transaction, onClose, onSave }: {
  transaction?: Transaction
  onClose: () => void
  onSave: (tx: Transaction | Transaction[]) => void
}) {
  const [form, setForm] = useState<{
    type: TransactionType; description: string; amount: string
    category_id: string; bank_account_id: string; date: string
    status: string; notes: string; event_id: string; centro_custo_id: string
  }>({
    type:             transaction?.type             ?? 'income',
    description:      transaction?.description      ?? '',
    amount:           transaction ? String(transaction.amount) : '',
    category_id:      transaction?.category_id      ?? '',
    bank_account_id:  transaction?.bank_account_id  ?? '',
    date:             transaction?.date             ?? new Date().toISOString().split('T')[0],
    status:           transaction?.status           ?? 'confirmed',
    notes:            transaction?.notes            ?? '',
    event_id:         transaction?.event_id         ?? '',
    centro_custo_id:  transaction?.centro_custo_id  ?? '',
  })
  const [parcelar, setParcelar] = useState(false)
  const [nParcelas, setNParcelas] = useState(3)

  const filteredCats = mockCategories.filter(c => c.type === form.type)

  function handleSave() {
    if (!form.description || !form.amount || !form.category_id || !form.bank_account_id) return
    const cat = mockCategories.find(c => c.id === form.category_id)
    const acc = mockAccounts.find(a => a.id === form.bank_account_id)
    const evt = form.event_id ? mockEvents.find(e => e.id === form.event_id) : undefined
    const cc  = form.centro_custo_id ? mockCentrosCusto.find(c => c.id === form.centro_custo_id) : undefined
    const baseAmount = parseFloat(form.amount.replace(',', '.'))
    const base = {
      ...form,
      category_name:     cat?.name  ?? '',
      category_color:    cat?.color ?? '',
      bank_account_name: acc?.name  ?? '',
      event_id:          evt?.id,
      event_name:        evt?.name,
      event_city:        evt?.city,
      centro_custo_id:   cc?.id,
      centro_custo_nome: cc?.nome,
    }

    if (parcelar && !transaction && nParcelas > 1) {
      const installmentAmount = Math.round((baseAmount / nParcelas) * 100) / 100
      const parcelas: Transaction[] = Array.from({ length: nParcelas }, (_, i) => {
        const d = new Date(form.date + 'T00:00:00')
        d.setMonth(d.getMonth() + i)
        return {
          ...base,
          id:          `t${Date.now()}_${i + 1}`,
          amount:      i === nParcelas - 1 ? baseAmount - installmentAmount * (nParcelas - 1) : installmentAmount,
          description: `${form.description} — Parcela ${i + 1}/${nParcelas}`,
          status:      'pending' as const,
          date:        form.date,
          due_date:    d.toISOString().split('T')[0],
        } as Transaction
      })
      onSave(parcelas)
    } else {
      onSave({
        id: transaction?.id ?? `t${Date.now()}`,
        ...base,
        amount: baseAmount,
      } as Transaction)
    }
    onClose()
  }

  const selectedEvent = form.event_id ? mockEvents.find(e => e.id === form.event_id) : null

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="card animate-scale-in" style={{
        width: '100%', maxWidth: 560, padding: '2rem',
        background: 'var(--bg-overlay)', maxHeight: '90vh', overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {transaction ? 'Editar Lançamento' : 'Novo Lançamento'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        {/* Type toggle */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4, marginBottom: '1.25rem',
        }}>
          {(['income', 'expense'] as const).map((val) => {
            const isActive = form.type === val
            const color = val === 'income' ? '#22C55E' : '#EF4444'
            return (
              <button
                key={val}
                onClick={() => setForm(f => ({ ...f, type: val, category_id: '' }))}
                style={{
                  padding: '0.625rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                  background: isActive ? `${color}18` : 'transparent',
                  color: isActive ? color : 'var(--text-muted)',
                  outline: isActive ? `1px solid ${color}40` : 'none',
                }}
              >
                {val === 'income' ? '↑ Receita' : '↓ Despesa'}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Description */}
          <div>
            <label className="input-label">Descrição *</label>
            <input className="input" placeholder="Ex: Imersão Vendas Premium — SP"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          </div>

          {/* Amount + Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Valor (R$) *</label>
              <input className="input" type="number" placeholder="0,00"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div>
              <label className="input-label">Data *</label>
              <input className="input" type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
          </div>

          {/* Category + Account */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Categoria *</label>
              <select className="select" value={form.category_id}
                onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}>
                <option value="">Selecione...</option>
                {filteredCats.map(c => (
                  <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="input-label">Conta *</label>
              <select className="select" value={form.bank_account_id}
                onChange={e => setForm(f => ({ ...f, bank_account_id: e.target.value }))}>
                <option value="">Selecione...</option>
                {mockAccounts.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="input-label">Status</label>
            <select className="select" value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="confirmed">Confirmado</option>
              <option value="pending">Pendente</option>
            </select>
          </div>

          {/* ─── Parcelamento ─────────────────────────────────────── */}
          {!transaction && (
            <div style={{ borderRadius: 10, border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
              <button
                type="button"
                onClick={() => setParcelar(v => !v)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.75rem 1rem', background: parcelar ? 'rgba(89,106,255,0.08)' : 'transparent',
                  border: 'none', cursor: 'pointer', transition: 'background 0.2s',
                }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: parcelar ? 'rgb(89,106,255)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '1rem' }}>🗓️</span> Parcelar lançamento
                </span>
                <div style={{
                  width: 36, height: 20, borderRadius: 10, position: 'relative',
                  background: parcelar ? 'rgba(89,106,255,0.35)' : 'rgba(255,255,255,0.1)',
                  transition: 'background 0.2s', flexShrink: 0,
                }}>
                  <span style={{
                    position: 'absolute', top: 3, left: parcelar ? 17 : 3,
                    width: 14, height: 14, borderRadius: '50%',
                    background: parcelar ? 'rgb(89,106,255)' : 'var(--text-muted)',
                    transition: 'left 0.2s', display: 'block',
                  }} />
                </div>
              </button>
              {parcelar && (
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(89,106,255,0.04)', borderTop: '1px solid rgba(89,106,255,0.15)' }}>
                  <label className="input-label">Número de parcelas</label>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: 6, flexWrap: 'wrap' }}>
                    {[2, 3, 4, 6, 10, 12, 24].map(n => (
                      <button key={n} type="button" onClick={() => setNParcelas(n)}
                        style={{
                          padding: '0.375rem 0.75rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
                          border: '1px solid', cursor: 'pointer', transition: 'all 0.15s',
                          background: nParcelas === n ? 'rgba(89,106,255,0.2)' : 'transparent',
                          borderColor: nParcelas === n ? 'rgba(89,106,255,0.5)' : 'var(--border-subtle)',
                          color: nParcelas === n ? 'rgb(89,106,255)' : 'var(--text-muted)',
                        }}>
                        {n}x
                      </button>
                    ))}
                  </div>
                  {form.amount && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
                      {nParcelas}x de{' '}
                      <strong style={{ color: 'rgb(89,106,255)' }}>
                        {formatCurrency(Math.round((parseFloat(form.amount.replace(',', '.')) / nParcelas) * 100) / 100)}
                      </strong>
                      {' '}· Parcelas serão criadas como <em>Pendentes</em>
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ─── Evento Presencial ─────────────────────────────────── */}
          <div>
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CalendarDays size={12} />
              Evento Presencial Vinculado
              <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                (opcional)
              </span>
            </label>

            <select className="select" value={form.event_id}
              onChange={e => setForm(f => ({ ...f, event_id: e.target.value }))}>
              <option value="">— Sem vínculo com evento —</option>
              {mockEvents.map(ev => (
                <option key={ev.id} value={ev.id}>
                  📅 {ev.name} · {ev.city} · {new Date(ev.date).toLocaleDateString('pt-BR')}
                </option>
              ))}
            </select>

            {selectedEvent && (
              <div style={{
                marginTop: '0.5rem', padding: '0.75rem', borderRadius: 10,
                background: 'rgba(89,106,255,0.08)', border: '1px solid rgba(89,106,255,0.2)',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: 'rgba(89,106,255,0.15)', border: '1px solid rgba(89,106,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', flexShrink: 0,
                }}>
                  📅
                </div>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {selectedEvent.name}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgb(89,106,255)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <MapPin size={10} /> {selectedEvent.city}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(selectedEvent.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                </div>
                <button className="btn-icon" onClick={() => setForm(f => ({ ...f, event_id: '' }))}
                  style={{ marginLeft: 'auto' }} title="Remover vínculo">
                  <X size={14} />
                </button>
              </div>
            )}
          </div>

          {/* ─── Centro de Custo / Turma ───────────────────────────── */}
          <div>
            <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              🏷️ Centro de Custo / Turma
              <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                (opcional)
              </span>
            </label>
            <select className="select" value={form.centro_custo_id}
              onChange={e => setForm(f => ({ ...f, centro_custo_id: e.target.value }))}>
              <option value="">— Sem vínculo com turma —</option>
              {mockLinhasProduto.map(lp => {
                const turmas = mockCentrosCusto.filter(c => c.linha_produto_id === lp.id)
                if (turmas.length === 0) return null
                return (
                  <optgroup key={lp.id} label={`${lp.icone} ${lp.nome}`}>
                    {turmas.map(cc => (
                      <option key={cc.id} value={cc.id}>{cc.nome}{cc.cidade ? ` · ${cc.cidade}` : ''}</option>
                    ))}
                  </optgroup>
                )
              })}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="input-label">Observações</label>
            <textarea className="input" rows={2} placeholder="Observações opcionais..."
              value={form.notes}
              onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              style={{ resize: 'none' }} />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {transaction ? 'Salvar Alterações' : 'Salvar Lançamento'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Lancamentos() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'pending'>('all')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [eventFilter, setEventFilter] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return transactions.filter(tx => {
      if (search && !tx.description.toLowerCase().includes(search.toLowerCase()) &&
          !tx.category_name.toLowerCase().includes(search.toLowerCase())) return false
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false
      if (statusFilter !== 'all' && tx.status !== statusFilter) return false
      if (categoryFilter && tx.category_id !== categoryFilter) return false
      if (eventFilter === '__linked' && !tx.event_id) return false
      if (eventFilter && eventFilter !== '__linked' && tx.event_id !== eventFilter) return false
      return true
    })
  }, [transactions, search, typeFilter, statusFilter, categoryFilter, eventFilter])

  const totalIncome  = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)

  function handleSave(tx: Transaction | Transaction[]) {
    if (Array.isArray(tx)) {
      setTransactions(prev => [...tx, ...prev])
    } else {
      setTransactions(prev => {
        const exists = prev.find(t => t.id === tx.id)
        return exists
          ? prev.map(t => t.id === tx.id ? tx : t)
          : [tx, ...prev]
      })
    }
  }

  function handleDelete(id: string) {
    setTransactions(prev => prev.filter(t => t.id !== id))
    setConfirmDelete(null)
  }

  function closeModal() {
    setShowModal(false)
    setEditingTransaction(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {(showModal || editingTransaction) && (
        <LancamentoModal
          transaction={editingTransaction ?? undefined}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {[
          { label: 'Entradas filtradas',  value: totalIncome,             color: '#4ADE80', Icon: ArrowUpRight   },
          { label: 'Saídas filtradas',    value: totalExpense,            color: '#F87171', Icon: ArrowDownRight },
          { label: 'Saldo parcial',       value: totalIncome - totalExpense,
            color: (totalIncome - totalExpense) >= 0 ? '#4ADE80' : '#F87171', Icon: BalanceIcon },
        ].map(({ label, value, color, Icon }) => (
          <div key={label} className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 34, height: 34, borderRadius: 8,
              background: `${color}15`, border: `1px solid ${color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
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

      {/* Toolbar */}
      <div className="card" style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Search */}
          <div className="search-input" style={{ flex: 1, minWidth: 180 }}>
            <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input placeholder="Buscar lançamento..." value={search}
              onChange={e => setSearch(e.target.value)} style={{ width: '100%' }} />
          </div>

          {/* Type filter */}
          <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 4 }}>
            {([['all', 'Todos'], ['income', 'Receitas'], ['expense', 'Despesas']] as const).map(([v, l]) => (
              <button key={v} onClick={() => setTypeFilter(v)}
                style={{
                  padding: '0.375rem 0.75rem', borderRadius: 6, fontSize: '0.8125rem',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                  background: typeFilter === v
                    ? (v === 'income' ? 'rgba(34,197,94,0.15)' : v === 'expense' ? 'rgba(239,68,68,0.15)' : 'rgba(89,106,255,0.15)')
                    : 'transparent',
                  color: typeFilter === v
                    ? (v === 'income' ? '#4ADE80' : v === 'expense' ? '#F87171' : 'rgb(89,106,255)')
                    : 'var(--text-muted)',
                }}>{l}</button>
            ))}
          </div>

          {/* Status */}
          <select className="select" style={{ width: 'auto', padding: '0.375rem 0.75rem', fontSize: '0.8125rem' }}
            value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}>
            <option value="all">Todos os status</option>
            <option value="confirmed">Confirmado</option>
            <option value="pending">Pendente</option>
          </select>

          {/* Category */}
          <select className="select" style={{ width: 'auto', padding: '0.375rem 0.75rem', fontSize: '0.8125rem' }}
            value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="">Todas as categorias</option>
            {mockCategories.map(c => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </select>

          {/* Event filter */}
          <select className="select" style={{ width: 'auto', padding: '0.375rem 0.75rem', fontSize: '0.8125rem' }}
            value={eventFilter} onChange={e => setEventFilter(e.target.value)}>
            <option value="">Todos os eventos</option>
            <option value="__linked">📅 Com evento vinculado</option>
            {mockEvents.map(ev => (
              <option key={ev.id} value={ev.id}>📅 {ev.name}</option>
            ))}
          </select>

          {/* Add */}
          <button className="btn-primary btn-sm" onClick={() => setShowModal(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <Plus size={14} /> Novo Lançamento
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" style={{ minWidth: 860 }}>
            <thead>
              <tr>
                <th>Data</th>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Evento</th>
                <th>Conta</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Valor</th>
                <th style={{ textAlign: 'center', width: 80 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    <Filter size={24} style={{ margin: '0 auto 8px', opacity: 0.4, display: 'block' }} />
                    Nenhum lançamento encontrado
                  </td>
                </tr>
              ) : filtered.map((tx) => (
                <tr key={tx.id}>
                  <td style={{ fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                    {new Date(tx.date).toLocaleDateString('pt-BR')}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
                        background: tx.type === 'income' ? '#4ADE80' : '#F87171',
                      }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                        {tx.description}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: tx.category_color, flexShrink: 0 }} />
                      <span style={{ fontSize: '0.8125rem' }}>{tx.category_name}</span>
                    </div>
                  </td>

                  {/* Coluna Evento */}
                  <td>
                    {tx.event_id ? (
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        padding: '3px 8px', borderRadius: 6,
                        background: 'rgba(89,106,255,0.1)', border: '1px solid rgba(89,106,255,0.2)',
                        maxWidth: 180,
                      }}>
                        <CalendarDays size={11} style={{ color: 'rgb(89,106,255)', flexShrink: 0 }} />
                        <span style={{
                          fontSize: '0.75rem', color: 'rgb(89,106,255)',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }} title={`${tx.event_name} · ${tx.event_city}`}>
                          {tx.event_name}
                        </span>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>—</span>
                    )}
                  </td>

                  <td style={{ fontSize: '0.8125rem' }}>{tx.bank_account_name}</td>
                  <td>
                    <span className={`badge ${tx.status === 'confirmed' ? 'badge-success' : 'badge-warning'}`}>
                      {tx.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span style={{
                      fontSize: '0.9375rem', fontWeight: 700,
                      color: tx.type === 'income' ? '#4ADE80' : '#F87171',
                    }}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </td>

                  {/* Ações */}
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                      {confirmDelete === tx.id ? (
                        <>
                          <button className="btn-icon" title="Cancelar" onClick={() => setConfirmDelete(null)}>
                            <X size={13} />
                          </button>
                          <button className="btn-icon" title="Confirmar exclusão"
                            style={{ color: '#EF4444' }}
                            onClick={() => handleDelete(tx.id)}>
                            <Check size={13} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="btn-icon" title="Editar"
                            onClick={() => setEditingTransaction(tx)}>
                            <Pencil size={13} />
                          </button>
                          <button className="btn-icon" title="Remover"
                            style={{ color: 'var(--text-muted)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                            onClick={() => setConfirmDelete(tx.id)}>
                            <Trash2 size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '0.75rem 1rem', borderTop: '1px solid var(--border-subtle)',
          }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              {filtered.length} lançamento{filtered.length !== 1 ? 's' : ''}
              {filtered.some(t => t.event_id) && (
                <span style={{ marginLeft: 8, color: 'rgb(89,106,255)' }}>
                  · {filtered.filter(t => t.event_id).length} vinculado{filtered.filter(t => t.event_id).length !== 1 ? 's' : ''} a evento
                </span>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Icon helpers ─────────────────────────────────────────────────────────────
function BalanceIcon({ size, style }: { size: number; style: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4"  />
      <line x1="6"  y1="20" x2="6"  y2="14" />
    </svg>
  )
}
