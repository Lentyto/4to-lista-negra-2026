import { useState, useEffect, useCallback } from 'react'
import { getNow } from '../lib/timeManager'
import { getCurrentStatus } from '../lib/statusEngine'
import { getSchedule } from '../lib/scheduleStore'

const mapCohorts = ['9D', '9P', '10P', '10B', '3M-A', '3M-B', '4M-A', '4M-B']

function Room({ id, label, cohortId }) {
    const [status, setStatus] = useState({ state: 'OFF', message: 'Sin Datos' })

    const update = useCallback(() => {
        const now = getNow()
        setStatus(getCurrentStatus(cohortId, getSchedule(cohortId), now))
    }, [cohortId])

    useEffect(() => {
        update()
        const iv = setInterval(update, 30000)
        window.addEventListener('scheduleUpdated', update)
        window.addEventListener('timeUpdated', update)
        return () => { clearInterval(iv); window.removeEventListener('scheduleUpdated', update); window.removeEventListener('timeUpdated', update) }
    }, [update])

    const cls = status.state === 'RED' ? 'room-red' : status.state === 'GREEN' ? 'room-green' : status.state === 'BLUE' ? 'room-blue' : 'room-off'

    return (
        <div className={`border border-[var(--color-border)] rounded-sm flex flex-col items-center justify-start text-center p-1 bg-[var(--color-primary)] text-xs transition-all ${cls}`} style={{ overflow: 'hidden', wordBreak: 'break-word' }}>
            <div className="font-[var(--font-mono)] text-[0.6rem] w-full pb-0.5 mb-0.5 border-b border-white/10 flex items-center justify-center min-h-[1.8em] tracking-wider">{label}</div>
            <div className="flex-1 flex flex-col justify-center gap-0.5 w-full">
                {status.state === 'RED' && status.block ? (
                    <>
                        <p className="font-bold text-[0.7rem] truncate">{status.block.subject}</p>
                        <p className="text-[0.6rem] text-white/70 truncate">{status.block.teacher}</p>
                    </>
                ) : status.state === 'GREEN' && status.block ? (
                    <>
                        <p className="font-[var(--font-mono)] text-[0.6rem]">Despejado</p>
                        <p className="text-[0.55rem] text-white/70">En: {status.block.location}</p>
                    </>
                ) : (
                    <p className="font-[var(--font-mono)] text-[0.6rem]">{status.message}</p>
                )}
            </div>
        </div>
    )
}

function StaticRoom({ children, className = '' }) {
    return (
        <div className={`border border-white/5 rounded-sm flex items-center justify-center text-center p-1 bg-[var(--color-primary)] text-[0.7rem] text-[var(--color-text-muted)] ${className}`}>
            {children}
        </div>
    )
}

export default function MapView() {
    return (
        <div className="w-full overflow-x-auto pt-2">
            <h2 className="text-lg mb-4">Mapa de Salas</h2>
            <div className="grid min-w-[800px] mt-4 p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded gap-1.5"
                style={{ gridTemplateColumns: '2fr 0.8fr 1.2fr 1.5fr 1.2fr 1fr 1.2fr 1.5fr', gridTemplateRows: '80px 100px 100px 80px 100px' }}>
                {/* Row 1 */}
                <StaticRoom>Sala de Ética A3</StaticRoom>
                <StaticRoom>Baño</StaticRoom>
                <Room label="A4 A5 (4ºM B)" cohortId="4M-B" />
                <Room label="B8 B7 B6 (4ºM A)" cohortId="4M-A" />
                <Room label="B1 A2 A6 (3ºM B)" cohortId="3M-B" />
                <StaticRoom className="col-start-7">
                    <Room label="B5 A1 (3ºM A)" cohortId="3M-A" />
                </StaticRoom>

                {/* Row 2-3 left */}
                <StaticRoom className="col-span-2">Lab Ciencias 1</StaticRoom>
                {/* Patio center */}
                <div className="col-start-3 col-end-7 row-start-2 row-end-5 border border-dashed border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] font-[var(--font-mono)] text-sm tracking-wider text-center">
                    Tercer nivel<br /><br />Patio central
                </div>
                {/* Row 2 right */}
                <StaticRoom>Religión Cristiana</StaticRoom>

                {/* Row 3 left */}
                <StaticRoom className="col-span-2">Lab Ciencias 2</StaticRoom>
                {/* Row 3 right */}
                <StaticRoom className="row-span-2">B4 C1 B2</StaticRoom>
                <StaticRoom className="col-start-8 row-start-2 row-end-5">Biblioteca</StaticRoom>

                {/* Row 4 */}
                <StaticRoom>Oficina Coord.</StaticRoom>
                <StaticRoom>Inglés</StaticRoom>

                {/* Row 5 */}
                <Room label="9º D" cohortId="9D" />
                <StaticRoom>Baño</StaticRoom>
                <Room label="9º P" cohortId="9P" />
                <Room label="10º P" cohortId="10P" />
                <Room label="10º B" cohortId="10B" />
                <StaticRoom>Sala de profes</StaticRoom>
                <div>{/* gap */}</div>
                <StaticRoom>B3</StaticRoom>
            </div>
        </div>
    )
}
