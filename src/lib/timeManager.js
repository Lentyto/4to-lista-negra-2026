// Chile UTC-3 time manager with simulation support
let isSimulating = false
let simulatedTime = null

export function getNow() {
    if (isSimulating && simulatedTime) return new Date(simulatedTime)
    const now = new Date()
    const utc = now.getTime() + now.getTimezoneOffset() * 60000
    return new Date(utc + 3600000 * -3)
}

export function getIsSimulating() {
    return isSimulating
}

export function setSimulatedDayTime(dayOfWeek, timeStr) {
    const now = new Date()
    const utc = now.getTime() + now.getTimezoneOffset() * 60000
    const base = new Date(utc + 3600000 * -3)
    base.setDate(base.getDate() + (7 - base.getDay()))
    const sim = new Date(base)
    sim.setDate(base.getDate() + dayOfWeek)
    const [h, m] = timeStr.split(':').map(Number)
    sim.setHours(h, m, 0, 0)
    simulatedTime = sim
    isSimulating = true
    window.dispatchEvent(new Event('timeUpdated'))
}

export function stopSimulation() {
    isSimulating = false
    window.dispatchEvent(new Event('timeUpdated'))
}
