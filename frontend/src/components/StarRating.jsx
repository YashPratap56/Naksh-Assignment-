import React from 'react'

export default function StarRating({ value = 0, max = 5 }) {
  const stars = []
  for (let i = 1; i <= max; i++) {
    stars.push(
      <span key={i} className={i <= Math.round(value) ? 'star-filled' : 'star-empty'}>★</span>
    )
  }
  return <span className="star-rating">{stars}</span>
}
