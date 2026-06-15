export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// ─── Auth / Users ────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'manager' | 'consultant' | 'sdr' | 'viewer'

export interface Profile {
  id: string
  full_name: string
  email: string
  role: UserRole
  avatar_url?: string
  created_at: string
}

// ─── Financial ───────────────────────────────────────────────────────────────

export type TransactionType = 'income' | 'expense'
export type TransactionStatus = 'pending' | 'confirmed' | 'cancelled'

export interface BankAccount {
  id: string
  name: string
  bank_name: string
  balance: number
  currency: string
  is_active: boolean
  created_at: string
}

export interface Category {
  id: string
  name: string
  type: TransactionType
  color?: string
  parent_id?: string
  created_at: string
}

export interface Transaction {
  id: string
  description: string
  amount: number
  type: TransactionType
  status: TransactionStatus
  category_id: string
  category?: Category
  bank_account_id: string
  bank_account?: BankAccount
  event_id?: string
  date: string
  due_date?: string
  notes?: string
  created_by: string
  created_at: string
}

// ─── Events ──────────────────────────────────────────────────────────────────

export type EventStatus = 'planned' | 'in_progress' | 'finished' | 'cancelled'

export interface Event {
  id: string
  name: string
  city: string
  state: string
  venue?: string
  start_date: string
  end_date: string
  status: EventStatus
  expected_attendees?: number
  confirmed_attendees?: number
  ticket_price?: number
  expected_revenue?: number
  actual_revenue?: number
  responsible_id: string
  responsible?: Profile
  notes?: string
  post_event_report?: PostEventReport
  created_at: string
}

export interface PostEventReport {
  id: string
  event_id: string
  total_revenue: number
  total_expenses: number
  net_profit: number
  sales_strategy: string[]
  upsell_product?: string
  upsell_qty?: number
  upsell_revenue?: number
  downsell_product?: string
  downsell_qty?: number
  downsell_revenue?: number
  lessons_learned?: string
  created_at: string
}

// ─── CRM / Leads ─────────────────────────────────────────────────────────────

export type LeadSegment = 'b2c' | 'b2b'
export type LeadStage =
  | 'new'
  | 'qualified'
  | 'proposal'
  | 'negotiation'
  | 'won'
  | 'lost'

export type LeadOrigin =
  | 'instagram'
  | 'facebook'
  | 'whatsapp'
  | 'referral'
  | 'event'
  | 'cold_call'
  | 'site'
  | 'other'

export interface Lead {
  id: string
  name: string
  email?: string
  phone?: string
  city?: string
  state?: string
  origin: LeadOrigin
  segment: LeadSegment
  stage: LeadStage
  product_interest?: string
  responsible_id: string
  responsible?: Profile
  notes?: string
  created_at: string
}

export interface Interaction {
  id: string
  lead_id: string
  type: 'call' | 'whatsapp' | 'email' | 'meeting' | 'note'
  summary: string
  created_by: string
  created_at: string
}

export type ContractStatus = 'draft' | 'sent' | 'signed' | 'archived'

export interface Proposal {
  id: string
  lead_id: string
  lead?: Lead
  title: string
  value: number
  scope: string
  deadline?: string
  status: 'draft' | 'sent' | 'accepted' | 'rejected'
  created_at: string
}

export interface Contract {
  id: string
  lead_id: string
  proposal_id?: string
  title: string
  value: number
  status: ContractStatus
  signed_at?: string
  created_at: string
}

// ─── Tasks ───────────────────────────────────────────────────────────────────

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  responsible_id: string
  responsible?: Profile
  due_date?: string
  priority: TaskPriority
  status: TaskStatus
  project_id?: string
  template_id?: string
  subtasks?: Subtask[]
  checklist?: ChecklistItem[]
  created_at: string
}

export interface Subtask {
  id: string
  task_id: string
  title: string
  responsible_id?: string
  due_date?: string
  is_done: boolean
  created_at: string
}

export interface ChecklistItem {
  id: string
  task_id: string
  label: string
  is_done: boolean
}

export interface TaskTemplate {
  id: string
  name: string
  description?: string
  tasks: Partial<Task>[]
  created_by: string
  created_at: string
}

// ─── Projects ────────────────────────────────────────────────────────────────

export type ProjectStatus = 'active' | 'paused' | 'completed' | 'cancelled'
export type ProjectMemberRole = 'leader' | 'collaborator' | 'reviewer'

export interface Project {
  id: string
  name: string
  client?: string
  type?: string
  start_date: string
  end_date?: string
  status: ProjectStatus
  responsible_id: string
  responsible?: Profile
  phases?: ProjectPhase[]
  members?: ProjectMember[]
  progress?: number
  created_at: string
}

export interface ProjectPhase {
  id: string
  project_id: string
  name: string
  start_date?: string
  end_date?: string
  status: 'pending' | 'active' | 'done'
  order: number
}

export interface ProjectMember {
  id: string
  project_id: string
  profile_id: string
  profile?: Profile
  role: ProjectMemberRole
}

// ─── Broadcasts ──────────────────────────────────────────────────────────────

export type BroadcastChannel = 'whatsapp' | 'email' | 'sms'
export type CampaignStatus = 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'

export interface Campaign {
  id: string
  name: string
  channel: BroadcastChannel
  message: string
  status: CampaignStatus
  list_id?: string
  scheduled_at?: string
  sent_at?: string
  total_recipients?: number
  delivered?: number
  opened?: number
  clicked?: number
  created_by: string
  created_at: string
}

export interface Contact {
  id: string
  name: string
  phone?: string
  email?: string
  segment?: LeadSegment
  opt_out: boolean
  tags?: string[]
  created_at: string
}

// ─── Dashboard KPIs ──────────────────────────────────────────────────────────

export interface DashboardKPIs {
  total_cash: number
  monthly_revenue: number
  monthly_revenue_goal?: number
  monthly_expenses: number
  monthly_result: number
  upcoming_events: Event[]
  open_leads_by_stage: Record<LeadStage, number>
  tasks_due_soon: Task[]
}
