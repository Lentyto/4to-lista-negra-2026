import { useState, useEffect, useCallback } from 'react'
import { getNow } from '../lib/timeManager'
import { getCurrentStatus } from '../lib/statusEngine'
import { getSchedule, cohorts } from '../lib/scheduleStore'
import { Users, DoorOpen, Coffee, HelpCircle } from 'lucide-react'

const iconMap = { RED: Users, GREEN: DoorOpen, BLUE: Coffee, OFF: HelpCircle }

export default function StatusView() {
    const [statuses, setStatuses] = useState([])

    const update = useCallback(() => {
        const now = getNow()
        setStatuses(cohorts.map(c => ({ cohort: c, ...getCurrentStatus(c, getSchedule(c), now) })))
    }, [])

    useEffect(() => {
        update()
        const id = setInterval(update, 30000)
        window.addEventListener('scheduleUpdated', update)
        window.addEventListener('timeUpdated', update)
        return () => {
            clearInterval(id)
            window.removeEventListener('scheduleUpdated', update)
            window.removeEventListener('timeUpdated', update)
        }
    }, [update])

    const cardClass = s =>
        s === 'RED' ? 'card-red' : s === 'GREEN' ? 'card-green' : s === 'BLUE' ? 'card-blue' : 'card-off'

    const msgClass = s =>
        s === 'RED' ? 'text-[var(--color-status-red)]' : s === 'GREEN' ? 'text-[var(--color-status-green)]' : s === 'BLUE' ? 'text-[var(--color-status-blue)]' : 'text-[var(--color-text-muted)]'

    return (
        <div>
            <h2 className="text-lg mb-4">Estado de Cursos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {statuses.map(s => {
                    const Icon = iconMap[s.state] || HelpCircle
                    return (
                        <div key={s.cohort} className={`bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-4 ${cardClass(s.state)} transition-all hover:-translate-y-0.5 hover:shadow-lg`}>
                            <div className="flex justify-between items-center pb-2 mb-2 border-b border-[var(--color-border)]">
                                <h3 className="text-sm">{s.cohort.replace('M-', '° Medio ')}</h3>
                                <Icon className="w-4 h-4 text-[var(--color-text-muted)]" />
                            </div>
                            <p className={`font-medium text-sm ${msgClass(s.state)}`}>{s.message}</p>
                            {s.block?.teacher && (
                                <p className="text-xs text-[var(--color-text-muted)] mt-1">👤 {s.block.teacher}</p>
                            )}
                            {s.block?.isElective && (
                                <span className="inline-block mt-1 px-2 py-0.5 text-[0.6rem] font-[var(--font-mono)] uppercase tracking-wider bg-purple-500/15 text-purple-400 rounded-sm">
                                    Electivo
                                </span>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
