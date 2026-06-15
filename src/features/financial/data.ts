// ─── Mock data para o módulo financeiro ──────────────────────────────────────
// Substitua por chamadas ao Supabase conforme integração

export type TransactionType = 'income' | 'expense'
export type TransactionStatus = 'confirmed' | 'pending' | 'cancelled'

export interface EventRef {
  id: string
  name: string
  city: string
  date: string
}

export interface BankAccount {
  id: string
  name: string
  bank_name: string
  balance: number
  is_active: boolean
  color: string
}

// ─── Plano de Contas ─────────────────────────────────────────────────────────
export type PlanoContaType = 'receita' | 'despesa' | 'ativo' | 'passivo'

export interface PlanoConta {
  id: string
  codigo: string
  nome: string
  tipo: PlanoContaType
  nivel: number
  parent_id: string | null
  is_leaf: boolean
}

export const mockPlanoContas: PlanoConta[] = [
  // Nível 1 — grupos raiz
  { id: 'pc1',   codigo: '1',     nome: 'RECEITAS',                    tipo: 'receita', nivel: 1, parent_id: null,   is_leaf: false },
  { id: 'pc2',   codigo: '2',     nome: 'DESPESAS',                    tipo: 'despesa', nivel: 1, parent_id: null,   is_leaf: false },
  // 1.x
  { id: 'pc11',  codigo: '1.1',   nome: 'Receitas Operacionais',       tipo: 'receita', nivel: 2, parent_id: 'pc1',  is_leaf: false },
  { id: 'pc12',  codigo: '1.2',   nome: 'Receitas Financeiras',        tipo: 'receita', nivel: 2, parent_id: 'pc1',  is_leaf: false },
  // 1.1.x — analíticas de receita
  { id: 'pc111', codigo: '1.1.1', nome: 'Ensino Presencial',           tipo: 'receita', nivel: 3, parent_id: 'pc11', is_leaf: true  },
  { id: 'pc112', codigo: '1.1.2', nome: 'Ensino Online',               tipo: 'receita', nivel: 3, parent_id: 'pc11', is_leaf: true  },
  { id: 'pc113', codigo: '1.1.3', nome: 'Mentorias e Coaching',        tipo: 'receita', nivel: 3, parent_id: 'pc11', is_leaf: true  },
  { id: 'pc114', codigo: '1.1.4', nome: 'Consultoria Corporativa',     tipo: 'receita', nivel: 3, parent_id: 'pc11', is_leaf: true  },
  { id: 'pc115', codigo: '1.1.5', nome: 'Licenças / SaaS',             tipo: 'receita', nivel: 3, parent_id: 'pc11', is_leaf: true  },
  // 1.2.x
  { id: 'pc121', codigo: '1.2.1', nome: 'Rendimentos de Aplicações',   tipo: 'receita', nivel: 3, parent_id: 'pc12', is_leaf: true  },
  // 2.x
  { id: 'pc21',  codigo: '2.1',   nome: 'Pessoal',                     tipo: 'despesa', nivel: 2, parent_id: 'pc2',  is_leaf: false },
  { id: 'pc22',  codigo: '2.2',   nome: 'Marketing',                   tipo: 'despesa', nivel: 2, parent_id: 'pc2',  is_leaf: false },
  { id: 'pc23',  codigo: '2.3',   nome: 'Operações de Eventos',        tipo: 'despesa', nivel: 2, parent_id: 'pc2',  is_leaf: false },
  { id: 'pc24',  codigo: '2.4',   nome: 'Tecnologia',                  tipo: 'despesa', nivel: 2, parent_id: 'pc2',  is_leaf: false },
  { id: 'pc25',  codigo: '2.5',   nome: 'Administrativo',              tipo: 'despesa', nivel: 2, parent_id: 'pc2',  is_leaf: false },
  // 2.1.x
  { id: 'pc211', codigo: '2.1.1', nome: 'Salários e Pró-labore',       tipo: 'despesa', nivel: 3, parent_id: 'pc21', is_leaf: true  },
  { id: 'pc212', codigo: '2.1.2', nome: 'Freelancers e Terceiros',     tipo: 'despesa', nivel: 3, parent_id: 'pc21', is_leaf: true  },
  // 2.2.x
  { id: 'pc221', codigo: '2.2.1', nome: 'Tráfego Pago',                tipo: 'despesa', nivel: 3, parent_id: 'pc22', is_leaf: true  },
  { id: 'pc222', codigo: '2.2.2', nome: 'Produção de Conteúdo',        tipo: 'despesa', nivel: 3, parent_id: 'pc22', is_leaf: true  },
  { id: 'pc223', codigo: '2.2.3', nome: 'Marketing Geral',             tipo: 'despesa', nivel: 3, parent_id: 'pc22', is_leaf: true  },
  // 2.3.x
  { id: 'pc231', codigo: '2.3.1', nome: 'Locação de Espaço',           tipo: 'despesa', nivel: 3, parent_id: 'pc23', is_leaf: true  },
  { id: 'pc232', codigo: '2.3.2', nome: 'Alimentação',                 tipo: 'despesa', nivel: 3, parent_id: 'pc23', is_leaf: true  },
  { id: 'pc233', codigo: '2.3.3', nome: 'Material Didático',           tipo: 'despesa', nivel: 3, parent_id: 'pc23', is_leaf: true  },
  // 2.4.x
  { id: 'pc241', codigo: '2.4.1', nome: 'Software e Ferramentas',      tipo: 'despesa', nivel: 3, parent_id: 'pc24', is_leaf: true  },
  { id: 'pc242', codigo: '2.4.2', nome: 'Hardware e Equipamentos',     tipo: 'despesa', nivel: 3, parent_id: 'pc24', is_leaf: true  },
  // 2.5.x
  { id: 'pc251', codigo: '2.5.1', nome: 'Aluguel / Escritório',        tipo: 'despesa', nivel: 3, parent_id: 'pc25', is_leaf: true  },
  { id: 'pc252', codigo: '2.5.2', nome: 'Impostos e Tributos',         tipo: 'despesa', nivel: 3, parent_id: 'pc25', is_leaf: true  },
  { id: 'pc253', codigo: '2.5.3', nome: 'Outros Administrativos',      tipo: 'despesa', nivel: 3, parent_id: 'pc25', is_leaf: true  },
]

