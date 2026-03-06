const STORAGE_KEY = 'listaNegra_schedules'

const defaultSchedule9P = [
    { id: '1', day: 1, startTime: '09:00', endTime: '09:40', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '2', day: 1, startTime: '09:40', endTime: '10:20', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '3', day: 1, startTime: '10:35', endTime: '11:20', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '4', day: 1, startTime: '11:20', endTime: '12:05', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '5', day: 1, startTime: '12:15', endTime: '13:00', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '6', day: 1, startTime: '13:45', endTime: '14:30', subject: 'Inglés', teacher: '-', location: '9º P', isElective: false },
    { id: '7', day: 1, startTime: '14:30', endTime: '15:15', subject: 'Inglés', teacher: '-', location: '9º P', isElective: false },
    { id: '8', day: 1, startTime: '15:15', endTime: '16:00', subject: 'Historia', teacher: '-', location: '9º P', isElective: false },
    { id: '21', day: 2, startTime: '09:00', endTime: '09:40', subject: 'Inglés literatura', teacher: '-', location: '9º P', isElective: false },
    { id: '22', day: 2, startTime: '09:40', endTime: '10:20', subject: 'Historia', teacher: '-', location: '9º P', isElective: false },
    { id: '23', day: 2, startTime: '10:35', endTime: '11:20', subject: 'Religión', teacher: '-', location: '9º P', isElective: false },
    { id: '24', day: 2, startTime: '11:20', endTime: '12:05', subject: 'Religión', teacher: '-', location: '9º P', isElective: false },
    { id: '25', day: 2, startTime: '12:15', endTime: '13:00', subject: 'Inglés', teacher: '-', location: '9º P', isElective: false },
    { id: '26', day: 2, startTime: '13:45', endTime: '14:30', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '27', day: 2, startTime: '14:30', endTime: '15:15', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '28', day: 2, startTime: '15:30', endTime: '16:15', subject: 'Química', teacher: '-', location: '9º P', isElective: false },
    { id: '29', day: 2, startTime: '16:15', endTime: '17:00', subject: 'Química', teacher: '-', location: '9º P', isElective: false },
    { id: '41', day: 3, startTime: '09:00', endTime: '09:40', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '42', day: 3, startTime: '09:40', endTime: '10:20', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '43', day: 3, startTime: '10:35', endTime: '11:20', subject: 'Física', teacher: '-', location: '9º P', isElective: false },
    { id: '44', day: 3, startTime: '11:20', endTime: '12:05', subject: 'Física', teacher: '-', location: '9º P', isElective: false },
    { id: '45', day: 3, startTime: '12:15', endTime: '13:00', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '46', day: 3, startTime: '13:45', endTime: '14:30', subject: 'Inglés', teacher: '-', location: '9º P', isElective: false },
    { id: '47', day: 3, startTime: '14:30', endTime: '15:15', subject: 'Inglés', teacher: '-', location: '9º P', isElective: false },
    { id: '48', day: 3, startTime: '15:30', endTime: '16:15', subject: 'Arte/música', teacher: '-', location: 'Sala Arte', isElective: false },
    { id: '49', day: 3, startTime: '16:15', endTime: '17:00', subject: 'Arte/música', teacher: '-', location: 'Sala Arte', isElective: false },
    { id: '61', day: 4, startTime: '09:00', endTime: '09:40', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '62', day: 4, startTime: '09:40', endTime: '10:20', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '63', day: 4, startTime: '10:35', endTime: '11:20', subject: 'Biología', teacher: '-', location: '9º P', isElective: false },
    { id: '64', day: 4, startTime: '11:20', endTime: '12:05', subject: 'Biología', teacher: '-', location: '9º P', isElective: false },
    { id: '65', day: 4, startTime: '12:15', endTime: '13:00', subject: 'Consejo de curso', teacher: '-', location: '9º P', isElective: false },
    { id: '66', day: 4, startTime: '13:45', endTime: '14:30', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '67', day: 4, startTime: '14:30', endTime: '15:15', subject: 'Tecnología', teacher: '-', location: '9º P', isElective: false },
    { id: '68', day: 4, startTime: '15:30', endTime: '16:15', subject: 'Tecnología', teacher: '-', location: '9º P', isElective: false },
    { id: '69', day: 4, startTime: '16:15', endTime: '17:00', subject: 'Lenguaje', teacher: '-', location: '9º P', isElective: false },
    { id: '81', day: 5, startTime: '09:00', endTime: '09:40', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '82', day: 5, startTime: '09:40', endTime: '10:20', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '83', day: 5, startTime: '10:35', endTime: '11:20', subject: 'Historia', teacher: '-', location: '9º P', isElective: false },
    { id: '84', day: 5, startTime: '11:20', endTime: '12:05', subject: 'Historia', teacher: '-', location: '9º P', isElective: false },
    { id: '85', day: 5, startTime: '12:15', endTime: '13:00', subject: 'Física', teacher: '-', location: '9º P', isElective: false },
    { id: '86', day: 5, startTime: '13:45', endTime: '14:30', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '87', day: 5, startTime: '14:30', endTime: '15:15', subject: 'Matemáticas', teacher: '-', location: '9º P', isElective: false },
    { id: '88', day: 5, startTime: '15:15', endTime: '16:00', subject: 'Inglés literatura', teacher: '-', location: '9º P', isElective: false },
]

