import type { ReactNode } from 'react'
import { ShowCard } from './ShowCard'

type GridShow = Parameters<typeof ShowCard>[0]['show']

interface ShowGridProps {
  shows: GridShow[]
  label?: string
}

export function ShowGrid({ shows, label = 'Lista de séries' }: ShowGridProps) {
  return (
    <div className="grid" role="list" aria-label={label}>
      {shows.map((show) => (
        <div role="listitem" key={show.id}>
          <ShowCard show={show} />
        </div>
      ))}
    </div>
  )
}

export function ShowGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid" role="status" aria-live="polite" aria-label="Carregando séries">
      {Array.from({ length: count }, (_, i) => (
        <div className="skeleton-card" key={i} aria-hidden="true">
          <div className="skeleton skeleton--poster" />
          <div className="skeleton-card__body">
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      ))}
      <span className="sr-only">Carregando séries…</span>
    </div>
  )
}

interface StateMessageProps {
  icon: string
  title: string
  message?: string
  action?: ReactNode
}

export function StateMessage({ icon, title, message, action }: StateMessageProps) {
  return (
    <div className="state" role="status">
      <span className="state__icon" aria-hidden="true">
        {icon}
      </span>
      <h2 className="state__title">{title}</h2>
      {message && <p className="state__message">{message}</p>}
      {action}
    </div>
  )
}

export function ErrorState({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const message = error instanceof Error ? error.message : 'Ocorreu um erro inesperado.'
  return (
    <div className="state" role="alert">
      <span className="state__icon" aria-hidden="true">
        ⚠️
      </span>
      <h2 className="state__title">Não foi possível carregar</h2>
      <p className="state__message">{message}</p>
      <button type="button" className="button" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  )
}

