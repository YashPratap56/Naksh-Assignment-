export default function apiFetch(path, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
  const headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {})
  if (token) headers['Authorization'] = `Bearer ${token}`
  return fetch(path, Object.assign({}, options, { headers }))
}