export interface Category {
  id: string
  name: string
  type: TransactionType
  color: string
  icon: string
  plano_conta_id?: string
}

export interface Transaction {
  id: string
  description: string
  amount: number
  type: TransactionType
  status: TransactionStatus
  category_id: string
  category_name: string
  category_color: string
  bank_account_id: string
  bank_account_name: string
  date: string
  due_date?: string
  notes?: string
  event_id?: string
  event_name?: string
  event_city?: string
  centro_custo_id?: string
  centro_custo_nome?: string
}

// ─── Linhas de Produto ─────────────────────────────────────────────────────
export interface LinhaProduto {
  id: string
  nome: string
  descricao: string
  cor: string
  icone: string
  is_ativo: boolean
}

export type CentroCustoTipo = 'turma' | 'online' | 'contrato' | 'projeto'

export interface CentroCusto {
  id: string
  nome: string
  tipo: CentroCustoTipo
  linha_produto_id: string
  cidade?: string
  data_inicio?: string
  data_fim?: string
  is_ativo: boolean
}

export interface TurmaResumo {
  centro_custo_id: string
  receitas: { nome: string; valor: number }[]
  despesas: { nome: string; valor: number }[]
}

export const mockLinhasProduto: LinhaProduto[] = [
  { id: 'lp1', nome: 'Excel / BI',        descricao: 'Cursos e treinamentos de Excel, Power BI e análise de dados', cor: '#596AFF', icone: '📊', is_ativo: true },
  { id: 'lp2', nome: 'IA para Negócios',  descricao: 'Mentorias e formações em inteligência artificial aplicada',   cor: '#8B5CF6', icone: '🤖', is_ativo: true },
  { id: 'lp3', nome: 'Marketing Digital', descricao: 'Imersões e consultoria em marketing e vendas',                cor: '#F97316', icone: '📣', is_ativo: true },
]

