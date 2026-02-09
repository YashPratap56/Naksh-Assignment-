import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton" style={{ height: 240, borderRadius: '12px 12px 0 0' }} />
      <div style={{ padding: 16 }}>
        <div className="skeleton" style={{ height: 14, width: '40%', marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 18, width: '80%', marginBottom: 10 }} />
        <div className="skeleton" style={{ height: 14, width: '60%', marginBottom: 12 }} />
        <div className="skeleton" style={{ height: 36, width: '100%' }} />
      </div>
    </div>
  )
}
