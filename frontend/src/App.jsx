import React, { useContext } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthContext } from './context/AuthContext'

export default function App() {
  const { token, logout } = useContext(AuthContext)

  return (
    <div className="relative min-h-screen overflow-hidden bg-grid">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl animate-float"></div>
      <div className="pointer-events-none absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl animate-float-slow"></div>
      <div className="pointer-events-none absolute bottom-0 right-1/3 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl animate-float"></div>

      <nav className="sticky top-4 z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="glass flex items-center justify-between rounded-full px-5 py-3">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-300 text-lg font-semibold text-slate-900">
                P
              </span>
              <div>
                <div className="font-display text-lg text-slate-900">PrimeTrade</div>
                <div className="text-xs text-slate-500">Strategy workspace</div>
              </div>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              {token ? (
                <>
                  <Link
                    to="/dashboard"
                    className="btn-primary hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    className="btn-secondary hover:-translate-y-0.5 hover:bg-white"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost hover:text-slate-900">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary hover:-translate-y-0.5 hover:bg-amber-300">
                    Get started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