export const mockCentrosCusto: CentroCusto[] = [
  { id: 'cc1', nome: 'Imersão Vendas Premium — SP',  tipo: 'turma',    linha_produto_id: 'lp3', cidade: 'São Paulo',      data_inicio: '2026-06-15', is_ativo: true },
  { id: 'cc2', nome: 'Workshop Liderança B2B — CWB', tipo: 'turma',    linha_produto_id: 'lp1', cidade: 'Curitiba',       data_inicio: '2026-06-22', is_ativo: true },
  { id: 'cc3', nome: 'Alta Conference 2026 — RJ',    tipo: 'turma',    linha_produto_id: 'lp1', cidade: 'Rio de Janeiro', data_inicio: '2026-07-10', is_ativo: true },
  { id: 'cc4', nome: 'Treinamento Corporativo SP',   tipo: 'turma',    linha_produto_id: 'lp1', cidade: 'São Paulo',      data_inicio: '2026-05-25', is_ativo: true },
  { id: 'cc5', nome: 'Cursos Online — Plataforma',   tipo: 'online',   linha_produto_id: 'lp1', data_inicio: '2026-01-01', is_ativo: true },
  { id: 'cc6', nome: 'Mentoria Grupo Elite',         tipo: 'online',   linha_produto_id: 'lp2', data_inicio: '2026-05-01', is_ativo: true },
  { id: 'cc7', nome: 'Consultoria Recorrente Alfa',  tipo: 'contrato', linha_produto_id: 'lp3', data_inicio: '2026-03-01', is_ativo: true },
]

export const mockTurmaResumos: TurmaResumo[] = [
  {
    centro_custo_id: 'cc1',
    receitas: [{ nome: 'Ensino Presencial', valor: 34800 }],
    despesas: [
      { nome: 'Tráfego Pago',      valor: 8200 },
      { nome: 'Locação de Espaço', valor: 4500 },
      { nome: 'Material Didático', valor: 2350 },
      { nome: 'Alimentação',       valor: 3200 },
    ],
  },
  {
    centro_custo_id: 'cc2',
    receitas: [{ nome: 'Ensino Presencial', valor: 21600 }],
    despesas: [
      { nome: 'Tráfego Pago',      valor: 3200 },
      { nome: 'Locação de Espaço', valor: 2500 },
      { nome: 'Material Didático', valor: 1000 },
      { nome: 'Alimentação',       valor: 1000 },
    ],
  },
  {
    centro_custo_id: 'cc3',
    receitas: [{ nome: 'Ensino Presencial', valor: 18600 }],
    despesas: [
      { nome: 'Tráfego Pago',      valor: 2800 },
      { nome: 'Locação de Espaço', valor: 2100 },
      { nome: 'Material Didático', valor: 1000 },
      { nome: 'Alimentação',       valor:  500 },
    ],
  },
  {
    centro_custo_id: 'cc4',
    receitas: [{ nome: 'Ensino Presencial', valor: 56400 }],
    despesas: [
      { nome: 'Tráfego Pago',       valor: 5000 },
      { nome: 'Locação de Espaço',  valor: 3500 },
      { nome: 'Material Didático',  valor: 2200 },
      { nome: 'Alimentação',        valor: 1500 },
      { nome: 'Equipe / Terceiros', valor: 4000 },
    ],
  },
  {
    centro_custo_id: 'cc5',
    receitas: [{ nome: 'Ensino Online', valor: 8900 }],
    despesas: [
      { nome: 'Tráfego Pago',           valor: 1500 },
      { nome: 'Software / Ferramentas', valor:  500 },
    ],
  },
  {
    centro_custo_id: 'cc6',
    receitas: [{ nome: 'Mentorias e Coaching', valor: 12500 }],
    despesas: [
      { nome: 'Tráfego Pago',           valor: 2000 },
      { nome: 'Software / Ferramentas', valor:  300 },
    ],
  },
  {
    centro_custo_id: 'cc7',
    receitas: [{ nome: 'Consultoria Corporativa', valor: 15000 }],
    despesas: [
      { nome: 'Equipe / Terceiros',     valor: 2000 },
      { nome: 'Software / Ferramentas', valor:  300 },
    ],
  },
]

