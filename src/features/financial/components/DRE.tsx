import { useState } from 'react'
import { Pencil, Check, Plus, X } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { mockMonthlyData, mockDRECategories } from '../data'

type DRERow = { name: string; values: number[] }
type DREData = { income: DRERow[]; expense: DRERow[] }

const MONTHS = mockMonthlyData.map(m => m.month)

const inputStyle: React.CSSProperties = {
  width: '100%', background: 'transparent', border: 'none',
  borderBottom: '1px solid rgba(89,106,255,0.4)',
  color: 'inherit', fontSize: 'inherit', fontWeight: 'inherit',
  textAlign: 'right', padding: '2px 4px', outline: 'none', minWidth: 70,
}

export default function DRE() {
  const [dreData, setDreData] = useState<DREData>(() => ({
    income:  mockDRECategories.income.map(r  => ({ ...r, values: [...r.values] })),
    expense: mockDRECategories.expense.map(r => ({ ...r, values: [...r.values] })),
  }))
  const [editMode, setEditMode] = useState(false)
  const [showAV, setShowAV] = useState(false)
  const [showAH, setShowAH] = useState(false)

  // Totals computed from state
  const totalIncome  = MONTHS.map((_, i) => dreData.income.reduce((s, r)  => s + r.values[i], 0))
  const totalExpense = MONTHS.map((_, i) => dreData.expense.reduce((s, r) => s + r.values[i], 0))
  const totalResult  = MONTHS.map((_, i) => totalIncome[i] - totalExpense[i])
  const margin       = totalResult.map((r, i) =>
    totalIncome[i] > 0 ? ((r / totalIncome[i]) * 100).toFixed(1) + '%' : '—'
  )
  const grandIncome  = totalIncome.reduce((s, v) => s + v, 0)
  const grandExpense = totalExpense.reduce((s, v) => s + v, 0)
  const grandResult  = grandIncome - grandExpense

  // ─── Helpers de edição ───────────────────────────────────────────────────
  function updateValue(section: 'income' | 'expense', rowIdx: number, colIdx: number, raw: string) {
    const val = parseFloat(raw) || 0
    setDreData(prev => {
      const rows = prev[section].map((r, ri) =>
        ri === rowIdx ? { ...r, values: r.values.map((v, ci) => ci === colIdx ? val : v) } : r
      )
      return { ...prev, [section]: rows }
    })
  }

  function updateName(section: 'income' | 'expense', rowIdx: number, name: string) {
    setDreData(prev => ({
      ...prev,
      [section]: prev[section].map((r, ri) => ri === rowIdx ? { ...r, name } : r),
    }))
  }

  function addRow(section: 'income' | 'expense') {
    setDreData(prev => ({
      ...prev,
      [section]: [...prev[section], { name: 'Nova linha', values: Array(MONTHS.length).fill(0) }],
    }))
  }

  function removeRow(section: 'income' | 'expense', rowIdx: number) {
    setDreData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, ri) => ri !== rowIdx),
    }))
  }

  // ─── Sub-componente de análise (AV + AH) ─────────────────────────────────
  // Renderizado abaixo do valor principal quando os toggles estão ativos
  function AnalysisInfo({ value, prevValue, avBase }: {
    value: number
    prevValue?: number
    avBase?: number
  }) {
    // avBase definido externamente somente quando showAV está ativo
    const avText = avBase != null && avBase > 0
      ? ((value / avBase) * 100).toFixed(1) + '%'
      : null
    // ahVal calculado somente quando showAH está ativo
    const ahVal = showAH && prevValue != null && prevValue !== 0
      ? ((value - prevValue) / prevValue) * 100
      : null

    if (!avText && ahVal === null) return null

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1, marginTop: 3 }}>
        {avText && (
          <span style={{ fontSize: '0.625rem', color: 'rgba(89,106,255,0.75)', letterSpacing: '0.02em', fontWeight: 600 }}>
            {avText} <span style={{ opacity: 0.6, fontWeight: 400 }}>AV</span>
          </span>
        )}
        {ahVal !== null && (
          <span style={{ fontSize: '0.625rem', fontWeight: 700, color: ahVal >= 0 ? '#4ADE80' : '#F87171' }}>
            {ahVal >= 0 ? '↑' : '↓'} {Math.abs(ahVal).toFixed(1)}% <span style={{ opacity: 0.6, fontWeight: 400 }}>AH</span>
          </span>
        )}
      </div>
    )
  }

  // ─── Estilos reutilizáveis ────────────────────────────────────────────────
  const cellStyle = (value?: number, isTotal = false): React.CSSProperties => ({
    textAlign: 'right',
    fontSize: isTotal ? '0.875rem' : '0.8125rem',
    fontWeight: isTotal ? 700 : 400,
    color: value !== undefined
      ? value >= 0 ? (isTotal ? '#4ADE80' : 'var(--text-primary)') : '#F87171'
      : 'var(--text-muted)',
    padding: '0.625rem 1rem',
    whiteSpace: 'nowrap',
    verticalAlign: 'top',
  })

  const sectionHeaderStyle: React.CSSProperties = {
    padding: '0.5rem 1rem', fontSize: '0.6875rem', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)',
    background: 'rgba(255,255,255,0.02)',
    borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)',
  }

  const toggleBtn = (active: boolean, color: string): React.CSSProperties => ({
    padding: '0.35rem 0.7rem', borderRadius: 7, fontSize: '0.75rem', fontWeight: 700,
    border: 'none', cursor: 'pointer', transition: 'all 0.2s',
    background: active ? `${color}20` : 'rgba(255,255,255,0.06)',
    color: active ? color : 'var(--text-muted)',
    outline: active ? `1px solid ${color}45` : 'none',
    letterSpacing: '0.06em',
  })

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontSize: '1.25rem', fontWeight: 300 }}>
            Demonstrativo de Resultados do Exercício
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
            Jan/26 — Jun/26 · Valores em R$
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button style={toggleBtn(showAV, 'rgb(89,106,255)')} onClick={() => setShowAV(v => !v)}>
            AV
          </button>
          <button style={toggleBtn(showAH, '#F97316')} onClick={() => setShowAH(v => !v)}>
            AH
          </button>
          <button
            className={editMode ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
            onClick={() => setEditMode(v => !v)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {editMode ? <><Check size={14} /> Concluir</> : <><Pencil size={14} /> Editar DRE</>}
          </button>
          <span className="badge badge-primary">DRE Gerencial</span>
        </div>
      </div>

      {/* Legenda dos toggles */}
      {(showAV || showAH) && !editMode && (
        <div style={{
          display: 'flex', gap: '1.5rem', flexWrap: 'wrap',
          padding: '0.5rem 0.875rem', background: 'rgba(255,255,255,0.025)',
          borderRadius: 8, border: '1px solid var(--border-subtle)',
        }}>
          {showAV && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: '0.6875rem', color: 'rgba(89,106,255,0.85)', fontWeight: 700, letterSpacing: '0.05em' }}>AV</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Análise Vertical — % de cada linha sobre a Receita Total do período
              </span>
            </div>
          )}
          {showAH && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: '0.6875rem', color: '#F97316', fontWeight: 700, letterSpacing: '0.05em' }}>AH</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Análise Horizontal — variação % em relação ao período anterior
              </span>
            </div>
          )}
        </div>
      )}

      {/* Tabela DRE */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ background: 'rgba(89,106,255,0.08)' }}>
                <th style={{
                  textAlign: 'left', padding: '0.875rem 1rem', color: 'var(--text-muted)',
                  fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap',
                  position: 'sticky', left: 0, background: 'var(--bg-card)',
                }}>Conta</th>
                {MONTHS.map(m => (
                  <th key={m} style={{ textAlign: 'right', padding: '0.875rem 1rem', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {m}
                  </th>
                ))}
                <th style={{ textAlign: 'right', padding: '0.875rem 1rem', color: 'rgb(89,106,255)', fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>

              {/* ─── RECEITAS ──────────────────────────────────────────────── */}
              <tr><td colSpan={MONTHS.length + 2} style={sectionHeaderStyle}>↑ Receitas Brutas</td></tr>

              {dreData.income.map((cat, ri) => {
                const rowTotal = cat.values.reduce((s, v) => s + v, 0)
                return (
                  <tr key={ri} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.625rem 1rem 0.625rem 1.75rem', fontSize: '0.8125rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'var(--bg-card)', verticalAlign: 'top' }}>
                      {editMode ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button className="btn-icon" title="Remover"
                            style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                            onClick={() => removeRow('income', ri)}>
                            <X size={12} />
                          </button>
                          <input value={cat.name} onChange={e => updateName('income', ri, e.target.value)}
                            style={{ ...inputStyle, textAlign: 'left', minWidth: 140 }} />
                        </div>
                      ) : cat.name}
                    </td>
                    {cat.values.map((v, ci) => (
                      <td key={ci} style={{ ...cellStyle(v), color: '#4ADE80' }}>
                        {editMode ? (
                          <input type="number" value={v}
                            onChange={e => updateValue('income', ri, ci, e.target.value)}
                            style={{ ...inputStyle, color: '#4ADE80' }} />
                        ) : (
                          <>
                            {v > 0 ? formatCurrency(v) : '—'}
                            <AnalysisInfo
                              value={v}
                              prevValue={ci > 0 ? cat.values[ci - 1] : undefined}
                              avBase={showAV ? totalIncome[ci] : undefined}
                            />
                          </>
                        )}
                      </td>
                    ))}
                    <td style={{ ...cellStyle(rowTotal), color: '#4ADE80', fontWeight: 600 }}>
                      {formatCurrency(rowTotal)}
                      <AnalysisInfo value={rowTotal} avBase={showAV ? grandIncome : undefined} />
                    </td>
                  </tr>
                )
              })}

              {editMode && (
                <tr>
                  <td colSpan={MONTHS.length + 2} style={{ padding: '0.5rem 1rem 0.5rem 1.75rem' }}>
                    <button className="btn-secondary btn-sm" onClick={() => addRow('income')}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
                      <Plus size={12} /> Adicionar linha de receita
                    </button>
                  </td>
                </tr>
              )}

              {/* Total Receitas */}
              <tr style={{ background: 'rgba(34,197,94,0.06)', borderBottom: '1px solid rgba(34,197,94,0.15)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontSize: '0.875rem', color: '#4ADE80', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'rgba(34,197,94,0.06)', verticalAlign: 'top' }}>
                  Total Receitas
                </td>
                {totalIncome.map((v, i) => (
                  <td key={i} style={{ ...cellStyle(v, true), color: '#4ADE80' }}>
                    {formatCurrency(v)}
                    {/* AV = 100% por definição; só mostra AH */}
                    <AnalysisInfo
                      value={v}
                      prevValue={i > 0 ? totalIncome[i - 1] : undefined}
                      avBase={showAV ? totalIncome[i] : undefined}
                    />
                  </td>
                ))}
                <td style={{ ...cellStyle(grandIncome, true), color: '#4ADE80' }}>
                  {formatCurrency(grandIncome)}
                  {showAV && (
                    <div style={{ fontSize: '0.625rem', color: 'rgba(89,106,255,0.75)', textAlign: 'right', marginTop: 3, fontWeight: 600 }}>
                      100.0% <span style={{ opacity: 0.6, fontWeight: 400 }}>AV</span>
                    </div>
                  )}
                </td>
              </tr>

              {/* ─── DESPESAS ──────────────────────────────────────────────── */}
              <tr><td colSpan={MONTHS.length + 2} style={sectionHeaderStyle}>↓ Despesas Operacionais</td></tr>

              {dreData.expense.map((cat, ri) => {
                const rowTotal = cat.values.reduce((s, v) => s + v, 0)
                return (
                  <tr key={ri} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.625rem 1rem 0.625rem 1.75rem', fontSize: '0.8125rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'var(--bg-card)', verticalAlign: 'top' }}>
                      {editMode ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button className="btn-icon" title="Remover"
                            style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#EF4444')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                            onClick={() => removeRow('expense', ri)}>
                            <X size={12} />
                          </button>
                          <input value={cat.name} onChange={e => updateName('expense', ri, e.target.value)}
                            style={{ ...inputStyle, textAlign: 'left', minWidth: 140 }} />
                        </div>
                      ) : cat.name}
                    </td>
                    {cat.values.map((v, ci) => (
                      <td key={ci} style={{ ...cellStyle(v), color: '#F87171' }}>
                        {editMode ? (
                          <input type="number" value={v}
                            onChange={e => updateValue('expense', ri, ci, e.target.value)}
                            style={{ ...inputStyle, color: '#F87171' }} />
                        ) : (
                          <>
                            {`(${formatCurrency(v)})`}
                            <AnalysisInfo
                              value={v}
                              prevValue={ci > 0 ? cat.values[ci - 1] : undefined}
                              avBase={showAV ? totalIncome[ci] : undefined}
                            />
                          </>
                        )}
                      </td>
                    ))}
                    <td style={{ ...cellStyle(rowTotal), color: '#F87171', fontWeight: 600 }}>
                      ({formatCurrency(rowTotal)})
                      <AnalysisInfo value={rowTotal} avBase={showAV ? grandIncome : undefined} />
                    </td>
                  </tr>
                )
              })}

              {editMode && (
                <tr>
                  <td colSpan={MONTHS.length + 2} style={{ padding: '0.5rem 1rem 0.5rem 1.75rem' }}>
                    <button className="btn-secondary btn-sm" onClick={() => addRow('expense')}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem' }}>
                      <Plus size={12} /> Adicionar linha de despesa
                    </button>
                  </td>
                </tr>
              )}

              {/* Total Despesas */}
              <tr style={{ background: 'rgba(239,68,68,0.06)', borderBottom: '1px solid rgba(239,68,68,0.15)' }}>
                <td style={{ padding: '0.75rem 1rem', fontWeight: 700, fontSize: '0.875rem', color: '#F87171', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'rgba(239,68,68,0.06)', verticalAlign: 'top' }}>
                  Total Despesas
                </td>
                {totalExpense.map((v, i) => (
                  <td key={i} style={{ ...cellStyle(v, true), color: '#F87171' }}>
                    ({formatCurrency(v)})
                    <AnalysisInfo
                      value={v}
                      prevValue={i > 0 ? totalExpense[i - 1] : undefined}
                      avBase={showAV ? totalIncome[i] : undefined}
                    />
                  </td>
                ))}
                <td style={{ ...cellStyle(grandExpense, true), color: '#F87171' }}>
                  ({formatCurrency(grandExpense)})
                  <AnalysisInfo value={grandExpense} avBase={showAV ? grandIncome : undefined} />
                </td>
              </tr>

              {/* ─── RESULTADO ─────────────────────────────────────────────── */}
              <tr style={{ background: 'rgba(89,106,255,0.08)', borderTop: '2px solid rgba(89,106,255,0.3)' }}>
                <td style={{ padding: '1rem', fontWeight: 800, fontSize: '0.9375rem', fontFamily: 'Bricolage Grotesque, sans-serif', color: 'rgb(89,106,255)', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'rgba(89,106,255,0.08)', verticalAlign: 'top' }}>
                  = Resultado Líquido
                </td>
                {totalResult.map((v, i) => (
                  <td key={i} style={{ ...cellStyle(v, true), color: v >= 0 ? '#4ADE80' : '#F87171', fontSize: '0.9375rem' }}>
                    {formatCurrency(v)}
                    <AnalysisInfo
                      value={v}
                      prevValue={i > 0 ? totalResult[i - 1] : undefined}
                      avBase={showAV ? totalIncome[i] : undefined}
                    />
                  </td>
                ))}
                <td style={{ ...cellStyle(grandResult, true), color: grandResult >= 0 ? '#4ADE80' : '#F87171', fontSize: '0.9375rem', background: 'rgba(89,106,255,0.15)' }}>
                  {formatCurrency(grandResult)}
                  <AnalysisInfo value={grandResult} avBase={showAV ? grandIncome : undefined} />
                </td>
              </tr>

              {/* Margem Líquida */}
              <tr style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.625rem 1rem', fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: 'var(--bg-card)' }}>
                  Margem Líquida
                </td>
                {margin.map((m, i) => (
                  <td key={i} style={{ textAlign: 'right', padding: '0.625rem 1rem', fontSize: '0.75rem', color: 'rgb(89,106,255)', fontWeight: 600 }}>
                    {m}
                  </td>
                ))}
                <td style={{ textAlign: 'right', padding: '0.625rem 1rem', fontSize: '0.75rem', color: 'rgb(89,106,255)', fontWeight: 700 }}>
                  {grandIncome > 0 ? ((grandResult / grandIncome) * 100).toFixed(1) + '%' : '—'}
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Receita Total 2026', value: grandIncome,  color: '#4ADE80',         note: '6 meses' },
          { label: 'Despesa Total 2026', value: grandExpense, color: '#F87171',         note: '6 meses' },
          { label: 'Lucro Líquido 2026', value: grandResult,  color: 'rgb(89,106,255)', note: `Margem: ${grandIncome > 0 ? ((grandResult / grandIncome) * 100).toFixed(1) : '0'}%` },
        ].map(({ label, value, color, note }) => (
          <div key={label} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              {label}
            </div>
            <div style={{ fontSize: '1.625rem', fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 300, letterSpacing: '-0.02em', color }}>
              {formatCurrency(value)}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>{note}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