const defaultSchedule10P = [
    { id: '101', day: 1, startTime: '09:00', endTime: '09:40', subject: 'Inglés', teacher: '-', location: '10º P', isElective: false },
    { id: '102', day: 1, startTime: '09:40', endTime: '10:20', subject: 'Inglés', teacher: '-', location: '10º P', isElective: false },
    { id: '103', day: 1, startTime: '10:35', endTime: '11:20', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '104', day: 1, startTime: '11:20', endTime: '12:05', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '105', day: 1, startTime: '12:15', endTime: '13:00', subject: 'Historia', teacher: '-', location: '10º P', isElective: false },
    { id: '106', day: 1, startTime: '13:45', endTime: '14:30', subject: 'Física', teacher: '-', location: '10º P', isElective: false },
    { id: '107', day: 1, startTime: '14:30', endTime: '15:15', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '108', day: 1, startTime: '15:30', endTime: '16:15', subject: 'Química', teacher: '-', location: '10º P', isElective: false },
    { id: '109', day: 1, startTime: '16:15', endTime: '17:00', subject: 'Inglés literatura', teacher: '-', location: '10º P', isElective: false },
    { id: '121', day: 2, startTime: '09:00', endTime: '09:40', subject: 'Historia', teacher: '-', location: '10º P', isElective: false },
    { id: '122', day: 2, startTime: '09:40', endTime: '10:20', subject: 'Historia', teacher: '-', location: '10º P', isElective: false },
    { id: '123', day: 2, startTime: '10:35', endTime: '11:20', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '124', day: 2, startTime: '11:20', endTime: '12:05', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '125', day: 2, startTime: '12:15', endTime: '13:00', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '126', day: 2, startTime: '13:45', endTime: '14:30', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '127', day: 2, startTime: '14:30', endTime: '15:15', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '128', day: 2, startTime: '15:30', endTime: '16:15', subject: 'Arte/música', teacher: '-', location: 'Sala Arte', isElective: false },
    { id: '129', day: 2, startTime: '16:15', endTime: '17:00', subject: 'Arte/música', teacher: '-', location: 'Sala Arte', isElective: false },
    { id: '141', day: 3, startTime: '09:00', endTime: '09:40', subject: 'Tecnología', teacher: '-', location: '10º P', isElective: false },
    { id: '142', day: 3, startTime: '09:40', endTime: '10:20', subject: 'Tecnología', teacher: '-', location: '10º P', isElective: false },
    { id: '143', day: 3, startTime: '10:35', endTime: '11:20', subject: 'Biología', teacher: '-', location: '10º P', isElective: false },
    { id: '144', day: 3, startTime: '11:20', endTime: '12:05', subject: 'Biología', teacher: '-', location: '10º P', isElective: false },
    { id: '145', day: 3, startTime: '12:15', endTime: '13:00', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '146', day: 3, startTime: '13:45', endTime: '14:30', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '147', day: 3, startTime: '14:30', endTime: '15:15', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '148', day: 3, startTime: '15:30', endTime: '16:15', subject: 'Religión', teacher: '-', location: '10º P', isElective: false },
    { id: '149', day: 3, startTime: '16:15', endTime: '17:00', subject: 'Religión', teacher: '-', location: '10º P', isElective: false },
    { id: '161', day: 4, startTime: '09:00', endTime: '09:40', subject: 'Física', teacher: '-', location: '10º P', isElective: false },
    { id: '162', day: 4, startTime: '09:40', endTime: '10:20', subject: 'Física', teacher: '-', location: '10º P', isElective: false },
    { id: '163', day: 4, startTime: '10:35', endTime: '11:20', subject: 'Química', teacher: '-', location: '10º P', isElective: false },
    { id: '164', day: 4, startTime: '11:20', endTime: '12:05', subject: 'Química', teacher: '-', location: '10º P', isElective: false },
    { id: '165', day: 4, startTime: '12:15', endTime: '13:00', subject: 'Consejo de curso', teacher: '-', location: '10º P', isElective: false },
    { id: '166', day: 4, startTime: '13:45', endTime: '14:30', subject: 'Inglés', teacher: '-', location: '10º P', isElective: false },
    { id: '167', day: 4, startTime: '14:30', endTime: '15:15', subject: 'Inglés', teacher: '-', location: '10º P', isElective: false },
    { id: '168', day: 4, startTime: '15:30', endTime: '16:15', subject: 'Inglés literatura', teacher: '-', location: '10º P', isElective: false },
    { id: '181', day: 5, startTime: '09:00', endTime: '09:40', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '182', day: 5, startTime: '09:40', endTime: '10:20', subject: 'Matemáticas', teacher: '-', location: '10º P', isElective: false },
    { id: '183', day: 5, startTime: '10:35', endTime: '11:20', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '184', day: 5, startTime: '11:20', endTime: '12:05', subject: 'Deporte', teacher: '-', location: 'Patio', isElective: false },
    { id: '185', day: 5, startTime: '12:15', endTime: '13:00', subject: 'Biología', teacher: '-', location: '10º P', isElective: false },
    { id: '186', day: 5, startTime: '13:45', endTime: '14:30', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '187', day: 5, startTime: '14:30', endTime: '15:15', subject: 'Lenguaje', teacher: '-', location: '10º P', isElective: false },
    { id: '188', day: 5, startTime: '15:30', endTime: '16:15', subject: 'Historia', teacher: '-', location: '10º P', isElective: false },
]

