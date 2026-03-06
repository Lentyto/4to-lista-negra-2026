import { useState, useEffect, useCallback } from 'react'
import { getNow, getIsSimulating } from '../lib/timeManager'
import { getCurrentStatus } from '../lib/statusEngine'
import { getSchedule, cohorts } from '../lib/scheduleStore'

export default function DashboardView() {
    const [counts, setCounts] = useState({ green: 0, blue: 0, red: 0 })
    const [nextStrike, setNextStrike] = useState(null)

    const update = useCallback(() => {
        const now = getNow()
        let g = 0, b = 0, r = 0
        cohorts.forEach(c => {
            const s = getCurrentStatus(c, getSchedule(c), now)
            if (s.state === 'GREEN') g++
            else if (s.state === 'BLUE') b++
            else if (s.state === 'RED') r++
        })
        setCounts({ green: g, blue: b, red: r })
    }, [])

    useEffect(() => {
        update()
        const id = setInterval(update, 1000)
        window.addEventListener('scheduleUpdated', update)
        window.addEventListener('timeUpdated', update)
        return () => {
            clearInterval(id)
            window.removeEventListener('scheduleUpdated', update)
            window.removeEventListener('timeUpdated', update)
        }
    }, [update])

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Summary */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-5">
                <h3 className="font-[var(--font-mono)] text-[0.65rem] uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Resumen Actual</h3>
                <p className="text-sm mt-1">Salas Vacías (Verde): <span className="text-[var(--color-status-green)] font-semibold">{counts.green}</span></p>
                <p className="text-sm mt-1">En Recreo (Azul): <span className="text-[var(--color-status-blue)] font-semibold">{counts.blue}</span></p>
                <p className="text-sm mt-1">Ocupadas (Rojo): <span className="text-[var(--color-status-red)] font-semibold">{counts.red}</span></p>
            </div>

            {/* Next strike */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-5">
                <h3 className="font-[var(--font-mono)] text-[0.65rem] uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Próximo Salto Óptimo</h3>
                <div className="font-[var(--font-mono)] text-2xl text-[var(--color-accent)] tracking-wider">
                    --:--
                </div>
                <p className="font-[var(--font-mono)] text-[0.65rem] text-[var(--color-text-muted)] mt-1">Calculando...</p>
            </div>
        </div>
    )
}
