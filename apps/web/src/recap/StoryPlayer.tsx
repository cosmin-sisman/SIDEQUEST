import { useEffect, useState, type ReactNode } from 'react'
import { recap as copy } from '@/copy/recap'
import '@/fan/recap.css'

/** How long a card stays before the next one, unless the viewer taps first. */
export const CARD_MS = 5000

export type StoryCard = { id: string; tone: 'violet' | 'coral' | 'sky' | 'lime' | 'sun'; body: ReactNode; className?: string }

/**
 * A 9:16 story that plays card by card; a tap or an arrow key moves it on. Used by the fan's
 * "Your night" (F14) and by the recaps from fans' moments (#75). `close` sits in the top corner.
 */
export function StoryPlayer({ cards, label, close }: { cards: StoryCard[]; label: string; close?: ReactNode }) {
  const [index, setIndex] = useState(0)
  // Auto-play stops once the viewer takes over, and never starts for someone who asked for less motion.
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const last = cards.length - 1

  useEffect(() => {
    if (!auto || index >= last) return
    const timer = window.setTimeout(() => setIndex((i) => Math.min(i + 1, last)), CARD_MS)
    return () => window.clearTimeout(timer)
  }, [auto, index, last])

  const go = (step: 1 | -1) => {
    setAuto(false)
    setIndex((i) => Math.max(0, Math.min(last, i + step)))
  }

  const card = cards[Math.min(index, last)]!
  return (
    <section
      className={`recap-story recap-story--${card.tone}`}
      aria-label={label}
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      <div className="recap-progress" aria-hidden="true">
        {cards.map((c, i) => (
          <span key={c.id} className="recap-progress__track">
            <span
              key={`${c.id}-${index}-${auto}`}
              className={`recap-progress__fill ${i < index ? 'is-done' : i === index ? (auto && i < last ? 'is-playing' : 'is-done') : ''}`}
              style={{ animationDuration: `${CARD_MS}ms` }}
            />
          </span>
        ))}
      </div>

      {close}

      <button type="button" className="recap-tap recap-tap--back" aria-label={copy.previous} onClick={() => go(-1)} />
      <button type="button" className="recap-tap recap-tap--next" aria-label={copy.next} onClick={() => go(1)} />

      <div
        className={`recap-card${card.className ? ` ${card.className}` : ''}`}
        key={card.id}
        role="group"
        aria-roledescription="slide"
        aria-label={copy.card(index + 1, cards.length)}
      >
        {card.body}
      </div>
    </section>
  )
}
