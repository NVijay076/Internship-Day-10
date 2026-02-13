const KEY = 'wellbeing_entries_v1'

export function getEntries(){
  try{
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('read error', e)
    return []
  }
}

function persist(entries){
  localStorage.setItem(KEY, JSON.stringify(entries))
}

export function createEntry(entry){
  const entries = getEntries()
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2,6)
  const record = {...entry, id}
  entries.unshift(record)
  persist(entries)
  return record
}

export function updateEntry(id, patch){
  const entries = getEntries()
  const idx = entries.findIndex(e => e.id === id)
  if(idx === -1) return null
  entries[idx] = {...entries[idx], ...patch}
  persist(entries)
  return entries[idx]
}

export function deleteEntry(id){
  let entries = getEntries()
  entries = entries.filter(e => e.id !== id)
  persist(entries)
}
