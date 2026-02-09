import React, { createContext, useContext, useReducer, useEffect } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.productId === action.item.productId)
      if (existing) {
        return state.map((i) =>
          i.productId === action.item.productId ? { ...i, quantity: i.quantity + action.item.quantity } : i
        )
      }
      return [...state, action.item]
    }
    case 'UPDATE':
      return state.map((i) => (i.productId === action.productId ? { ...i, quantity: action.quantity } : i))
    case 'REMOVE':
      return state.filter((i) => i.productId !== action.productId)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, [], (initial) => {
    try {
      const raw = localStorage.getItem('cart')
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state))
  }, [state])
  function enhancedDispatch(action) {
    if (action.type === 'ADD') {
      const item = { ...action.item, quantity: Number(action.item.quantity || 1) }
      dispatch({ type: 'ADD', item })
      return
    }
    if (action.type === 'UPDATE') {
      action.quantity = Number(action.quantity || 1)
    }
    dispatch(action)
  }

  return (
    <CartDispatchContext.Provider value={enhancedDispatch}>
      <CartStateContext.Provider value={state}>{children}</CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart() {
  return useContext(CartStateContext)
}

export function useDispatchCart() {
  return useContext(CartDispatchContext)
}
