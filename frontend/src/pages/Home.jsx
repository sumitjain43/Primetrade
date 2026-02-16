import React, { useEffect, useMemo, useRef, useState } from 'react'
import api from '../utils/api'

function isRichEmpty(html) {
  const cleaned = (html || '').replace(/\s+/g, '').toLowerCase()
  return (
    !cleaned ||
    cleaned === '<br>' ||
    cleaned === '<div><br></div>' ||
    cleaned === '<p><br></p>' ||
    cleaned === '&nbsp;'
  )
}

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

function RichEditor({ value, onChange, placeholder = 'Start typing...' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || ''
    }
  }, [value])

  const exec = (command, arg) => {
    document.execCommand(command, false, arg)
    ref.current?.focus()
    onChange(ref.current?.innerHTML || '')
  }

  const handleInput = () => {
    onChange(ref.current?.innerHTML || '')
  }

  const handlePaste = (event) => {
    event.preventDefault()
    const text = event.clipboardData?.getData('text/plain') || ''
    document.execCommand('insertText', false, text)
  }

  const handleLink = () => {
    const url = prompt('Enter link URL')
    if (!url) return
    exec('createLink', url)
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('bold')
          }}
        >
          B
        </button>
        <button
          type="button"
          className="rich-btn italic"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('italic')
          }}
        >
          I
        </button>
        <button
          type="button"
          className="rich-btn underline"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('underline')
          }}
        >
          U
        </button>
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('insertUnorderedList')
          }}
        >
          • List
        </button>
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('insertOrderedList')
          }}
        >
          1. List
        </button>
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('formatBlock', 'blockquote')
          }}
        >
          Quote
        </button>
        <button type="button" className="rich-btn" onMouseDown={(e) => e.preventDefault()} onClick={handleLink}>
          Link
        </button>
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('unlink')
          }}
        >
          Unlink
        </button>
        <button
          type="button"
          className="rich-btn"
          onMouseDown={(e) => {
            e.preventDefault()
            exec('removeFormat')
          }}
        >
          Clear
        </button>
      </div>
      <div className="relative">
        {isRichEmpty(value) && (
          <div className="pointer-events-none absolute left-4 top-3 text-sm text-slate-400">
            {placeholder}
          </div>
        )}
        <div
          ref={ref}
          className="rich-input"
          contentEditable
          role="textbox"
          aria-multiline="true"
          spellCheck
          data-placeholder={placeholder}
          onInput={handleInput}
          onPaste={handlePaste}
          suppressContentEditableWarning
        />
      </div>
    </div>
  )
}

export default function Home() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editError, setEditError] = useState(null)

  const fetchNotes = async (q = '') => {
    const res = await api.get('/api/notes' + (q ? `?search=${encodeURIComponent(q)}` : ''))
    setNotes(res.data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!title) return
    const res = await api.post('/api/notes', {
      title: title.trim(),
      content: sanitizeHtml(content),
    })
    if (res.status === 200 || res.status === 201) {
      setTitle('')
      setContent('')
      fetchNotes(search)
    }
  }

  const remove = async (id) => {
    if (!confirm('Delete note?')) return
    await api.delete('/api/notes/' + id)
    fetchNotes(search)
  }

  const startEdit = (note) => {
    setEditingId(note._id)
    setEditTitle(note.title || '')
    setEditContent(note.content || '')
    setEditError(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
    setEditContent('')
    setEditError(null)
  }

  const saveEdit = async (e, id) => {
    e.preventDefault()
    if (!editTitle.trim()) {
      setEditError('Title is required')
      return
    }
    await api.put('/api/notes/' + id, {
      title: editTitle.trim(),
      content: sanitizeHtml(editContent),
    })
    cancelEdit()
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
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl text-slate-900">Add a new note</h3>
              <p className="mt-2 text-sm text-slate-600">Capture a setup or quick idea right away.</p>
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Rich editor</span>
          </div>
          <form className="mt-4 space-y-3" onSubmit={add}>
            <input
              className="input-field flex-1"
              placeholder="New note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <RichEditor
              value={content}
              onChange={setContent}
              placeholder="Add details (optional)"
            />
            <button
              type="submit"
              className="btn-primary justify-center hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Add note
            </button>
          </form>
        </div>

        <div className="card p-6">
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
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl text-slate-900">Your notes</h3>
          <span className="text-sm text-slate-500">{notes.length} total</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {safeNotes.map((n) => (
            <div key={n._id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1 space-y-2">
                {editingId === n._id ? (
                  <form className="space-y-3" onSubmit={(e) => saveEdit(e, n._id)}>
                    <input
                      className="input-field"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Edit title"
                    />
                    <RichEditor
                      value={editContent}
                      onChange={setEditContent}
                      placeholder="Edit details (optional)"
                    />
                    {editError && (
                      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                        {editError}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="submit"
                        className="btn-primary hover:-translate-y-0.5 hover:bg-amber-300"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="btn-secondary hover:-translate-y-0.5 hover:bg-white"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="font-display text-lg text-slate-900 break-words">
                      {n.title}
                    </div>
                    {n.safeContent && (
                      <div
                        className="rich-content max-h-48 overflow-y-auto pr-2 text-sm text-slate-600"
                        dangerouslySetInnerHTML={{ __html: n.safeContent }}
                      />
                    )}
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      {formatDate(n.createdAt)}
                    </div>
                  </>
                )}
              </div>
              {editingId !== n._id && (
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    className="btn-secondary hover:-translate-y-0.5 hover:bg-white"
                    onClick={() => startEdit(n)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-sm font-semibold text-rose-600 hover:text-rose-500"
                    onClick={() => remove(n._id)}
                  >
                    Delete
                  </button>
                </div>
              )}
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