const COHORTS = ['9D', '9P', '10P', '10B', '3M-A', '3M-B', '4M-A', '4M-B']

export const cohortMainRooms = {
    '9D': 'Sala 9º D', '9P': 'Sala 9º P', '10P': 'Sala 10º P', '10B': 'Sala 10º B',
    '3M-A': 'Sala B5 A1', '3M-B': 'Sala B1 A2 A6', '4M-A': 'Sala B8 B7 B6', '4M-B': 'Sala A4 A5',
}

export const dayNames = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']
export const cohorts = COHORTS

function loadData() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
        const data = JSON.parse(stored)
        let changed = false
        if (!data['9P'] || data['9P'].length === 0) { data['9P'] = defaultSchedule9P; changed = true }
        if (!data['10P'] || data['10P'].length === 0) { data['10P'] = defaultSchedule10P; changed = true }
        if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
        return data
    }
    const data = {}
    COHORTS.forEach(c => data[c] = [])
    data['9P'] = defaultSchedule9P
    data['10P'] = defaultSchedule10P
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return data
}

let _data = null

export function getSchedules() {
    if (!_data) _data = loadData()
    return _data
}

export function getSchedule(cohortId) {
    return getSchedules()[cohortId] || []
}

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_data))
    window.dispatchEvent(new Event('scheduleUpdated'))
}

export function addBlock(cohortId, blockData) {
    const data = getSchedules()
    if (!data[cohortId]) data[cohortId] = []
    data[cohortId].push({ id: Date.now().toString(), ...blockData })
    data[cohortId].sort((a, b) => a.day !== b.day ? a.day - b.day : a.startTime.localeCompare(b.startTime))
    save()
}

export function deleteBlock(cohortId, blockId) {
    const data = getSchedules()
    if (data[cohortId]) {
        data[cohortId] = data[cohortId].filter(b => b.id !== blockId)
        save()
    }
}
