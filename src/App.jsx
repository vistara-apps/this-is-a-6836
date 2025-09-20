import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { GuildProvider } from './context/GuildContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Events from './pages/Events'
import Forums from './pages/Forums'
import Sponsors from './pages/Sponsors'
import Settings from './pages/Settings'

function App() {
  return (
    <GuildProvider>
      <div className="min-h-screen gradient-bg">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<Members />} />
            <Route path="/events" element={<Events />} />
            <Route path="/forums" element={<Forums />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      </div>
    </GuildProvider>
  )
}

export default App