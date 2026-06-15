import { useState } from 'react'
import { Plus, X, Check } from 'lucide-react'
import { mockCategories, mockPlanoContas, type Category, type TransactionType } from '../data'

function CategoryModal({ cat, onClose, onSave }: {
  cat?: Category; onClose: () => void; onSave: (c: Category) => void
}) {
  const [form, setForm] = useState({
    name:           cat?.name           ?? '',
    type:           cat?.type           ?? 'income' as TransactionType,
    color:          cat?.color          ?? '#596AFF',
    icon:           cat?.icon           ?? '📌',
    plano_conta_id: cat?.plano_conta_id ?? '',
  })

  const ICONS = ['🎓','💻','🧠','🤝','🔑','📢','🏨','🏛️','🍽️','👥','⚙️','📣','📚','💰','🏦','📊','🎯','🚀','📋','🔧']

  function handleSave() {
    if (!form.name) return
    onSave({ id: cat?.id ?? `cat_${Date.now()}`, ...form })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 420, padding: '2rem', background: 'var(--bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {cat ? 'Editar Categoria' : 'Nova Categoria'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Type */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4,
          }}>
            {([['income', 'Receita', '#22C55E'], ['expense', 'Despesa', '#EF4444']] as const).map(([val, label, color]) => (
              <button key={val} onClick={() => setForm(f => ({ ...f, type: val }))}
                style={{
                  padding: '0.5rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                  background: form.type === val ? `${color}18` : 'transparent',
                  color: form.type === val ? color : 'var(--text-muted)',
                  outline: form.type === val ? `1px solid ${color}40` : 'none',
                }}>{label}</button>
            ))}
          </div>

          <div>
            <label className="input-label">Nome *</label>
            <input className="input" placeholder="Ex: Cursos Presenciais"
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>

          {/* Conta contábil */}
          <div>
            <label className="input-label">Conta contábil (Plano de Contas)</label>
            <select className="input" value={form.plano_conta_id}
              onChange={e => setForm(f => ({ ...f, plano_conta_id: e.target.value }))}>
              <option value="">— Não vinculada —</option>
              {mockPlanoContas
                .filter(pc => pc.is_leaf && (form.type === 'income' ? pc.tipo === 'receita' : pc.tipo === 'despesa'))
                .sort((a, b) => a.codigo.localeCompare(b.codigo))
                .map(pc => (
                  <option key={pc.id} value={pc.id}>{pc.codigo} — {pc.nome}</option>
                ))}
            </select>
          </div>

          {/* Color */}
          <div>
            <label className="input-label">Cor</label>
            <input type="color" value={form.color}
              onChange={e => setForm(f => ({ ...f, color: e.target.value }))}
              style={{
                width: '100%', height: 40, borderRadius: 8, border: '1px solid var(--border-standard)',
                background: 'var(--bg-base)', cursor: 'pointer', padding: '2px',
              }} />
          </div>

          {/* Icon picker */}
          <div>
            <label className="input-label">Ícone</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              {ICONS.map(icon => (
                <button key={icon} onClick={() => setForm(f => ({ ...f, icon }))}
                  style={{
                    width: 36, height: 36, borderRadius: 8, border: '1px solid',
                    cursor: 'pointer', fontSize: '1rem', transition: 'all 0.15s ease',
                    background: form.icon === icon ? 'rgba(89,106,255,0.15)' : 'rgba(255,255,255,0.04)',
                    borderColor: form.icon === icon ? 'rgba(89,106,255,0.4)' : 'var(--border-subtle)',
                  }}>{icon}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {cat ? 'Salvar' : 'Criar Categoria'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Categorias() {
  const [categories, setCategories] = useState<Category[]>(mockCategories)
  const [modal, setModal] = useState<{ open: boolean; cat?: Category }>({ open: false })
  const [activeType, setActiveType] = useState<'all' | 'income' | 'expense'>('all')

  const incomes  = categories.filter(c => c.type === 'income')
  const expenses = categories.filter(c => c.type === 'expense')
  const filtered = activeType === 'all' ? categories : categories.filter(c => c.type === activeType)

  function handleSave(cat: Category) {
    setCategories(prev => {
      const exists = prev.find(c => c.id === cat.id)
      return exists ? prev.map(c => c.id === cat.id ? cat : c) : [...prev, cat]
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {modal.open && (
        <CategoryModal cat={modal.cat} onClose={() => setModal({ open: false })} onSave={handleSave} />
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {[
          { label: 'Total de Categorias', value: categories.length, color: 'rgb(89,106,255)' },
          { label: 'Categorias de Receita', value: incomes.length, color: '#22C55E' },
          { label: 'Categorias de Despesa', value: expenses.length, color: '#EF4444' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ padding: '1rem', textAlign: 'center' }}>
            <div style={{
              fontSize: '2rem', fontFamily: 'Bricolage Grotesque, sans-serif',
              fontWeight: 300, color, letterSpacing: '-0.02em',
            }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 4 }}>
          {([['all', 'Todas'], ['income', 'Receita'], ['expense', 'Despesa']] as const).map(([v, l]) => (
            <button key={v} onClick={() => setActiveType(v)}
              style={{
                padding: '0.375rem 0.875rem', borderRadius: 6, fontSize: '0.8125rem',
                border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                background: activeType === v ? 'rgba(89,106,255,0.15)' : 'transparent',
                color: activeType === v ? 'rgb(89,106,255)' : 'var(--text-muted)',
              }}>{l}</button>
          ))}
        </div>
        <button className="btn-primary btn-sm" onClick={() => setModal({ open: true })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Nova Categoria
        </button>
      </div>

      {/* Categories grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
        {filtered.map((cat) => (
          <div key={cat.id} className="card"
            style={{ padding: '1.125rem', cursor: 'pointer' }}
            onClick={() => setModal({ open: true, cat })}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: `${cat.color}15`, border: `1px solid ${cat.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.25rem', flexShrink: 0,
              }}>
                {cat.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)',
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {cat.name}
                </div>
                <span className={`badge ${cat.type === 'income' ? 'badge-success' : 'badge-danger'}`}
                  style={{ marginTop: 4 }}>
                  {cat.type === 'income' ? 'Receita' : 'Despesa'}
                </span>
              </div>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color, flexShrink: 0,
                boxShadow: `0 0 6px ${cat.color}80` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
