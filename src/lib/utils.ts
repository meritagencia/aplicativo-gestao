import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency = 'BRL'): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(value)
}

export function formatDate(dateStr: string, opts?: Intl.DateTimeFormatOptions): string {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('pt-BR', opts ?? {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export function formatDateShort(dateStr: string): string {
  return formatDate(dateStr, { day: '2-digit', month: 'short' })
}

export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Hoje'
  if (diffDays === 1) return 'Amanhã'
  if (diffDays === -1) return 'Ontem'
  if (diffDays > 1) return `em ${diffDays} dias`
  return `${Math.abs(diffDays)} dias atrás`
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

export function percentage(value: number, total: number): number {
  if (!total) return 0
  return Math.min(100, Math.round((value / total) * 100))
}

export function truncate(str: string, length = 40): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '…'
}

export const PRIORITY_LABELS = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
  urgent: 'Urgente',
} as const

export const PRIORITY_COLORS = {
  low:    'badge-neutral',
  medium: 'badge-primary',
  high:   'badge-warning',
  urgent: 'badge-danger',
} as const

export const STATUS_LABELS = {
  todo:        'A fazer',
  in_progress: 'Em andamento',
  review:      'Revisão',
  done:        'Concluído',
} as const

export const LEAD_STAGE_LABELS = {
  new:         'Novo',
  qualified:   'Qualificado',
  proposal:    'Proposta',
  negotiation: 'Negociação',
  won:         'Ganho',
  lost:        'Perdido',
} as const

export const EVENT_STATUS_LABELS = {
  planned:     'Planejado',
  in_progress: 'Em andamento',
  finished:    'Finalizado',
  cancelled:   'Cancelado',
} as const

export const CHANNEL_LABELS = {
  whatsapp: 'WhatsApp',
  email:    'E-mail',
  sms:      'SMS',
} as const
