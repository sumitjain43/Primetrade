import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../utils/api'

export default function Login(){
  const { login } = useContext(AuthContext)
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) =>{
    e.preventDefault(); setError(null)
    if(!email || !password) return setError('Provide email and password')
    try{
      const res = await api.post('/api/auth/login', { email, password })
      login(res.data)
      navigate('/')
    }catch(err){
      const msg = err?.response?.data?.message || 'Network error'
      setError(msg)
    }
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6">
        <div className="pill">Welcome back</div>
        <h2 className="font-display text-3xl text-slate-900 sm:text-4xl">
          Sign in to keep your strategy moving
        </h2>
        <p className="text-slate-600">
          PrimeTrade keeps your notes, ideas, and setups aligned so you can trade with clarity.
        </p>
        <div className="grid gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400"></span>
            <span>Instant search across your setups.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>Lightweight notes with fast capture.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400"></span>
            <span>Clear dashboards that keep you focused.</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -top-10 right-4 h-24 w-24 rounded-full bg-amber-200/60 blur-3xl animate-float"></div>
        <div className="relative rounded-3xl bg-gradient-to-br from-amber-200 via-orange-100 to-teal-200 p-[1px] shadow-2xl">
          <div className="rounded-3xl bg-white/90 p-8 shadow-sm backdrop-blur">
            <h3 className="font-display text-2xl text-slate-900">Login</h3>
            <p className="mt-2 text-sm text-slate-500">Access your workspace in seconds.</p>
            {error && (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-slate-600">
                Email
                <input
                  className="input-field mt-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@primetrade.io"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-600">
                Password
                <input
                  type="password"
                  className="input-field mt-2"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </label>
              <button
                type="submit"
                className="btn-primary w-full justify-center hover:-translate-y-0.5 hover:bg-amber-300"
              >
                Sign in
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-slate-500">
              New here?{' '}
              <Link to="/register" className="font-semibold text-slate-900 hover:text-amber-600">
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
