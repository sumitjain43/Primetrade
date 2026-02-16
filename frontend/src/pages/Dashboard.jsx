import React, { useContext, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../utils/api'

function sanitizeHtml(html) {
  if (typeof window === 'undefined') return html || ''
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(html || '', 'text/html')
    doc.querySelectorAll('script, style').forEach((el) => el.remove())
    doc.body.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        if (/^on/i.test(attr.name)) el.removeAttribute(attr.name)
        if (attr.name === 'href' && /^javascript:/i.test(attr.value || '')) {
          el.setAttribute('href', '#')
        }
      })
    })
    return doc.body.innerHTML
  } catch {
    return html || ''
  }
}

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext)
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState('')

  const fetchNotes = async (q = '') => {
    const res = await api.get('/api/notes' + (q ? `?search=${encodeURIComponent(q)}` : ''))
    setNotes(res.data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  const remove = async (id) => {
    if (!confirm('Delete note?')) return
    await api.delete('/api/notes/' + id)
    fetchNotes(search)
  }

  const doSearch = (e) => {
    e.preventDefault()
    fetchNotes(search)
  }

  const formatDate = (value) =>
    new Date(value).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

  const safeNotes = useMemo(
    () =>
      notes.map((note) => ({
        ...note,
        safeContent: sanitizeHtml(note.content || ''),
      })),
    [notes]
  )

  return (
    <div className="space-y-6">
      <section className="card p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-500">Dashboard</div>
            <h2 className="font-display text-3xl text-slate-900">Welcome back, {user?.name}</h2>
            <p className="mt-2 text-sm text-slate-600">Manage your notes from one place.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/" className="btn-primary hover:-translate-y-0.5 hover:bg-amber-300">
              Add notes
            </Link>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <h3 className="font-display text-xl text-slate-900">Search your notes</h3>
        <p className="mt-2 text-sm text-slate-600">Find any setup by title or content.</p>
        <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={doSearch}>
          <input
            className="input-field flex-1"
            placeholder="Search notes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-secondary hover:-translate-y-0.5 hover:bg-white">
            Search
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl text-slate-900">Your notes</h3>
          <span className="text-sm text-slate-500">{notes.length} total</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {safeNotes.map((n) => (
            <div key={n._id} className="card flex flex-col gap-3 p-5">
              <div className="font-display text-lg text-slate-900 break-words">{n.title}</div>
              {n.safeContent && (
                <div
                  className="rich-content max-h-48 overflow-y-auto pr-2 text-sm text-slate-600"
                  dangerouslySetInnerHTML={{ __html: n.safeContent }}
                />
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
                <span>{formatDate(n.createdAt)}</span>
                <button
                  className="text-sm font-semibold text-rose-600 hover:text-rose-500"
                  onClick={() => remove(n._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {notes.length === 0 && (
            <div className="card p-6 text-sm text-slate-600">
              No notes yet. Add your first setup to get started.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
