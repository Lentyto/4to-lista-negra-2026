import { useState } from 'react'
import { X } from 'lucide-react'
import { addBlock } from '../lib/scheduleStore'

export default function AddBlockModal({ cohortId, onClose }) {
    const [day, setDay] = useState(1)
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')
    const [subject, setSubject] = useState('')
    const [teacher, setTeacher] = useState('')
    const [location, setLocation] = useState('')
    const [isElective, setIsElective] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        if (startTime >= endTime) { alert('La hora de inicio debe ser anterior a la hora de fin.'); return }
        addBlock(cohortId, { day: parseInt(day), startTime, endTime, subject, teacher, location, isElective })
        onClose()
    }

    return (
        <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={e => { if (e.target === e.currentTarget) onClose() }}
        >
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded p-5 w-full max-w-md">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-[var(--color-border)]">
                    <h2 className="text-base">Añadir Bloque</h2>
                    <button onClick={onClose} className="text-[var(--color-text-muted)] hover:text-white cursor-pointer bg-transparent border-none">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Día</label>
                        <select value={day} onChange={e => setDay(e.target.value)} className="admin-input" required>
                            <option value={1}>Lunes</option>
                            <option value={2}>Martes</option>
                            <option value={3}>Miércoles</option>
                            <option value={4}>Jueves</option>
                            <option value={5}>Viernes</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Inicio</label>
                            <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="admin-input" required />
                        </div>
                        <div>
                            <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Fin</label>
                            <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} className="admin-input" required />
                        </div>
                    </div>

                    <div>
                        <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Asignatura</label>
                        <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Ej. Matemáticas" className="admin-input" required />
                    </div>

                    <div>
                        <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Profesor(a)</label>
                        <input value={teacher} onChange={e => setTeacher(e.target.value)} placeholder="Nombre completo" className="admin-input" required />
                    </div>

                    <div>
                        <label className="block font-[var(--font-mono)] text-[0.6rem] text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Ubicación</label>
                        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Ej. Sala 9º P" className="admin-input" required />
                        <p className="font-[var(--font-mono)] text-[0.55rem] text-[var(--color-text-muted)] mt-1">Si no es su sala principal, el estado será Verde (Vacío).</p>
                    </div>

                    <div className="flex items-center gap-2 py-1">
                        <input type="checkbox" checked={isElective} onChange={e => setIsElective(e.target.checked)} className="accent-[var(--color-accent)] w-4 h-4 cursor-pointer" />
                        <label className="font-[var(--font-mono)] text-[0.65rem] text-[var(--color-text-muted)] uppercase tracking-wider cursor-pointer">¿Es Electivo?</label>
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-[var(--color-border)]">
                        <button type="button" onClick={onClose} className="btn-outline text-xs cursor-pointer">Cancelar</button>
                        <button type="submit" className="btn-primary text-xs cursor-pointer">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
