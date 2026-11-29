'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

// Filter bar for the /tours grid. The cards themselves are rendered on the
// server (src/app/tours/page.jsx) and passed in as `children`, so the browser
// never re-renders or hydrates 40 cards. This component only receives a small
// `meta` list ({ city, days, price } per card, in card order) and shows, hides
// and reorders the server-rendered cards with a generated <style> block that
// targets each card's id (`tc-<index>`) and sets `display` and CSS grid `order`.

function capitalize(str = '') {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

const LENGTHS = [
  { id: 'all', label: 'Any length' },
  { id: 'short', label: '2–3 days', test: (d) => d && d <= 3 },
  { id: 'mid', label: '4–7 days', test: (d) => d && d >= 4 && d <= 7 },
  { id: 'long', label: '8+ days', test: (d) => d && d >= 8 },
]

export default function TourFilters({ meta, children }) {
  const [activeCity, setActiveCity] = useState('all')
  const [length, setLength] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const cities = useMemo(() => [...new Set(meta.map((t) => t.city).filter(Boolean))].sort(), [meta])

  // Indexes of the cards to show, in display order.
  const visible = useMemo(() => {
    let result = meta.map((t, i) => ({ ...t, i }))
    if (activeCity !== 'all') result = result.filter((t) => t.city === activeCity)
    const len = LENGTHS.find((l) => l.id === length)
    if (len?.test) result = result.filter((t) => len.test(t.days))
    // Tours without a price sort last either way.
    if (sortBy === 'price-asc') result.sort((a, b) => (a.price || Infinity) - (b.price || Infinity))
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sortBy === 'length') result.sort((a, b) => (a.days || 99) - (b.days || 99))
    return result.map((t) => t.i)
  }, [meta, activeCity, length, sortBy])

  const isDefault = activeCity === 'all' && length === 'all' && sortBy === 'default'
  const css = isDefault
    ? ''
    : meta.map((_, i) => `#tc-${i}{display:none}`).join('') +
      visible.map((i, pos) => `#tc-${i}{display:block;order:${pos}}`).join('')

  const pill = (active) =>
    `min-h-[40px] whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? 'border-ink-900 bg-ink-900 text-white' : 'border-sand-300 bg-white text-ink-700 hover:border-ink-900/40'
    }`
  const count = (active) => (active ? 'text-white/75' : 'text-ink-500')

  if (!meta.length) {
    return (
      <div className="card mx-auto max-w-2xl p-10 text-center">
        <h2 className="heading-md">Our tours are being updated</h2>
        <p className="mt-3 text-ink-600">Tell us your dates and wishes and we will send you a tailor-made itinerary.</p>
        <Link href="/contact" className="btn-primary mt-6">Plan my trip</Link>
      </div>
    )
  }

  return (
    <>
      {css && <style>{css}</style>}
      <div className="sticky top-16 z-20 -mx-4 mb-10 border-b border-sand-200 bg-sand-50/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-2xl lg:border lg:px-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Departure city">
            <button type="button" onClick={() => setActiveCity('all')} className={pill(activeCity === 'all')} aria-pressed={activeCity === 'all'}>
              All cities <span className={count(activeCity === 'all')}>{meta.length}</span>
            </button>
            {cities.map((city) => (
              <button key={city} type="button" onClick={() => setActiveCity(city)} className={pill(activeCity === city)} aria-pressed={activeCity === city}>
                {capitalize(city)} <span className={count(activeCity === city)}>{meta.filter((t) => t.city === city).length}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <label className="sr-only" htmlFor="tour-length">Tour length</label>
            <select id="tour-length" value={length} onChange={(e) => setLength(e.target.value)} className="field !min-h-[40px] !rounded-full !py-2 text-sm">
              {LENGTHS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
            <label className="sr-only" htmlFor="tour-sort">Sort tours</label>
            <select id="tour-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="field !min-h-[40px] !rounded-full !py-2 text-sm">
              <option value="default">Featured</option>
              <option value="length">Shortest first</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      <h2 className="sr-only">All tours</h2>
      <p className="mb-6 text-sm text-ink-500" aria-live="polite">Showing {visible.length} of {meta.length} tours</p>
      {visible.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-ink-600">No tours match these filters.</p>
          <button type="button" onClick={() => { setActiveCity('all'); setLength('all') }} className="link-arrow mt-3">Show all tours</button>
        </div>
      )}
      {children}
    </>
  )
}