// ─── Events (referência para vínculo em lançamentos) ────────────────────────
export const mockEvents: EventRef[] = [
  { id: 'ev1', name: 'Imersão Vendas Premium',    city: 'São Paulo',      date: '2026-06-15' },
  { id: 'ev2', name: 'Workshop Liderança B2B',    city: 'Curitiba',       date: '2026-06-22' },
  { id: 'ev3', name: 'Alta Conference 2026',      city: 'Rio de Janeiro', date: '2026-07-10' },
  { id: 'ev4', name: 'Treinamento Corporativo SP', city: 'São Paulo',     date: '2026-05-25' },
]

// ─── Bank Accounts ────────────────────────────────────────────────────────────
export const mockAccounts: BankAccount[] = [
  { id: '1', name: 'Conta Principal',    bank_name: 'Bradesco',   balance: 142_350.00, is_active: true, color: 'rgb(89,106,255)' },
  { id: '2', name: 'Conta Operacional',  bank_name: 'Itaú',       balance:  68_900.00, is_active: true, color: '#22C55E'          },
  { id: '3', name: 'Reserva Estratégica',bank_name: 'Nubank',     balance:  37_500.00, is_active: true, color: '#A78BFA'          },
]

// ─── Categories ───────────────────────────────────────────────────────────────
export const mockCategories: Category[] = [
  // Receitas
  { id: 'r1', name: 'Cursos Presenciais', type: 'income',  color: '#22C55E', icon: '🎓', plano_conta_id: 'pc111' },
  { id: 'r2', name: 'Cursos Online',      type: 'income',  color: '#4ADE80', icon: '💻', plano_conta_id: 'pc112' },
  { id: 'r3', name: 'Mentorias',          type: 'income',  color: '#86EFAC', icon: '🧠', plano_conta_id: 'pc113' },
  { id: 'r4', name: 'Consultoria B2B',    type: 'income',  color: '#16A34A', icon: '🤝', plano_conta_id: 'pc114' },
  { id: 'r5', name: 'Licenças Software',  type: 'income',  color: '#15803D', icon: '🔑', plano_conta_id: 'pc115' },
  // Despesas
  { id: 'e1', name: 'Tráfego Pago',            type: 'expense', color: '#EF4444', icon: '📢', plano_conta_id: 'pc221' },
  { id: 'e2', name: 'Hospedagem Evento',        type: 'expense', color: '#F87171', icon: '🏨', plano_conta_id: 'pc231' },
  { id: 'e3', name: 'Locação de Espaço',        type: 'expense', color: '#DC2626', icon: '🏛️', plano_conta_id: 'pc231' },
  { id: 'e4', name: 'Alimentação',              type: 'expense', color: '#F59E0B', icon: '🍽️', plano_conta_id: 'pc232' },
  { id: 'e5', name: 'Equipe / Salários',        type: 'expense', color: '#FCD34D', icon: '👥', plano_conta_id: 'pc211' },
  { id: 'e6', name: 'Software / Ferramentas',   type: 'expense', color: '#A78BFA', icon: '⚙️', plano_conta_id: 'pc241' },
  { id: 'e7', name: 'Marketing',                type: 'expense', color: '#F97316', icon: '📣', plano_conta_id: 'pc223' },
  { id: 'e8', name: 'Material Didático',        type: 'expense', color: '#FB923C', icon: '📚', plano_conta_id: 'pc233' },
]

