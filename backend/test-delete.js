const BASE = 'http://localhost:5001'

async function run(){
  try{
    console.log('Logging in...')
    let r = await fetch(BASE + '/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email:'test@example.com', password:'password123' }) })
    const login = await r.json().catch(()=>null)
    console.log('Login status', r.status, login)
    if(!r.ok){ console.error('Login failed'); return }
    const token = login.token

    console.log('Fetching notes...')
    r = await fetch(BASE + '/api/notes', { headers: { Authorization: `Bearer ${token}` } })
    const notes = await r.json().catch(()=>null)
    console.log('Notes status', r.status, notes)
    if(!r.ok) return
    if(!Array.isArray(notes) || notes.length===0){ console.log('No notes to delete'); return }

    const id = notes[0]._id
    console.log('Deleting note id', id)
    r = await fetch(BASE + '/api/notes/' + id, { method:'DELETE', headers: { Authorization: `Bearer ${token}` } })
    const del = await r.json().catch(()=>null)
    console.log('Delete status', r.status, del)
  }catch(err){
    console.error('Error running test-delete:', err)
  }
}

run()
