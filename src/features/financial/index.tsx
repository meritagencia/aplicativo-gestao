import { useState } from 'react'
import { LayoutDashboard, Receipt, Building2, Tag, FileText, CreditCard, Repeat, BookOpen } from 'lucide-react'
import VisaoGeral           from './components/VisaoGeral'
import Lancamentos          from './components/Lancamentos'
import ContasBancarias      from './components/ContasBancarias'
import Categorias           from './components/Categorias'
import DRE                  from './components/DRE'
import ContasAPagarReceber  from './components/ContasAPagarReceber'
import Recorrentes          from './components/Recorrentes'
import PlanoDeContas        from './components/PlanoDeContas'

const TABS = [
  { id: 'visao',         label: 'Visão Geral',      icon: LayoutDashboard },
  { id: 'lancamentos',   label: 'Lançamentos',       icon: Receipt          },
  { id: 'apagarreceber', label: 'A Pagar/Receber',   icon: CreditCard       },
  { id: 'recorrentes',   label: 'Recorrentes',       icon: Repeat           },
  { id: 'contas',        label: 'Contas',            icon: Building2        },
  { id: 'categorias',    label: 'Categorias',        icon: Tag              },
  { id: 'plano',         label: 'Plano de Contas',   icon: BookOpen         },
  { id: 'dre',           label: 'DRE',               icon: FileText         },
] as const

type TabId = (typeof TABS)[number]['id']

export default function FinanceiroModule() {
  const [activeTab, setActiveTab] = useState<TabId>('visao')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Tab navigation */}
      <div style={{
        display: 'flex',
        gap: '0.25rem',
        borderBottom: '1px solid var(--border-subtle)',
        overflowX: 'auto',
        paddingBottom: 0,
      }}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.625rem 1rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
              color: activeTab === id ? 'rgb(89,106,255)' : 'var(--text-muted)',
              borderBottom: `2px solid ${activeTab === id ? 'rgb(89,106,255)' : 'transparent'}`,
              marginBottom: '-1px',
            }}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="animate-entry">
        {activeTab === 'visao'          && <VisaoGeral />}
        {activeTab === 'lancamentos'    && <Lancamentos />}
        {activeTab === 'apagarreceber'  && <ContasAPagarReceber />}
        {activeTab === 'recorrentes'    && <Recorrentes />}
        {activeTab === 'contas'         && <ContasBancarias />}
        {activeTab === 'categorias'     && <Categorias />}
        {activeTab === 'plano'          && <PlanoDeContas />}
        {activeTab === 'dre'            && <DRE />}
      </div>
    </div>
  )
}
