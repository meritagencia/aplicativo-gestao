import ProdutosModule from '@/features/financial/components/Produtos'

export default function ProdutosPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontSize: '1.5rem', fontWeight: 300, letterSpacing: '-0.02em',
          color: 'var(--text-primary)', marginBottom: 4,
        }}>
          Produtos
        </h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Gerencie suas linhas de produto, turmas e compare resultados entre eventos.
        </p>
      </div>
      <ProdutosModule />
    </div>
  )
}
