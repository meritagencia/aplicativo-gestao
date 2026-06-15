import { useState } from 'react'
import { Plus, Pencil, X, Check, Building2, Trash2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockAccounts, type BankAccount } from '../data'

const BANK_COLORS = [
  'rgb(89,106,255)', '#22C55E', '#A78BFA', '#F59E0B', '#EF4444', '#38BDF8',
]

function AccountModal({ account, onClose, onSave }: {
  account?: BankAccount
  onClose: () => void
  onSave: (a: BankAccount) => void
}) {
  const [form, setForm] = useState({
    name:      account?.name      ?? '',
    bank_name: account?.bank_name ?? '',
    balance:   account ? String(account.balance) : '',
    color:     account?.color     ?? BANK_COLORS[0],
    is_active: account?.is_active ?? true,
  })

  function handleSave() {
    if (!form.name || !form.bank_name || !form.balance) return
    onSave({
      id:        account?.id ?? `acc_${Date.now()}`,
      name:      form.name,
      bank_name: form.bank_name,
      balance:   parseFloat(form.balance.replace(',', '.')),
      color:     form.color,
      is_active: form.is_active,
    })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 440, padding: '2rem', background: 'var(--bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {account ? 'Editar Conta' : 'Nova Conta Bancária'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="input-label">Nome da Conta *</label>
            <input className="input" placeholder="Ex: Conta Principal"
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <label className="input-label">Banco *</label>
            <input className="input" placeholder="Ex: Bradesco, Itaú, Nubank..."
              value={form.bank_name} onChange={e => setForm(f => ({ ...f, bank_name: e.target.value }))} />
          </div>
          <div>
            <label className="input-label">Saldo Atual (R$) *</label>
            <input className="input" type="number" placeholder="0,00"
              value={form.balance} onChange={e => setForm(f => ({ ...f, balance: e.target.value }))} />
          </div>

          {/* Color picker */}
          <div>
            <label className="input-label">Cor de identificação</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 4 }}>
              {BANK_COLORS.map(color => (
                <button key={color} onClick={() => setForm(f => ({ ...f, color }))}
                  style={{
                    width: 28, height: 28, borderRadius: '50%', border: 'none', cursor: 'pointer',
                    background: color, outline: form.color === color ? `2px solid white` : 'none',
                    outlineOffset: 2, transition: 'all 0.15s ease',
                  }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {account ? 'Salvar alterações' : 'Criar Conta'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ContasBancarias() {
  const [accounts, setAccounts] = useState<BankAccount[]>(mockAccounts)
  const [modal, setModal] = useState<{ open: boolean; account?: BankAccount }>({ open: false })
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  function handleDelete(id: string) {
    setAccounts(prev => prev.filter(a => a.id !== id))
    setConfirmDelete(null)
  }

  const totalBalance = accounts.filter(a => a.is_active).reduce((s, a) => s + a.balance, 0)

  function handleSave(acc: BankAccount) {
    setAccounts(prev => {
      const exists = prev.find(a => a.id === acc.id)
      return exists ? prev.map(a => a.id === acc.id ? acc : a) : [acc, ...prev]
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {modal.open && (
        <AccountModal
          account={modal.account}
          onClose={() => setModal({ open: false })}
          onSave={handleSave}
        />
      )}

      {/* Header action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Saldo total consolidado:&nbsp;
            <span style={{ color: 'rgb(89,106,255)', fontWeight: 700 }}>{formatCurrency(totalBalance)}</span>
          </p>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setModal({ open: true })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Nova Conta
        </button>
      </div>

      {/* Accounts grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {accounts.map((acc) => (
          <div key={acc.id} className="card-electric" style={{ opacity: acc.is_active ? 1 : 0.5 }}>
            <div className="card-electric-inner" style={{ padding: '1.5rem' }}>
              {/* Account header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${acc.color}15`, border: `1px solid ${acc.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Building2 size={20} style={{ color: acc.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>{acc.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{acc.bank_name}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {confirmDelete === acc.id ? (
                    <>
                      <button className="btn-icon" title="Cancelar" onClick={() => setConfirmDelete(null)}>
                        <X size={14} />
                      </button>
                      <button className="btn-icon" title="Confirmar exclusão"
                        style={{ color: '#EF4444' }}
                        onClick={() => handleDelete(acc.id)}>
                        <Check size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn-icon" onClick={() => setModal({ open: true, account: acc })}>
                        <Pencil size={14} />
                      </button>
                      <button className="btn-icon" title="Remover conta"
                        style={{ color: 'var(--text-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                        onClick={() => setConfirmDelete(acc.id)}>
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Balance */}
              <div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                  Saldo atual
                </div>
                <div style={{
                  fontSize: '1.75rem', fontWeight: 300,
                  fontFamily: 'Bricolage Grotesque, sans-serif',
                  letterSpacing: '-0.02em', color: acc.color,
                }}>
                  {formatCurrency(acc.balance)}
                </div>
              </div>

              {/* Status */}
              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`badge ${acc.is_active ? 'badge-success' : 'badge-neutral'}`}>
                  {acc.is_active ? 'Ativa' : 'Inativa'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: acc.color, boxShadow: `0 0 6px ${acc.color}` }} />
                  <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                    {((acc.balance / totalBalance) * 100).toFixed(1)}% do total
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add new card */}
        <button onClick={() => setModal({ open: true })}
          style={{
            minHeight: 160, borderRadius: 16, border: '2px dashed var(--border-subtle)',
            background: 'transparent', cursor: 'pointer', transition: 'all 0.2s ease',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 8, color: 'var(--text-muted)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(89,106,255,0.4)'
            ;(e.currentTarget as HTMLElement).style.color = 'rgb(89,106,255)'
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
            ;(e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'
          }}>
          <Plus size={24} />
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Adicionar conta</span>
        </button>
      </div>
    </div>
  )
}
