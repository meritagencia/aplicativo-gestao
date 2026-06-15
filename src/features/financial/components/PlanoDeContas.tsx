import { useState } from 'react'
import { ChevronRight, ChevronDown, Plus, Pencil, Trash2, X, Check, BookOpen } from 'lucide-react'
import { mockPlanoContas, type PlanoConta, type PlanoContaType } from '../data'

function PlanoContaModal({ conta, parentPreset, allContas, onClose, onSave }: {
  conta?: PlanoConta
  parentPreset?: PlanoConta
  allContas: PlanoConta[]
  onClose: () => void
  onSave: (pc: PlanoConta) => void
}) {
  const [form, setForm] = useState({
    codigo:    conta?.codigo    ?? '',
    nome:      conta?.nome      ?? '',
    tipo:      (conta?.tipo     ?? parentPreset?.tipo ?? 'receita') as PlanoContaType,
    nivel:     conta?.nivel     ?? (parentPreset ? parentPreset.nivel + 1 : 1),
    parent_id: conta?.parent_id ?? (parentPreset?.id ?? null) as string | null,
    is_leaf:   conta?.is_leaf   ?? true,
  })

  function handleSave() {
    if (!form.codigo.trim() || !form.nome.trim()) return
    onSave({ id: conta?.id ?? `pc_${Date.now()}`, ...form })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 460, padding: '2rem', background: 'var(--bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {conta ? 'Editar Conta' : 'Nova Conta'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Tipo */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4 }}>
            {(['receita', 'despesa'] as const).map(v => {
              const color = v === 'receita' ? '#22C55E' : '#EF4444'
              return (
                <button key={v} onClick={() => setForm(f => ({ ...f, tipo: v }))}
                  style={{
                    padding: '0.5rem', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
                    border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                    background: form.tipo === v ? `${color}18` : 'transparent',
                    color: form.tipo === v ? color : 'var(--text-muted)',
                    outline: form.tipo === v ? `1px solid ${color}40` : 'none',
                  }}>
                  {v === 'receita' ? 'Receita' : 'Despesa'}
                </button>
              )
            })}
          </div>

          {/* Conta pai */}
          <div>
            <label className="input-label">Conta pai</label>
            <select className="input" value={form.parent_id ?? ''}
              onChange={e => {
                const parentNode = allContas.find(c => c.id === e.target.value)
                setForm(f => ({
                  ...f,
                  parent_id: e.target.value || null,
                  nivel: parentNode ? parentNode.nivel + 1 : 1,
                }))
              }}>
              <option value="">— Raiz (sem pai) —</option>
              {allContas.filter(c => !c.is_leaf).sort((a, b) => a.codigo.localeCompare(b.codigo)).map(c => (
                <option key={c.id} value={c.id}>{c.codigo} — {c.nome}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Código *</label>
              <input className="input" placeholder="Ex: 1.1.3"
                value={form.codigo} onChange={e => setForm(f => ({ ...f, codigo: e.target.value }))} />
            </div>
            <div>
              <label className="input-label">Nome *</label>
              <input className="input" placeholder="Ex: Mentorias e Coaching"
                value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} />
            </div>
          </div>

          {/* Analítica toggle */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: 8,
          }}>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Conta analítica (folha)
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Pode receber lançamentos diretamente
              </div>
            </div>
            <button onClick={() => setForm(f => ({ ...f, is_leaf: !f.is_leaf }))}
              style={{
                width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                padding: 2, position: 'relative', flexShrink: 0, transition: 'background 0.2s',
                background: form.is_leaf ? 'rgb(89,106,255)' : 'rgba(255,255,255,0.15)',
              }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%', background: '#fff',
                position: 'absolute', top: 2, transition: 'left 0.2s',
                left: form.is_leaf ? 22 : 2,
              }} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {conta ? 'Salvar' : 'Criar Conta'}
          </button>
        </div>
      </div>
    </div>
  )
}

