import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  return (
    <>
      {/* Background effects */}
      <div className="app-bg">
        <div className="stars" />
        <div className="glow-top" />
        <div className="glow-bottom-right" />
      </div>

      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Topbar />
          <main className="page-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  )
}
