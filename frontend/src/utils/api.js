import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5001'

const instance = axios.create({ baseURL: API_BASE })

instance.interceptors.request.use((cfg) => {
  const t = localStorage.getItem('pt_token')
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})

export default instance
