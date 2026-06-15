import { useState } from 'react'
import { Plus, X, Check, ChevronDown, ChevronRight, MapPin, Calendar, Pencil, Trash2, BarChart3 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import {
  mockLinhasProduto, mockCentrosCusto, mockTurmaResumos,
  type LinhaProduto, type CentroCusto, type CentroCustoTipo, type TurmaResumo,
} from '../data'

// ─── Modal: Linha de Produto ──────────────────────────────────────────────────
function LinhaModal({ item, onClose, onSave }: {
  item?: LinhaProduto; onClose: () => void; onSave: (l: LinhaProduto) => void
}) {
  const [form, setForm] = useState({
    nome:      item?.nome      ?? '',
    descricao: item?.descricao ?? '',
    cor:       item?.cor       ?? '#596AFF',
    icone:     item?.icone     ?? '📊',
  })
  const ICONS = ['📊','🤖','📣','🎓','💻','🧠','🤝','💰','📈','🏆','🚀','⚡','🎯','🔑','✨','💡','🌐','📱','🎪','🏅']

  function handleSave() {
    if (!form.nome) return
    onSave({ id: item?.id ?? `lp_${Date.now()}`, ...form, is_ativo: item?.is_ativo ?? true })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 440, padding: '2rem', background: 'var(--bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {item ? 'Editar Linha de Produto' : 'Nova Linha de Produto'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="input-label">Nome *</label>
            <input className="input" placeholder="Ex: Excel / BI"
              value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} />
          </div>
          <div>
            <label className="input-label">Descrição</label>
            <input className="input" placeholder="Breve descrição da linha"
              value={form.descricao} onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))} />
          </div>
          <div>
            <label className="input-label">Cor</label>
            <input type="color" value={form.cor}
              onChange={e => setForm(f => ({ ...f, cor: e.target.value }))}
              style={{ width: '100%', height: 40, borderRadius: 8, border: '1px solid var(--border-standard)',
                background: 'var(--bg-base)', cursor: 'pointer', padding: '2px' }} />
          </div>
          <div>
            <label className="input-label">Ícone</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              {ICONS.map(icon => (
                <button key={icon} onClick={() => setForm(f => ({ ...f, icone: icon }))}
                  style={{
                    width: 36, height: 36, borderRadius: 8, border: '1px solid',
                    cursor: 'pointer', fontSize: '1rem', transition: 'all 0.15s ease',
                    background: form.icone === icon ? 'rgba(89,106,255,0.15)' : 'rgba(255,255,255,0.04)',
                    borderColor: form.icone === icon ? 'rgba(89,106,255,0.4)' : 'var(--border-subtle)',
                  }}>{icon}</button>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {item ? 'Salvar' : 'Criar Linha'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Modal: Turma / Centro de Custo ──────────────────────────────────────────
const TIPO_LABELS: Record<CentroCustoTipo, string> = {
  turma: 'Turma Presencial', online: 'Turma Online',
  contrato: 'Contrato / Projeto', projeto: 'Projeto Interno',
}

function TurmaModal({ item, linhaId, linhas, onClose, onSave }: {
  item?: CentroCusto; linhaId?: string; linhas: LinhaProduto[]
  onClose: () => void; onSave: (c: CentroCusto) => void
}) {
  const [form, setForm] = useState({
    nome:             item?.nome             ?? '',
    tipo:             item?.tipo             ?? 'turma' as CentroCustoTipo,
    linha_produto_id: item?.linha_produto_id ?? linhaId ?? linhas[0]?.id ?? '',
    cidade:           item?.cidade           ?? '',
    data_inicio:      item?.data_inicio      ?? '',
    data_fim:         item?.data_fim         ?? '',
  })

  function handleSave() {
    if (!form.nome || !form.linha_produto_id) return
    onSave({
      id: item?.id ?? `cc_${Date.now()}`,
      ...form,
      cidade:      form.cidade      || undefined,
      data_inicio: form.data_inicio || undefined,
      data_fim:    form.data_fim    || undefined,
      is_ativo:    item?.is_ativo ?? true,
    })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card animate-scale-in" style={{ width: '100%', maxWidth: 480, padding: '2rem', background: 'var(--bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            {item ? 'Editar Turma / Evento' : 'Nova Turma / Evento'}
          </h3>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="input-label">Nome *</label>
            <input className="input" placeholder="Ex: Imersão IA SP — Jun/26"
              value={form.nome} onChange={e => setForm(f => ({ ...f, nome: e.target.value }))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Linha de Produto *</label>
              <select className="input" value={form.linha_produto_id}
                onChange={e => setForm(f => ({ ...f, linha_produto_id: e.target.value }))}>
                {linhas.map(l => (
                  <option key={l.id} value={l.id}>{l.icone} {l.nome}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="input-label">Tipo</label>
              <select className="input" value={form.tipo}
                onChange={e => setForm(f => ({ ...f, tipo: e.target.value as CentroCustoTipo }))}>
                {(Object.entries(TIPO_LABELS) as [CentroCustoTipo, string][]).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
          </div>
          {form.tipo === 'turma' && (
            <div>
              <label className="input-label">Cidade</label>
              <input className="input" placeholder="Ex: São Paulo"
                value={form.cidade} onChange={e => setForm(f => ({ ...f, cidade: e.target.value }))} />
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label className="input-label">Data de Início</label>
              <input className="input" type="date"
                value={form.data_inicio} onChange={e => setForm(f => ({ ...f, data_inicio: e.target.value }))} />
            </div>
            <div>
              <label className="input-label">Data de Fim</label>
              <input className="input" type="date"
                value={form.data_fim} onChange={e => setForm(f => ({ ...f, data_fim: e.target.value }))} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
          <button className="btn-secondary btn-sm" onClick={onClose}>Cancelar</button>
          <button className="btn-primary btn-sm" onClick={handleSave}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Check size={14} /> {item ? 'Salvar' : 'Criar Turma'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const TIPO_BADGE: Record<CentroCustoTipo, { label: string; color: string }> = {
  turma:    { label: 'Presencial', color: 'rgb(89,106,255)' },
  online:   { label: 'Online',     color: '#22C55E'         },
  contrato: { label: 'Contrato',   color: '#F97316'         },
  projeto:  { label: 'Projeto',    color: '#A78BFA'         },
}

export default function Produtos() {
  const [linhas, setLinhas] = useState<LinhaProduto[]>(mockLinhasProduto)
  const [centros, setCentros] = useState<CentroCusto[]>(mockCentrosCusto)
  const [resumos] = useState<TurmaResumo[]>(mockTurmaResumos)

  const [expandedLinha, setExpandedLinha] = useState<string | null>(null)
  const [linhaModal, setLinhaModal] = useState<{ open: boolean; item?: LinhaProduto }>({ open: false })
  const [turmaModal, setTurmaModal] = useState<{ open: boolean; item?: CentroCusto; linhaId?: string }>({ open: false })
  const [confirmDel, setConfirmDel] = useState<{ type: 'linha' | 'turma'; id: string } | null>(null)

  // Turmas selecionadas para o comparativo (IDs)
  const [selectedTurmas, setSelectedTurmas] = useState<string[]>([])

  function saveLinha(l: LinhaProduto) {
    setLinhas(prev => {
      const exists = prev.find(x => x.id === l.id)
      return exists ? prev.map(x => x.id === l.id ? l : x) : [...prev, l]
    })
  }

  function saveTurma(c: CentroCusto) {
    setCentros(prev => {
      const exists = prev.find(x => x.id === c.id)
      return exists ? prev.map(x => x.id === c.id ? c : x) : [...prev, c]
    })
  }

  function deleteLinha(id: string) {
    setLinhas(prev => prev.filter(l => l.id !== id))
    const ccIds = centros.filter(c => c.linha_produto_id === id).map(c => c.id)
    setCentros(prev => prev.filter(c => c.linha_produto_id !== id))
    setSelectedTurmas(prev => prev.filter(t => !ccIds.includes(t)))
    setConfirmDel(null)
  }

  function deleteTurma(id: string) {
    setCentros(prev => prev.filter(c => c.id !== id))
    setSelectedTurmas(prev => prev.filter(t => t !== id))
    setConfirmDel(null)
  }

  function toggleTurma(id: string) {
    setSelectedTurmas(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    )
  }

  function toggleLinhaAll(linhaId: string) {
    const ids = centros.filter(c => c.linha_produto_id === linhaId).map(c => c.id)
    const allSelected = ids.every(id => selectedTurmas.includes(id))
    if (allSelected) {
      setSelectedTurmas(prev => prev.filter(t => !ids.includes(t)))
    } else {
      setSelectedTurmas(prev => Array.from(new Set([...prev, ...ids])))
    }
  }

  // Comparativo: turmas selecionadas ordenadas por data
  const resumoMap: Record<string, TurmaResumo> = {}
  resumos.forEach(r => { resumoMap[r.centro_custo_id] = r })

  const turmasComp = centros
    .filter(cc => selectedTurmas.includes(cc.id))
    .sort((a, b) => (a.data_inicio ?? '').localeCompare(b.data_inicio ?? ''))

  const allReceitas = Array.from(new Set(
    turmasComp.flatMap(cc => (resumoMap[cc.id]?.receitas ?? []).map(x => x.nome))
  ))
  const allDespesas = Array.from(new Set(
    turmasComp.flatMap(cc => (resumoMap[cc.id]?.despesas ?? []).map(x => x.nome))
  ))

  const turmaStats = turmasComp.map(cc => {
    const r = resumoMap[cc.id] ?? { receitas: [], despesas: [] }
    const totalIncome  = r.receitas.reduce((s, x) => s + x.valor, 0)
    const totalExpense = r.despesas.reduce((s, x) => s + x.valor, 0)
    const result  = totalIncome - totalExpense
    const margin  = totalIncome > 0 ? (result / totalIncome) * 100 : 0
    return { cc, r, totalIncome, totalExpense, result, margin }
  })

  function getVal(arr: { nome: string; valor: number }[], nome: string) {
    return arr.find(x => x.nome === nome)?.valor ?? 0
  }

  const linhaMap: Record<string, LinhaProduto> = {}
  linhas.forEach(l => { linhaMap[l.id] = l })

  const th: React.CSSProperties = {
    padding: '0.625rem 0.875rem', fontSize: '0.75rem', fontWeight: 600,
    textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)',
    background: 'var(--bg-base)', borderBottom: '1px solid var(--border-subtle)', textAlign: 'right',
  }
  const td: React.CSSProperties = {
    padding: '0.5rem 0.875rem', fontSize: '0.8125rem',
    borderBottom: '1px solid var(--border-subtle)', textAlign: 'right', whiteSpace: 'nowrap',
  }
  const tdLabel: React.CSSProperties = { ...td, textAlign: 'left', color: 'var(--text-secondary)' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {linhaModal.open && (
        <LinhaModal item={linhaModal.item} onClose={() => setLinhaModal({ open: false })} onSave={saveLinha} />
      )}
      {turmaModal.open && (
        <TurmaModal item={turmaModal.item} linhaId={turmaModal.linhaId} linhas={linhas}
          onClose={() => setTurmaModal({ open: false })} onSave={saveTurma} />
      )}

      {/* ── Linhas de Produto ────────────────────────────────────────── */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.125rem', fontWeight: 300, marginBottom: 4 }}>
              Linhas de Produto
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Cadastre suas linhas macro e vincule turmas / eventos a cada uma.
            </p>
          </div>
          <button className="btn-primary btn-sm" onClick={() => setLinhaModal({ open: true })}
            style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <Plus size={14} /> Nova Linha
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {linhas.map(linha => {
            const linhaCC = centros.filter(c => c.linha_produto_id === linha.id)
            const isExpanded = expandedLinha === linha.id

            return (
              <div key={linha.id} className="card" style={{ overflow: 'hidden' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '1rem 1.25rem', cursor: 'pointer',
                  background: isExpanded ? `${linha.cor}08` : 'transparent',
                  transition: 'background 0.2s',
                }} onClick={() => setExpandedLinha(isExpanded ? null : linha.id)}>

                  {isExpanded
                    ? <ChevronDown size={16} style={{ color: linha.cor, flexShrink: 0 }} />
                    : <ChevronRight size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />}

                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${linha.cor}15`, border: `1px solid ${linha.cor}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.25rem', flexShrink: 0,
                  }}>
                    {linha.icone}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                      {linha.nome}
                    </div>
                    {linha.descricao && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 1 }}>
                        {linha.descricao}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0 }}>
                    <span style={{
                      fontSize: '0.75rem', fontWeight: 600, color: linha.cor,
                      background: `${linha.cor}15`, border: `1px solid ${linha.cor}30`,
                      padding: '2px 10px', borderRadius: 20,
                    }}>
                      {linhaCC.length} evento{linhaCC.length !== 1 ? 's' : ''}
                    </span>
                    <button className="btn-icon" title="Editar"
                      onClick={e => { e.stopPropagation(); setLinhaModal({ open: true, item: linha }) }}>
                      <Pencil size={13} />
                    </button>
                    {confirmDel?.type === 'linha' && confirmDel.id === linha.id ? (
                      <>
                        <button className="btn-icon" onClick={e => { e.stopPropagation(); setConfirmDel(null) }}>
                          <X size={13} />
                        </button>
                        <button className="btn-icon" style={{ color: '#EF4444' }}
                          onClick={e => { e.stopPropagation(); deleteLinha(linha.id) }}>
                          <Check size={13} />
                        </button>
                      </>
                    ) : (
                      <button className="btn-icon" style={{ color: 'var(--text-muted)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                        onClick={e => { e.stopPropagation(); setConfirmDel({ type: 'linha', id: linha.id }) }}>
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ borderTop: `1px solid ${linha.cor}25`, padding: '0.875rem 1.25rem' }}>
                    {linhaCC.length === 0 ? (
                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '0.75rem' }}>
                        Nenhuma turma vinculada.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '0.75rem' }}>
                        {linhaCC.map(cc => {
                          const badge = TIPO_BADGE[cc.tipo]
                          return (
                            <div key={cc.id} style={{
                              display: 'flex', alignItems: 'center', gap: '0.625rem',
                              padding: '0.5rem 0.875rem', borderRadius: 8,
                              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)',
                            }}>
                              <span style={{
                                fontSize: '0.6875rem', fontWeight: 600, color: badge.color,
                                background: `${badge.color}15`, border: `1px solid ${badge.color}30`,
                                padding: '2px 8px', borderRadius: 12, flexShrink: 0,
                              }}>
                                {badge.label}
                              </span>
                              <span style={{ flex: 1, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                                {cc.nome}
                              </span>
                              {cc.cidade && (
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                                  <MapPin size={10} /> {cc.cidade}
                                </span>
                              )}
                              {cc.data_inicio && (
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                                  <Calendar size={10} />
                                  {new Date(cc.data_inicio).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                                </span>
                              )}
                              <button className="btn-icon"
                                onClick={() => setTurmaModal({ open: true, item: cc, linhaId: linha.id })}>
                                <Pencil size={12} />
                              </button>
                              {confirmDel?.type === 'turma' && confirmDel.id === cc.id ? (
                                <>
                                  <button className="btn-icon" onClick={() => setConfirmDel(null)}>
                                    <X size={12} />
                                  </button>
                                  <button className="btn-icon" style={{ color: '#EF4444' }}
                                    onClick={() => deleteTurma(cc.id)}>
                                    <Check size={12} />
                                  </button>
                                </>
                              ) : (
                                <button className="btn-icon" style={{ color: 'var(--text-muted)' }}
                                  onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                                  onClick={() => setConfirmDel({ type: 'turma', id: cc.id })}>
                                  <Trash2 size={12} />
                                </button>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                    <button className="btn-secondary btn-sm"
                      onClick={() => setTurmaModal({ open: true, linhaId: linha.id })}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem' }}>
                      <Plus size={13} /> Nova Turma / Evento
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Comparativo de Turmas ─────────────────────────────────────── */}
      <div>
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.125rem', fontWeight: 300, marginBottom: 4 }}>
            Comparativo de Eventos
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            Selecione os eventos que deseja comparar — pode ser de qualquer linha de produto.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1rem', alignItems: 'start' }}>
          {/* Painel de seleção */}
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.875rem' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Selecionar eventos
              </span>
              {selectedTurmas.length > 0 && (
                <button onClick={() => setSelectedTurmas([])}
                  style={{
                    fontSize: '0.75rem', color: 'var(--text-muted)', background: 'none',
                    border: 'none', cursor: 'pointer', padding: 0,
                  }}>
                  Limpar
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {linhas.map(linha => {
                const linhaCC = centros.filter(c => c.linha_produto_id === linha.id)
                if (linhaCC.length === 0) return null
                const allSel = linhaCC.every(c => selectedTurmas.includes(c.id))
                const someSel = linhaCC.some(c => selectedTurmas.includes(c.id))

                return (
                  <div key={linha.id}>
                    {/* Linha header com checkbox "todos" */}
                    <button
                      onClick={() => toggleLinhaAll(linha.id)}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: '0.25rem 0', marginBottom: '0.375rem',
                      }}
                    >
                      <div style={{
                        width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                        border: `2px solid ${allSel || someSel ? linha.cor : 'var(--border-standard)'}`,
                        background: allSel ? linha.cor : someSel ? `${linha.cor}40` : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {(allSel || someSel) && <Check size={10} style={{ color: allSel ? '#fff' : linha.cor }} />}
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: linha.cor }}>
                        {linha.icone} {linha.nome}
                      </span>
                    </button>

                    {/* Turmas da linha */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', paddingLeft: '1.5rem' }}>
                      {linhaCC.map(cc => {
                        const sel = selectedTurmas.includes(cc.id)
                        return (
                          <button key={cc.id} onClick={() => toggleTurma(cc.id)}
                            style={{
                              display: 'flex', alignItems: 'flex-start', gap: 8,
                              background: sel ? `${linha.cor}08` : 'none',
                              border: `1px solid ${sel ? `${linha.cor}30` : 'transparent'}`,
                              borderRadius: 6, padding: '0.375rem 0.5rem',
                              cursor: 'pointer', textAlign: 'left', width: '100%',
                              transition: 'all 0.15s',
                            }}>
                            <div style={{
                              width: 14, height: 14, borderRadius: 3, flexShrink: 0, marginTop: 1,
                              border: `2px solid ${sel ? linha.cor : 'var(--border-standard)'}`,
                              background: sel ? linha.cor : 'transparent',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {sel && <Check size={8} style={{ color: '#fff' }} />}
                            </div>
                            <div>
                              <div style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', lineHeight: 1.3 }}>
                                {cc.nome}
                              </div>
                              <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: 1, display: 'flex', gap: 6 }}>
                                {cc.cidade && <span>📍 {cc.cidade}</span>}
                                {cc.data_inicio && (
                                  <span>
                                    {new Date(cc.data_inicio).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' })}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>

            {selectedTurmas.length > 0 && (
              <div style={{
                marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.75rem', color: 'var(--text-muted)',
              }}>
                {selectedTurmas.length} evento{selectedTurmas.length !== 1 ? 's' : ''} selecionado{selectedTurmas.length !== 1 ? 's' : ''}
              </div>
            )}
          </div>

          {/* Tabela comparativa */}
          {turmasComp.length === 0 ? (
            <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <BarChart3 size={32} style={{ margin: '0 auto 12px', opacity: 0.25, display: 'block' }} />
              <div style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: 4 }}>
                Nenhum evento selecionado
              </div>
              <div style={{ fontSize: '0.8125rem' }}>
                Marque os eventos no painel ao lado para comparar resultados.
              </div>
            </div>
          ) : (
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 400 }}>
                  <thead>
                    <tr>
                      <th style={{ ...th, textAlign: 'left', minWidth: 160 }}>Conta</th>
                      {turmasComp.map(cc => {
                        const lp = linhaMap[cc.linha_produto_id]
                        return (
                          <th key={cc.id} style={{ ...th, minWidth: 130 }}>
                            <div style={{ color: lp?.cor ?? 'var(--text-primary)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'none', letterSpacing: 0 }}>
                              {cc.nome}
                            </div>
                            {cc.data_inicio && (
                              <div style={{ fontWeight: 400, marginTop: 1 }}>
                                {new Date(cc.data_inicio).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' })}
                              </div>
                            )}
                            {lp && (
                              <div style={{ fontSize: '0.6875rem', color: lp.cor, marginTop: 2, opacity: 0.8 }}>
                                {lp.icone} {lp.nome}
                              </div>
                            )}
                          </th>
                        )
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {/* Receitas */}
                    <tr style={{ background: 'rgba(74,222,128,0.04)' }}>
                      <td style={{ ...tdLabel, fontWeight: 700, color: '#4ADE80' }}>↑ RECEITAS</td>
                      {turmaStats.map(({ cc, totalIncome }) => (
                        <td key={cc.id} style={{ ...td, fontWeight: 700, color: '#4ADE80' }}>
                          {formatCurrency(totalIncome)}
                        </td>
                      ))}
                    </tr>
                    {allReceitas.map(nome => (
                      <tr key={nome}>
                        <td style={{ ...tdLabel, paddingLeft: '1.5rem' }}>{nome}</td>
                        {turmasComp.map(cc => {
                          const v = getVal(resumoMap[cc.id]?.receitas ?? [], nome)
                          return (
                            <td key={cc.id} style={{ ...td, color: 'var(--text-secondary)' }}>
                              {v > 0 ? formatCurrency(v) : '—'}
                            </td>
                          )
                        })}
                      </tr>
                    ))}

                    {/* Despesas */}
                    <tr style={{ background: 'rgba(248,113,113,0.04)' }}>
                      <td style={{ ...tdLabel, fontWeight: 700, color: '#F87171' }}>↓ DESPESAS</td>
                      {turmaStats.map(({ cc, totalExpense }) => (
                        <td key={cc.id} style={{ ...td, fontWeight: 700, color: '#F87171' }}>
                          ({formatCurrency(totalExpense)})
                        </td>
                      ))}
                    </tr>
                    {allDespesas.map(nome => (
                      <tr key={nome}>
                        <td style={{ ...tdLabel, paddingLeft: '1.5rem' }}>{nome}</td>
                        {turmasComp.map(cc => {
                          const v = getVal(resumoMap[cc.id]?.despesas ?? [], nome)
                          return (
                            <td key={cc.id} style={{ ...td, color: 'var(--text-secondary)' }}>
                              {v > 0 ? `(${formatCurrency(v)})` : '—'}
                            </td>
                          )
                        })}
                      </tr>
                    ))}

                    {/* Divider */}
                    <tr>
                      <td colSpan={turmasComp.length + 1} style={{ padding: 0, height: 2, background: 'var(--border-subtle)' }} />
                    </tr>

                    {/* Resultado */}
                    <tr>
                      <td style={{ ...tdLabel, fontWeight: 700, color: 'var(--text-primary)' }}>= Resultado</td>
                      {turmaStats.map(({ cc, result }) => (
                        <td key={cc.id} style={{ ...td, fontWeight: 700, color: result >= 0 ? '#4ADE80' : '#F87171' }}>
                          {result < 0 ? `(${formatCurrency(Math.abs(result))})` : formatCurrency(result)}
                        </td>
                      ))}
                    </tr>

                    {/* Margem */}
                    <tr>
                      <td style={{ ...tdLabel, paddingLeft: '1.5rem' }}>Margem</td>
                      {turmaStats.map(({ cc, margin }) => (
                        <td key={cc.id} style={{
                          ...td, fontWeight: 600,
                          color: margin >= 60 ? '#4ADE80' : margin >= 40 ? '#F59E0B' : '#F87171',
                        }}>
                          {margin.toFixed(1)}%
                        </td>
                      ))}
                    </tr>

                    {/* Δ vs anterior */}
                    <tr>
                      <td style={{ ...tdLabel, paddingLeft: '1.5rem' }}>Δ vs anterior</td>
                      {turmaStats.map(({ cc, margin }, i) => {
                        if (i === 0) return (
                          <td key={cc.id} style={{ ...td, color: 'var(--text-muted)' }}>—</td>
                        )
                        const delta = margin - turmaStats[i - 1].margin
                        return (
                          <td key={cc.id} style={{ ...td, fontWeight: 700, color: delta >= 0 ? '#4ADE80' : '#F87171' }}>
                            {delta >= 0 ? '↑' : '↓'} {Math.abs(delta).toFixed(1)}pp
                          </td>
                        )
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
