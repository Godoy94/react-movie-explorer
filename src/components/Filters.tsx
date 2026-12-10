import type { SortOption } from '../utils/shows'
import { SORT_OPTIONS } from '../utils/shows'
import { translateGenre } from '../utils/format'

interface GenreFilterProps {
  genres: string[]
  selected: string | null
  onChange: (genre: string | null) => void
}

export function GenreFilter({ genres, selected, onChange }: GenreFilterProps) {
  return (
    <div className="chips" role="group" aria-label="Filtrar por gênero">
      <button
        type="button"
        className={`chip${selected === null ? ' chip--active' : ''}`}
        aria-pressed={selected === null}
        onClick={() => onChange(null)}
      >
        Todos
      </button>
      {genres.map((genre) => {
        const active = selected === genre
        return (
          <button
            key={genre}
            type="button"
            className={`chip${active ? ' chip--active' : ''}`}
            aria-pressed={active}
            onClick={() => onChange(active ? null : genre)}
          >
            {translateGenre(genre)}
          </button>
        )
      })}
    </div>
  )
}

interface SortSelectProps {
  value: SortOption
  onChange: (sort: SortOption) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="select">
      <span>Ordenar por</span>
      <select value={value} onChange={(event) => onChange(event.target.value as SortOption)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