function TreeNode({ node, allNodes, onEdit, onDelete, onAddChild }: {
  node: PlanoConta
  allNodes: PlanoConta[]
  onEdit: (pc: PlanoConta) => void
  onDelete: (id: string) => void
  onAddChild: (parent: PlanoConta) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const [confirmDel, setConfirmDel] = useState(false)
  const [hovered, setHovered] = useState(false)

  const children = allNodes.filter(n => n.parent_id === node.id).sort((a, b) => a.codigo.localeCompare(b.codigo))
  const typeColor = node.tipo === 'receita' ? '#22C55E' : '#EF4444'
  const indent    = (node.nivel - 1) * 1.25
  const isRoot    = node.nivel === 1

  return (
    <div>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setConfirmDel(false) }}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: `0.4rem 0.75rem`,
          paddingLeft: `${0.75 + indent}rem`,
          borderRadius: 6,
          background: hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
          transition: 'background 0.15s',
          minHeight: 34,
        }}>

        {/* Chevron */}
        <div style={{ width: 16, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {!node.is_leaf ? (
            <button onClick={() => setExpanded(e => !e)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
              {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            </button>
          ) : null}
        </div>

        {/* Color dot */}
        <div style={{
          width: 7, height: 7, borderRadius: '50%', background: typeColor,
          flexShrink: 0, boxShadow: `0 0 5px ${typeColor}50`,
        }} />

        {/* Code badge */}
        <span style={{
          fontSize: '0.6875rem', fontWeight: 700, color: typeColor,
          background: `${typeColor}15`, border: `1px solid ${typeColor}25`,
          borderRadius: 4, padding: '1px 5px', fontFamily: 'monospace', flexShrink: 0,
        }}>{node.codigo}</span>

        {/* Name */}
        <span style={{
          fontSize: isRoot ? '0.8125rem' : '0.875rem',
          fontWeight: isRoot ? 700 : node.nivel === 2 ? 600 : 400,
          color: isRoot ? 'var(--text-primary)' : 'var(--text-secondary)',
          flex: 1,
          letterSpacing: isRoot ? '0.04em' : undefined,
        }}>
          {isRoot ? node.nome.toUpperCase() : node.nome}
        </span>

        {/* Analítica badge */}
        {node.is_leaf && (
          <span style={{
            fontSize: '0.6875rem', color: 'rgba(89,106,255,0.6)',
            background: 'rgba(89,106,255,0.08)', borderRadius: 4, padding: '1px 5px', flexShrink: 0,
          }}>analítica</span>
        )}

        {/* Actions — visíveis no hover */}
        {hovered && (
          <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
            {!node.is_leaf && (
              <button className="btn-icon" style={{ padding: '3px 5px' }}
                title="Adicionar subconta"
                onClick={e => { e.stopPropagation(); onAddChild(node) }}>
                <Plus size={11} />
              </button>
            )}
            <button className="btn-icon" style={{ padding: '3px 5px' }}
              title="Editar"
              onClick={e => { e.stopPropagation(); onEdit(node) }}>
              <Pencil size={11} />
            </button>
            {confirmDel ? (
              <>
                <button className="btn-icon" style={{ padding: '3px 5px' }}
                  onClick={e => { e.stopPropagation(); setConfirmDel(false) }}>
                  <X size={11} />
                </button>
                <button className="btn-icon" style={{ padding: '3px 5px', color: '#EF4444' }}
                  onClick={e => { e.stopPropagation(); onDelete(node.id) }}>
                  <Check size={11} />
                </button>
              </>
            ) : (
              <button className="btn-icon" style={{ padding: '3px 5px' }}
                title="Excluir"
                onClick={e => { e.stopPropagation(); setConfirmDel(true) }}>
                <Trash2 size={11} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filhos */}
      {expanded && children.map(child => (
        <TreeNode key={child.id} node={child} allNodes={allNodes}
          onEdit={onEdit} onDelete={onDelete} onAddChild={onAddChild} />
      ))}
    </div>
  )
}

export default function PlanoDeContas() {
  const [contas, setContas] = useState<PlanoConta[]>(mockPlanoContas)
  const [modal, setModal] = useState<{ open: boolean; conta?: PlanoConta; parentPreset?: PlanoConta }>({ open: false })

  const roots        = contas.filter(c => c.parent_id === null).sort((a, b) => a.codigo.localeCompare(b.codigo))
  const leafCount    = contas.filter(c => c.is_leaf).length
  const receitaCount = contas.filter(c => c.tipo === 'receita').length
  const despesaCount = contas.filter(c => c.tipo === 'despesa').length

  function handleSave(pc: PlanoConta) {
    setContas(prev => {
      const exists = prev.find(c => c.id === pc.id)
      return exists ? prev.map(c => c.id === pc.id ? pc : c) : [...prev, pc]
    })
  }

  function handleDelete(id: string) {
    // Remove o nó e todos os descendentes
    const toDelete = new Set<string>([id])
    let changed = true
    while (changed) {
      changed = false
      contas.forEach(c => {
        if (c.parent_id && toDelete.has(c.parent_id) && !toDelete.has(c.id)) {
          toDelete.add(c.id); changed = true
        }
      })
    }
    setContas(prev => prev.filter(c => !toDelete.has(c.id)))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {modal.open && (
        <PlanoContaModal
          conta={modal.conta}
          parentPreset={modal.parentPreset}
          allContas={contas}
          onClose={() => setModal({ open: false })}
          onSave={handleSave}
        />
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {[
          { label: 'Total de Contas',   value: contas.length,  color: 'rgb(89,106,255)' },
          { label: 'Contas Receita',    value: receitaCount,   color: '#22C55E'          },
          { label: 'Contas Despesa',    value: despesaCount,   color: '#EF4444'          },
        ].map(({ label, value, color }) => (
          <div key={label} className="card" style={{ padding: '1rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 300, color, letterSpacing: '-0.02em' }}>{value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BookOpen size={15} style={{ color: 'rgb(89,106,255)' }} />
          <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>Estrutura do Plano</span>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>— {leafCount} contas analíticas</span>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setModal({ open: true })}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={14} /> Nova Conta
        </button>
      </div>

      {/* Árvore */}
      <div className="card" style={{ padding: '0.75rem 0.5rem' }}>
        {roots.map(root => (
          <TreeNode key={root.id} node={root} allNodes={contas}
            onEdit={conta => setModal({ open: true, conta })}
            onDelete={handleDelete}
            onAddChild={parent => setModal({ open: true, parentPreset: parent })}
          />
        ))}
      </div>
    </div>
  )
}
