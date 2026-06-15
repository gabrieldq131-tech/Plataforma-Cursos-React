import { useState } from "react"
import { Nav } from "./components/Nav"
import { Sidebar } from "./components/Sidebar"
import { AppRouter } from "./routers/app.routers"

function App() {
  const [sidebarAberta, setSidebarAberta] = useState(true)

  return (
    <>
      <Nav onToggle={() => setSidebarAberta(prev => !prev)} />
      <div className="d-flex" style={{ minHeight: '100vh' }}>
        <Sidebar aberta={sidebarAberta} />
        <main className="flex-grow-1">
          <AppRouter />
        </main>
      </div>
    </>
  )
}

export default App
