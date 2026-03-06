import { useState, useEffect, useCallback, useRef } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { getSchedule, deleteBlock } from '../lib/scheduleStore'
import { getNow, getIsSimulating } from '../lib/timeManager'
import AddBlockModal from '../components/AddBlockModal'

const DAYS = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']

function mergeBlocks(blocks) {
    const sorted = [...blocks].sort((a, b) => a.day !== b.day ? a.day - b.day : a.startTime.localeCompare(b.startTime))
    const merged = []
    let curr = null
    sorted.forEach(b => {
        if (!curr) {
            curr = { ...b, originalIds: [b.id] }
        } else {
            const sameDay = curr.day === b.day
            const sameSub = curr.subject.toLowerCase() === b.subject.toLowerCase()
            const adj = curr.endTime === b.startTime ||
                ((parseInt(b.startTime.split(':')[0]) * 60 + parseInt(b.startTime.split(':')[1])) -
                    (parseInt(curr.endTime.split(':')[0]) * 60 + parseInt(curr.endTime.split(':')[1])) <= 5)
            if (sameDay && sameSub && adj) {
                curr.endTime = b.endTime
                curr.originalIds.push(b.id)
            } else {
                merged.push(curr)
                curr = { ...b, originalIds: [b.id] }
            }
        }
    })
    if (curr) merged.push(curr)
    return merged
}

export default function CalendarView() {
    const [cohort, setCohort] = useState('9P')
    const [blocks, setBlocks] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [tick, setTick] = useState(0)
    const lineRef = useRef(null)

    const refresh = useCallback(() => {
        setBlocks(mergeBlocks(getSchedule(cohort)))
    }, [cohort])

    useEffect(() => {
        refresh()
        window.addEventListener('scheduleUpdated', refresh)
        return () => window.removeEventListener('scheduleUpdated', refresh)
    }, [refresh])

    // Time indicator
    useEffect(() => {
        function updateLine() {
            if (!lineRef.current) return
            const now = getNow()
            const day = now.getDay()
            if (day >= 1 && day <= 5) {
                const mins = now.getHours() * 60 + now.getMinutes()
                if (mins >= 480 && mins <= 1050) {
                    lineRef.current.style.top = `${mins - 480}px`
                    lineRef.current.style.display = 'block'
                } else {
                    lineRef.current.style.display = 'none'
                }
            } else {
                lineRef.current.style.display = 'none'
            }
            setTick(t => t + 1)
        }
        updateLine()
        const id = setInterval(updateLine, 10000)
        window.addEventListener('timeUpdated', updateLine)
        return () => { clearInterval(id); window.removeEventListener('timeUpdated', updateLine) }
    }, [])

    function handleDelete(ids) {
        if (confirm('¿Eliminar este bloque' + (ids.length > 1 ? ' (y sus partes fusionadas)' : '') + '?')) {
            ids.forEach(id => deleteBlock(cohort, id))
        }
    }

    // Time axis labels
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
            <div className="flex justify-between items-center mb-3">
                <select value={cohort} onChange={e => setCohort(e.target.value)} className="admin-input w-auto text-sm py-1.5 px-3">
                    <option value="9D">9º D</option>
                    <option value="9P">9º P</option>
                    <option value="10P">10º P</option>
                    <option value="10B">10º B</option>
                    <option value="3M-A">3° Medio A</option>
                    <option value="3M-B">3° Medio B</option>
                    <option value="4M-A">4° Medio A</option>
                    <option value="4M-B">4° Medio B</option>
                </select>
                <button onClick={() => setShowModal(true)} className="btn-primary text-xs flex items-center gap-1 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Añadir Bloque
                </button>
            </div>

            <div className="border border-[var(--color-border)] rounded bg-[var(--color-surface)] overflow-y-auto relative" style={{ height: '600px' }}>
                {/* Header */}
                <div className="grid sticky top-0 z-20 bg-[var(--color-surface)] border-b border-[var(--color-border)]"
                    style={{ gridTemplateColumns: '60px repeat(5, 1fr)' }}>
                    <div className="border-r border-[var(--color-border)]" />
                    {DAYS.slice(1).map(d => (
                        <div key={d} className="py-2 text-center font-[var(--font-mono)] text-[0.6rem] uppercase tracking-wider text-[var(--color-text-muted)] border-r border-[var(--color-border)] last:border-r-0">
                            {d}
                        </div>
                    ))}
                </div>

                {/* Body */}
                <div className="calendar-body grid relative" style={{ gridTemplateColumns: '60px repeat(5, 1fr)', height: '570px' }}>
                    {/* Time axis */}
                    <div className="border-r border-[var(--color-border)] relative bg-[var(--color-primary)]">
                        {timeLabels}
                    </div>

                    {/* Day columns */}
                    {[1, 2, 3, 4, 5].map(day => (
                        <div key={day} className="border-r border-[var(--color-border)] last:border-r-0 relative">
                            {blocks.filter(b => b.day === day).map(block => {
                                const [sH, sM] = block.startTime.split(':').map(Number)
                                const [eH, eM] = block.endTime.split(':').map(Number)
                                const top = Math.max(0, sH * 60 + sM - 480)
                                const height = Math.max(10, eH * 60 + eM - (sH * 60 + sM))
                                return (
                                    <div key={block.id} className={`calendar-block ${block.isElective ? 'is-elective' : ''}`}
                                        style={{ top: `${top}px`, height: `${height}px` }}>
                                        <span className="font-[var(--font-mono)] text-[0.55rem] text-[var(--color-text-muted)]">{block.startTime} - {block.endTime}</span>
                                        <span className="font-bold text-[0.65rem]">{block.subject}</span>
                                        <span className="text-[0.55rem] text-[var(--color-text-muted)]">{block.location}</span>
                                        <button
                                            onClick={() => handleDelete(block.originalIds)}
                                            className="absolute top-1 right-1 opacity-0 hover:opacity-100 bg-red-500/20 text-[var(--color-status-red)] border-none rounded-sm p-0.5 cursor-pointer transition-opacity"
                                            style={{ transition: 'opacity 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                            onMouseLeave={e => e.currentTarget.style.opacity = 0}
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    ))}

                    {/* Time line */}
                    <div ref={lineRef} className="absolute left-[60px] right-0 h-0.5 bg-[var(--color-accent)] z-10 pointer-events-none" style={{ display: 'none' }}>
                        <div className="absolute -left-1 -top-1 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)]" />
                    </div>
                </div>
            </div>

            {showModal && <AddBlockModal cohortId={cohort} onClose={() => setShowModal(false)} />}
        </div>
    )
}
