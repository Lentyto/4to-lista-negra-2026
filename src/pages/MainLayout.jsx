import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { getNow, getIsSimulating } from '../lib/timeManager'
import Sidebar from '../components/Sidebar'
import DashboardView from './DashboardView'
import MapView from './MapView'
import StatusView from './StatusView'
import CalendarView from './CalendarView'
import StrikeView from './StrikeView'

const views = {
    dashboard: { title: 'Dashboard', component: DashboardView },
    map: { title: 'Mapa', component: MapView },
    status: { title: 'Estado en Vivo', component: StatusView },
    calendar: { title: 'Calendario', component: CalendarView },
    strike: { title: 'Strike Planner', component: StrikeView },
}

export default function MainLayout() {
    const [activeView, setActiveView] = useState('dashboard')
    const [clock, setClock] = useState('')
    const [date, setDate] = useState('')
    const [adminEmail, setAdminEmail] = useState('')

    useEffect(() => {
        supabase.auth.getUser().then(({ data: { user } }) => {
            if (user) setAdminEmail(user.email)
        })
    }, [])

    useEffect(() => {
        function tick() {
            const now = getNow()
            const t = now.toLocaleTimeString('es-CL', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
            const d = now.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            setClock(t + (getIsSimulating() ? ' (SIM)' : ''))
            setDate(d.charAt(0).toUpperCase() + d.slice(1))
        }
        tick()
        const id = setInterval(tick, 1000)
        window.addEventListener('timeUpdated', tick)
        return () => { clearInterval(id); window.removeEventListener('timeUpdated', tick) }
    }, [])

    const ActiveComponent = views[activeView]?.component || DashboardView
    const title = views[activeView]?.title || 'Dashboard'

    return (
        <div className="flex h-screen">
            <Sidebar activeView={activeView} onViewChange={setActiveView} adminEmail={adminEmail} />

            <main className="flex-1 flex flex-col overflow-y-auto">
                {/* Header */}
                <header className="flex justify-between items-center px-6 py-3 border-b border-[var(--color-border)] bg-[var(--color-primary)]/85 backdrop-blur-sm sticky top-0 z-10">
                    <h1 className="text-base tracking-wider">{title}</h1>
                    <div className="text-right">
                        <div className={`font-[var(--font-mono)] text-lg tracking-wider ${getIsSimulating() ? 'text-[var(--color-status-red)]' : 'text-[var(--color-accent)]'}`}>
                            {clock}
                        </div>
                        <div className="font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] tracking-wider">{date}</div>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 p-6">
                    <ActiveComponent />
                </div>
            </main>
        </div>
    )
}
