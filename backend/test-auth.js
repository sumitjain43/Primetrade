const BASE = 'http://localhost:5001'

async function post(path, body){
  const res = await fetch(BASE+path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  const data = await res.json().catch(()=>null)
  return { ok: res.ok, status: res.status, data }
}

async function run(){
  console.log('Registering...')
  const reg = await post('/api/auth/register', { name:'Test User', email:'test@example.com', password:'password123' })
  console.log('Register:', reg.status, reg.data)

  console.log('Logging in...')
  const lg = await post('/api/auth/login', { email:'test@example.com', password:'password123' })
  console.log('Login:', lg.status, lg.data)
}

run()
