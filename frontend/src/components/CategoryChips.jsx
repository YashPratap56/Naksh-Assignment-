import React from 'react'

const CATEGORIES = [
  { key: '', label: 'All' },
  { key: 'electronics', label: 'Electronics' },
  { key: 'clothing', label: 'Clothing' },
  { key: 'footwear', label: 'Footwear' },
  { key: 'home', label: 'Home & Kitchen' },
  { key: 'books', label: 'Books' },
  { key: 'accessories', label: 'Accessories' },
  { key: 'sports', label: 'Sports' }
]

export default function CategoryChips({ active, onChange }) {
  return (
    <div className="category-chips">
      {CATEGORIES.map(c => (
        <button
          key={c.key}
          className={`chip ${active === c.key ? 'active' : ''}`}
          onClick={() => onChange(c.key)}
        >
          {c.label}
        </button>
      ))}
    </div>
  )
}
