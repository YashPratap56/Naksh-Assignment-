import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Form({ mode, onSuccess }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      const url = mode === 'login' ? '/auth/login' : '/auth/register'
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      onSuccess(data)
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      {mode === 'register' && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />}
      <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      {error && <div className="error">{error}</div>}
      <button className="btn" disabled={loading}>{loading ? 'Please wait...' : (mode === 'login' ? 'Login' : 'Register')}</button>
    </form>
  )
}

export default function Auth({ mode = 'login', onLogin }) {
  const auth = useAuth()

  function handleSuccess(data) {
    if (data.token) auth.saveAuth({ token: data.token, user: data.user })
    else if (data.id) auth.saveAuth({ token: null, user: data })
    if (onLogin) onLogin()
  }

  return (
    <div className="auth-page">
      <h2>{mode === 'login' ? 'Login' : 'Create account'}</h2>
      <Form mode={mode} onSuccess={handleSuccess} />
    </div>
  )
}
