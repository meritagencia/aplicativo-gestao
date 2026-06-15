import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Dashboard     from '@/pages/Dashboard'
import Financeiro    from '@/pages/Financeiro'
import Eventos       from '@/pages/Eventos'
import CRM          from '@/pages/CRM'
import Tarefas      from '@/pages/Tarefas'
import Projetos     from '@/pages/Projetos'
import Disparos     from '@/pages/Disparos'
import Configuracoes from '@/pages/Configuracoes'
import Produtos      from '@/pages/Produtos'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index        element={<Dashboard />}     />
          <Route path="financeiro"    element={<Financeiro />}    />
          <Route path="produtos"      element={<Produtos />}      />
          <Route path="eventos"       element={<Eventos />}       />
          <Route path="crm"           element={<CRM />}           />
          <Route path="tarefas"       element={<Tarefas />}       />
          <Route path="projetos"      element={<Projetos />}      />
          <Route path="disparos"      element={<Disparos />}      />
          <Route path="configuracoes" element={<Configuracoes />} />
          <Route path="*"             element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