// ─── Transactions ─────────────────────────────────────────────────────────────
export const mockTransactions: Transaction[] = [
  { id: 't01', description: 'Imersão Vendas Premium — SP',     amount: 34_800, type: 'income',  status: 'confirmed', category_id: 'r1', category_name: 'Cursos Presenciais', category_color: '#22C55E', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-06-01', event_id: 'ev1', event_name: 'Imersão Vendas Premium',     event_city: 'São Paulo'      },
  { id: 't02', description: 'Tráfego Meta Ads — Junho',         amount:  8_200, type: 'expense', status: 'confirmed', category_id: 'e1', category_name: 'Tráfego Pago',          category_color: '#EF4444', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-06-01' },
  { id: 't03', description: 'Mentoria Grupo Elite — Maio',      amount: 12_500, type: 'income',  status: 'confirmed', category_id: 'r3', category_name: 'Mentorias',             category_color: '#86EFAC', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-30' },
  { id: 't04', description: 'Salários equipe — Maio',           amount: 18_000, type: 'expense', status: 'confirmed', category_id: 'e5', category_name: 'Equipe / Salários',     category_color: '#FCD34D', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-29' },
  { id: 't05', description: 'Assinatura HotSmart + Guru',       amount:   890,  type: 'expense', status: 'confirmed', category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-28' },
  { id: 't06', description: 'Curso Liderança B2B — Curitiba',   amount: 21_600, type: 'income',  status: 'confirmed', category_id: 'r1', category_name: 'Cursos Presenciais',    category_color: '#22C55E', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-25', event_id: 'ev4', event_name: 'Treinamento Corporativo SP',  event_city: 'São Paulo'      },
  { id: 't07', description: 'Locação espaço Curitiba',          amount:  4_500, type: 'expense', status: 'confirmed', category_id: 'e3', category_name: 'Locação de Espaço',     category_color: '#DC2626', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-24', event_id: 'ev2', event_name: 'Workshop Liderança B2B',     event_city: 'Curitiba'       },
  { id: 't08', description: 'Licença CRM Externo',              amount:  1_200, type: 'expense', status: 'pending',   category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-22' },
  { id: 't09', description: 'Consultoria Empresa Alpha',        amount: 15_000, type: 'income',  status: 'confirmed', category_id: 'r4', category_name: 'Consultoria B2B',       category_color: '#16A34A', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-20' },
  { id: 't10', description: 'Material Didático — Impressão',    amount:  2_350, type: 'expense', status: 'confirmed', category_id: 'e8', category_name: 'Material Didático',     category_color: '#FB923C', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-18', event_id: 'ev4', event_name: 'Treinamento Corporativo SP',  event_city: 'São Paulo'      },
  { id: 't11', description: 'Cursos Online — Plataforma',       amount:  8_900, type: 'income',  status: 'confirmed', category_id: 'r2', category_name: 'Cursos Online',         category_color: '#4ADE80', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-15' },
  { id: 't12', description: 'Alimentação evento SP',            amount:  3_200, type: 'expense', status: 'confirmed', category_id: 'e4', category_name: 'Alimentação',           category_color: '#F59E0B', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-14', event_id: 'ev4', event_name: 'Treinamento Corporativo SP',  event_city: 'São Paulo'      },
  { id: 't13', description: 'Mentoria Individual VIP',          amount:  5_000, type: 'income',  status: 'pending',   category_id: 'r3', category_name: 'Mentorias',             category_color: '#86EFAC', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-12' },
  { id: 't14', description: 'Tráfego Google Ads',               amount:  3_800, type: 'expense', status: 'confirmed', category_id: 'e1', category_name: 'Tráfego Pago',          category_color: '#EF4444', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-10' },
  { id: 't15', description: 'Licença Software Alta Office',     amount:  4_500, type: 'income',  status: 'confirmed', category_id: 'r5', category_name: 'Licenças Software',     category_color: '#15803D', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-08' },
]

// ─── Pending bills (contas a pagar / receber) ────────────────────────────────
export const mockPendingBills: Transaction[] = [
  { id: 'p01', description: 'Aluguel escritório — Junho',          amount:  3_500, type: 'expense', status: 'pending', category_id: 'e3', category_name: 'Locação de Espaço',      category_color: '#DC2626', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-06-01', due_date: '2026-06-10' },
  { id: 'p02', description: 'Fornecedor gráfica — Material',        amount:  1_800, type: 'expense', status: 'pending', category_id: 'e8', category_name: 'Material Didático',       category_color: '#FB923C', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-28', due_date: '2026-06-05' },
  { id: 'p03', description: 'Licença CRM Externo',                  amount:  1_200, type: 'expense', status: 'pending', category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-05-22', due_date: '2026-06-22' },
  { id: 'p04', description: 'Google Workspace — Renovação',         amount:    420, type: 'expense', status: 'pending', category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', date: '2026-06-01', due_date: '2026-07-01' },
  { id: 'p05', description: 'Mentoria Individual VIP',              amount:  5_000, type: 'income',  status: 'pending', category_id: 'r3', category_name: 'Mentorias',              category_color: '#86EFAC', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-12', due_date: '2026-06-12' },
  { id: 'p06', description: 'Consultoria Empresa Beta — Parcela 2/3', amount: 8_000, type: 'income', status: 'pending', category_id: 'r4', category_name: 'Consultoria B2B',      category_color: '#16A34A', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-15', due_date: '2026-06-15' },
  { id: 'p07', description: 'Consultoria Empresa Beta — Parcela 3/3', amount: 8_000, type: 'income', status: 'pending', category_id: 'r4', category_name: 'Consultoria B2B',      category_color: '#16A34A', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-05-15', due_date: '2026-07-15' },
  { id: 'p08', description: 'Alta Conference 2026 — Inscrições',   amount: 18_600, type: 'income',  status: 'pending', category_id: 'r1', category_name: 'Cursos Presenciais',    category_color: '#22C55E', bank_account_id: '1', bank_account_name: 'Conta Principal',    date: '2026-06-01', due_date: '2026-07-10' },
]

// ─── Recurring payments ───────────────────────────────────────────────────────
export type RecurringFrequency = 'weekly' | 'monthly' | 'yearly'

export interface RecurringPayment {
  id: string
  description: string
  type: TransactionType
  amount: number
  frequency: RecurringFrequency
  next_date: string
  category_id: string
  category_name: string
  category_color: string
  bank_account_id: string
  bank_account_name: string
  is_active: boolean
  notes?: string
}

export const mockRecurring: RecurringPayment[] = [
  { id: 'rec1', description: 'Salários equipe',          type: 'expense', amount: 18_000, frequency: 'monthly', next_date: '2026-06-29', category_id: 'e5', category_name: 'Equipe / Salários',      category_color: '#FCD34D', bank_account_id: '1', bank_account_name: 'Conta Principal',    is_active: true  },
  { id: 'rec2', description: 'Assinatura HotSmart + Guru', type: 'expense', amount: 890,  frequency: 'monthly', next_date: '2026-06-28', category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', is_active: true  },
  { id: 'rec3', description: 'Google Workspace',         type: 'expense', amount:   420, frequency: 'monthly', next_date: '2026-07-01', category_id: 'e6', category_name: 'Software / Ferramentas', category_color: '#A78BFA', bank_account_id: '2', bank_account_name: 'Conta Operacional', is_active: true  },
  { id: 'rec4', description: 'Tráfego Meta Ads',         type: 'expense', amount: 8_200, frequency: 'monthly', next_date: '2026-07-01', category_id: 'e1', category_name: 'Tráfego Pago',          category_color: '#EF4444', bank_account_id: '2', bank_account_name: 'Conta Operacional', is_active: false },
  { id: 'rec5', description: 'Licença Software Alta Office', type: 'income', amount: 4_500, frequency: 'monthly', next_date: '2026-07-08', category_id: 'r5', category_name: 'Licenças Software',  category_color: '#15803D', bank_account_id: '1', bank_account_name: 'Conta Principal',    is_active: true  },
  { id: 'rec6', description: 'Relatório semanal — Consultoria Alfa', type: 'income', amount: 2_500, frequency: 'weekly', next_date: '2026-06-07', category_id: 'r4', category_name: 'Consultoria B2B', category_color: '#16A34A', bank_account_id: '1', bank_account_name: 'Conta Principal', is_active: true },
]

// ─── Monthly summary ──────────────────────────────────────────────────────────
export type MonthlyEntry = { month: string; income: number; expense: number; result: number }

export const mockMonthlyData2025: MonthlyEntry[] = [
  { month: 'Jan/25', income: 45_200,  expense: 22_100, result:  23_100 },
  { month: 'Fev/25', income: 52_800,  expense: 24_300, result:  28_500 },
  { month: 'Mar/25', income: 48_500,  expense: 21_800, result:  26_700 },
  { month: 'Abr/25', income: 65_000,  expense: 28_400, result:  36_600 },
  { month: 'Mai/25', income: 71_200,  expense: 30_900, result:  40_300 },
  { month: 'Jun/25', income: 63_400,  expense: 26_200, result:  37_200 },
  { month: 'Jul/25', income: 55_000,  expense: 24_800, result:  30_200 },
  { month: 'Ago/25', income: 78_500,  expense: 31_200, result:  47_300 },
  { month: 'Set/25', income: 82_300,  expense: 33_400, result:  48_900 },
  { month: 'Out/25', income: 74_100,  expense: 29_600, result:  44_500 },
  { month: 'Nov/25', income: 90_800,  expense: 36_200, result:  54_600 },
  { month: 'Dez/25', income: 95_500,  expense: 38_100, result:  57_400 },
]

export const mockMonthlyData: MonthlyEntry[] = [
  { month: 'Jan/26', income: 61_500,  expense: 27_200, result:  34_300 },
  { month: 'Fev/26', income: 74_200,  expense: 31_400, result:  42_800 },
  { month: 'Mar/26', income: 68_300,  expense: 29_100, result:  39_200 },
  { month: 'Abr/26', income: 91_500,  expense: 37_800, result:  53_700 },
  { month: 'Mai/26', income: 83_000,  expense: 34_120, result:  48_880 },
  { month: 'Jun/26', income: 87_300,  expense: 34_120, result:  53_180 },
]

export const mockMonthlyDataByYear: Record<number, MonthlyEntry[]> = {
  2025: mockMonthlyData2025,
  2026: mockMonthlyData,
}

// ─── DRE categories breakdown ─────────────────────────────────────────────────
export const mockDRECategories = {
  income: [
    { name: 'Cursos Presenciais', values: [28000, 35000, 22000, 48000, 56400, 34800] },
    { name: 'Cursos Online',      values: [12000, 14000, 18000, 16000, 8900,  14000] },
    { name: 'Mentorias',          values: [ 8000, 10000,  9000, 12000, 17500, 12500] },
    { name: 'Consultoria B2B',    values: [ 9000,  8200, 12000, 10000, 15000, 21500] },
    { name: 'Licenças Software',  values: [ 4500,  7000,  7300,  5500,  5200,  4500] },
  ],
  expense: [
    { name: 'Equipe / Salários',      values: [15000, 16000, 16000, 18000, 18000, 18000] },
    { name: 'Tráfego Pago',           values: [ 5000,  6500,  5500,  8000, 12000, 8200] },
    { name: 'Locação de Espaço',      values: [ 3000,  4000,  2500,  5000,  4500,  3000] },
    { name: 'Alimentação',            values: [ 1500,  2000,  1800,  2500,  3200,  1500] },
    { name: 'Software / Ferramentas', values: [ 1200,  1200,  1200,  1300,  2090,  1800] },
    { name: 'Material Didático',      values: [  700,   700,   700,  1500,  2350,  1000] },
    { name: 'Marketing',              values: [  800,  1000,  1400,  1500,   980,   620] },
  ],
}
