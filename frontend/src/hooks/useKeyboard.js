import { useEffect } from 'react'

export default function useKeyboard(handlers) {
  useEffect(() => {
    function handle(e) {
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      const fn = handlers[e.key]
      if (fn) fn(e)
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [handlers])
}
