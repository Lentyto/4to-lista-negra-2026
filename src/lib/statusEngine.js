const recesses = [
    { start: '10:20', end: '10:35' },
    { start: '12:05', end: '12:15' },
    { start: '13:00', end: '13:45' },
    { start: '15:15', end: '15:30' },
]

export function getCurrentStatus(cohortId, schedule, now) {
    const day = now.getDay()
    if (day === 0 || day === 6) return { state: 'OFF', message: 'No Class' }

    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const currentTime = `${hours}:${minutes}`

    // Check recess
    const currentRecess = recesses.find(r => currentTime >= r.start && currentTime < r.end)
    if (currentRecess) {
        const endD = new Date(now.toDateString() + ' ' + currentRecess.end)
        const diffMins = Math.ceil((endD - now) / 60000)
        return { state: 'BLUE', message: `En Recreo (${diffMins} min restantes)` }
    }

    // Check classes
    const currentClass = schedule.find(b => b.day === day && currentTime >= b.startTime && currentTime < b.endTime)
    if (currentClass) {
        const normalize = s => s.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
        const normLoc = normalize(currentClass.location)
        const normCohort = normalize(cohortId)
        const isMainRoom = normLoc.includes(normCohort) || currentClass.location.toLowerCase().includes('sala')

        if (isMainRoom) {
            return { state: 'RED', block: currentClass, message: `Ocupado: ${currentClass.subject}` }
        } else {
            return { state: 'GREEN', block: currentClass, message: `Sala Vacía (Están en ${currentClass.location})` }
        }
    }

    return { state: 'OFF', message: 'No Class' }
}
