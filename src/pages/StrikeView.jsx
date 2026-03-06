import { useState, useEffect, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import { getSchedule, cohorts, cohortMainRooms, dayNames } from '../lib/scheduleStore'
import { getNow } from '../lib/timeManager'

function mergeStrikeBlocks(blocks) {
    blocks.sort((a, b) => {
        if (a.day !== b.day) return a.day - b.day
        if (a.roomName !== b.roomName) return a.roomName.localeCompare(b.roomName)
        return a.startTime.localeCompare(b.startTime)
    })
    const merged = []
    let curr = null
    blocks.forEach(b => {
        if (!curr) { curr = { ...b } }
        else {
            const same = curr.day === b.day && curr.roomName === b.roomName
            const adj = curr.endTime === b.startTime ||
                ((parseInt(b.startTime.split(':')[0]) * 60 + parseInt(b.startTime.split(':')[1])) -
                    (parseInt(curr.endTime.split(':')[0]) * 60 + parseInt(curr.endTime.split(':')[1])) <= 5)
            const r1 = curr.reason.toLowerCase(), r2 = b.reason.toLowerCase()
            const sameR = ((r1.includes('deporte') || r1.includes('efis')) && (r2.includes('deporte') || r2.includes('efis'))) || r1 === r2
            if (same && adj && sameR) { curr.endTime = b.endTime }
            else { merged.push(curr); curr = { ...b } }
        }
    })
    if (curr) merged.push(curr)
    return merged
}

export default function StrikeView() {
    const [blocks, setBlocks] = useState([])

    const analyze = useCallback(() => {
        const now = getNow()
        const empty = []
        cohorts.forEach(cid => {
            const sched = getSchedule(cid)
            const room = cohortMainRooms[cid] || `Sala ${cid}`
            sched.forEach(b => {
                const subj = b.subject.toLowerCase()
                if (subj.includes('deporte') || subj.includes('efis') || b.isElective) {
                    empty.push({ cohort: cid, roomName: room, day: b.day, startTime: b.startTime, endTime: b.endTime, reason: b.subject })
                }
            })
        })
        setBlocks(mergeStrikeBlocks(empty))
    }, [])

    useEffect(() => {
        analyze()
        window.addEventListener('scheduleUpdated', analyze)
        return () => window.removeEventListener('scheduleUpdated', analyze)
    }, [analyze])

    // Group by room
    const grouped = {}
    blocks.forEach(b => { if (!grouped[b.roomName]) grouped[b.roomName] = []; grouped[b.roomName].push(b) })

    // Time axis
    const timeLabels = []
    for (let h = 8; h <= 17; h++) {
        timeLabels.push(
            <div key={h} className="absolute w-full text-right pr-2 font-[var(--font-mono)] text-[0.55rem] text-[var(--color-text-muted)] -translate-y-1/2"
                style={{ top: `${(h * 60) - 480}px` }}>
                {String(h).padStart(2, '0')}:00
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg">Análisis de Strike</h2>
                <button onClick={analyze} className="btn-primary text-xs flex items-center gap-1 cursor-pointer">
                    <RefreshCw className="w-3.5 h-3.5" /> Actualizar
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 items-start">
                {/* List */}
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-4 w-full lg:max-w-[300px]">
                    <h3 className="text-sm mb-3">Salas sin Alumnos</h3>
                    <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
                        {Object.keys(grouped).length === 0 ? (
                            <p className="text-[var(--color-text-muted)] text-xs">No hay ventanas libres detectadas.</p>
                        ) : (
                            Object.entries(grouped).map(([room, rBlocks]) => (
                                <div key={room} className="bg-[var(--color-primary)] border border-[var(--color-border)] rounded p-3">
                                    <div className="font-[var(--font-mono)] text-[var(--color-status-green)] text-sm border-b border-[var(--color-border)] pb-1 mb-2 tracking-wider">{room}</div>
                                    <ul className="space-y-1">
                                        {rBlocks.map((b, i) => (
                                            <li key={i} className="flex justify-between items-center text-xs">
                                                <span className="font-semibold">{dayNames[b.day]}</span>
                                                <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--color-text-muted)]">
                                                    {b.startTime} - {b.endTime} <span className="text-[0.55rem]">({b.cohort})</span>
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Calendar overlay */}
                <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-4 flex-1 w-full">
                    <h3 className="text-sm mb-3">Mapa de Superposición</h3>
                    <div className="border border-[var(--color-border)] rounded overflow-y-auto relative" style={{ height: '550px' }}>
                        <div className="grid sticky top-0 z-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]"
                            style={{ gridTemplateColumns: '60px repeat(5, 1fr)' }}>
                            <div className="border-r border-[var(--color-border)]" />
                            {dayNames.slice(1).map(d => (
                                <div key={d} className="py-2 text-center font-[var(--font-mono)] text-[0.6rem] uppercase tracking-wider text-[var(--color-text-muted)] border-r border-[var(--color-border)] last:border-r-0">
                                    {d}
                                </div>
                            ))}
                        </div>
                        <div className="calendar-body grid relative" style={{ gridTemplateColumns: '60px repeat(5, 1fr)', height: '570px' }}>
                            <div className="border-r border-[var(--color-border)] relative bg-[var(--color-primary)]">{timeLabels}</div>
                            {[1, 2, 3, 4, 5].map(day => (
                                <div key={day} className="border-r border-[var(--color-border)] last:border-r-0 relative">
                                    {blocks.filter(b => b.day === day).map((b, i) => {
                                        const [sH, sM] = b.startTime.split(':').map(Number)
                                        const [eH, eM] = b.endTime.split(':').map(Number)
                                        const top = Math.max(0, sH * 60 + sM - 480)
                                        const height = Math.max(10, eH * 60 + eM - (sH * 60 + sM))
                                        return (
                                            <div key={i} className="strike-block" style={{ top: `${top}px`, height: `${height}px` }}>
                                                <span className="font-bold">{b.roomName}</span>
                                                <span className="opacity-90">{b.reason} ({b.cohort})</span>
                                            </div>
                                        )
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
