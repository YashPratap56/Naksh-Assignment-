import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

const SHIPPING_THRESHOLD = 999
const SHIPPING_COST = 99
const TAX_RATE = 0.18

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.productId === action.item.productId)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.productId === action.item.productId
              ? { ...i, quantity: i.quantity + (action.item.quantity || 1) }
              : i
          )
        }
      }
      return { ...state, items: [...state.items, { ...action.item, quantity: action.item.quantity || 1 }] }
    }
    case 'UPDATE':
      return {
        ...state,
        items: state.items.map(i =>
          i.productId === action.productId ? { ...i, quantity: Math.max(1, Number(action.quantity)) } : i
        )
      }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.productId !== action.productId) }
    case 'CLEAR':
      return { items: [], coupon: null }
    case 'SET_COUPON':
      return { ...state, coupon: action.coupon }
    case 'REMOVE_COUPON':
      return { ...state, coupon: null }
    default:
      return state
  }
}

function initCart() {
  try {
    const raw = localStorage.getItem('cart_v2')
    if (raw) {
      const parsed = JSON.parse(raw)
      return { items: parsed.items || [], coupon: parsed.coupon || null }
    }
  } catch {}
  return { items: [], coupon: null }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, initCart)

  useEffect(() => {
    localStorage.setItem('cart_v2', JSON.stringify(state))
  }, [state])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>{children}</CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart() {
  const state = useContext(CartStateContext)
  const items = state.items || []
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : (items.length > 0 ? SHIPPING_COST : 0)
  const discount = state.coupon ? state.coupon.discount : 0
  const taxable = Math.max(0, subtotal - discount)
  const tax = Math.round(taxable * TAX_RATE)
  const total = taxable + tax + shipping
  const count = items.reduce((s, i) => s + i.quantity, 0)

  return { items, subtotal, shipping, discount, tax, total, count, coupon: state.coupon }
}

export function useDispatchCart() {
  return useContext(CartDispatchContext)
}
