import {getEntries, deleteEntry} from './storage.js'

const $ = sel => document.querySelector(sel)

export function renderList(onEdit){
  const container = $('#entries')
  const empty = $('#empty')
  const entries = getEntries()
  container.innerHTML = ''
  if(!entries.length){ empty.style.display = 'block'; return }
  empty.style.display = 'none'

  for(const e of entries){
    const card = document.createElement('article')
    card.className = 'entry'
    card.innerHTML = `
      <h3>${escapeHtml(e.mood)} — ${escapeHtml(e.activity || '')}</h3>
      <div class="meta">${escapeHtml(e.date)}</div>
      <div class="note">${escapeHtml(e.note || '')}</div>
      <div class="card-actions">
        <button class="btn-sm edit">Edit</button>
        <button class="btn-sm delete">Delete</button>
      </div>
    `
    const editBtn = card.querySelector('.edit')
    const delBtn = card.querySelector('.delete')
    editBtn.addEventListener('click', ()=> onEdit(e))
    delBtn.addEventListener('click', ()=>{
      if(confirm('Delete this entry?')){
        deleteEntry(e.id)
        renderList(onEdit)
      }
    })
    container.appendChild(card)
  }
}

function escapeHtml(s){
  if(!s && s !== 0) return ''
  return String(s).replace(/[&<>\"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c] || c))
}
