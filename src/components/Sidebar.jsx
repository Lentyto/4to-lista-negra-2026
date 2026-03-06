import { Skull, LayoutDashboard, Map, List, Calendar, Target, LogOut } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'
import { getIsSimulating, setSimulatedDayTime, stopSimulation } from '../lib/timeManager'
import { useState } from 'react'

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Mapa', icon: Map },
    { id: 'status', label: 'Estado', icon: List },
    { id: 'calendar', label: 'Calendario', icon: Calendar },
    { id: 'strike', label: 'Strike', icon: Target },
]

export default function Sidebar({ activeView, onViewChange, adminEmail }) {
    const navigate = useNavigate()
    const [debugDay, setDebugDay] = useState('1')
    const [debugTime, setDebugTime] = useState('')

    async function handleLogout() {
        await supabase.auth.signOut()
        navigate('/login', { replace: true })
    }

    function handleSimulate() {
        if (debugDay && debugTime) {
            setSimulatedDayTime(parseInt(debugDay), debugTime)
        }
    }

    return (
        <nav className="w-[160px] bg-[var(--color-surface)] border-r border-[var(--color-border)] flex flex-col flex-shrink-0">
            {/* Logo */}
            <div className="flex items-center gap-2 px-4 py-4 border-b border-[var(--color-border)]">
                <Skull className="w-5 h-5 text-[var(--color-accent)]" />
                <h2 className="font-[var(--font-heading)] text-[0.85rem] text-white tracking-wider leading-tight">
                    LISTA<br />NEGRA
                </h2>
            </div>

            {/* Admin badge */}
            {adminEmail && (
                <p className="px-3 py-1 font-[var(--font-mono)] text-[0.5rem] text-[var(--color-status-green)] tracking-wider truncate">
                    ● {adminEmail}
                </p>
            )}

            {/* Nav */}
            <div className="flex-1 py-3 px-2 space-y-0.5">
                {navItems.map(item => {
                    const Icon = item.icon
                    const isActive = activeView === item.id
                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded text-[0.7rem] font-[var(--font-body)] tracking-wider uppercase cursor-pointer border-none transition-colors
                ${isActive
                                    ? 'bg-[var(--color-accent)] text-white'
                                    : 'bg-transparent text-[var(--color-text-muted)] hover:text-white hover:bg-[var(--color-surface-light)]'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    )
                })}
            </div>

            {/* Debug Time Travel */}
            <div className="px-3 py-2 border-t border-[var(--color-border)] space-y-2">
                <h3 className="font-[var(--font-mono)] text-[0.5rem] uppercase text-[var(--color-text-muted)] tracking-wider">
                    Time Travel
                </h3>
                <select
                    value={debugDay} onChange={e => setDebugDay(e.target.value)}
                    className="admin-input text-xs py-1"
                >
                    <option value="1">Lunes</option>
                    <option value="2">Martes</option>
                    <option value="3">Miércoles</option>
                    <option value="4">Jueves</option>
                    <option value="5">Viernes</option>
                </select>
                <input
                    type="time" value={debugTime} onChange={e => setDebugTime(e.target.value)}
                    className="admin-input text-xs py-1"
                />
                <div className="flex gap-1">
                    <button onClick={handleSimulate} className="btn-primary text-[0.55rem] py-1 px-2 cursor-pointer">Simular</button>
                    <button onClick={() => stopSimulation()} className="btn-outline text-[0.55rem] py-1 px-2 cursor-pointer">Reset</button>
                </div>
            </div>

            {/* Logout */}
            <div className="px-3 py-2 border-t border-[var(--color-border)]">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 bg-transparent border border-[var(--color-border)] text-[var(--color-text-muted)] font-[var(--font-body)] text-[0.65rem] uppercase tracking-wider rounded cursor-pointer hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                </button>
            </div>
        </nav>
    )
}
