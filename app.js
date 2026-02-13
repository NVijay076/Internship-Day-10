import * as storage from './storage.js'
import {renderList} from './ui.js'

const els = {
  form: document.getElementById('entryForm'),
  date: document.getElementById('date'),
  mood: document.getElementById('mood'),
  activity: document.getElementById('activity'),
  note: document.getElementById('note'),
  entryId: document.getElementById('entryId'),
  clearBtn: document.getElementById('clearBtn')
}

function resetForm(){
  els.entryId.value = ''
  els.form.reset()
}

function populateForm(entry){
  els.entryId.value = entry.id
  els.date.value = entry.date || ''
  els.mood.value = entry.mood || ''
  els.activity.value = entry.activity || ''
  els.note.value = entry.note || ''
}

els.form.addEventListener('submit', (ev)=>{
  ev.preventDefault()
  const payload = {
    date: els.date.value || (new Date()).toISOString().slice(0,10),
    mood: els.mood.value,
    activity: els.activity.value,
    note: els.note.value
  }

  if(els.entryId.value){
    storage.updateEntry(els.entryId.value, payload)
  }else{
    storage.createEntry(payload)
  }
  resetForm()
  renderList(onEdit)
})

els.clearBtn.addEventListener('click', ()=> resetForm())

function onEdit(entry){
  populateForm(entry)
  window.scrollTo({top:0,behavior:'smooth'})
}

// initialize
renderList(onEdit)
