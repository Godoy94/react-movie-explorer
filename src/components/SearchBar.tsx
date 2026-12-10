import { useEffect, useId, useState, type FormEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useDebouncedValue } from '../hooks/useDebouncedValue'

export function SearchBar() {
  const id = useId()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const location = useLocation()
  const urlQuery = params.get('q') ?? ''
  const [value, setValue] = useState(urlQuery)
  // Sincroniza o campo quando a URL muda por fora (ex.: botão voltar do navegador).
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery)
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery)
    setValue(urlQuery)
  }
  const debouncedValue = useDebouncedValue(value, 400)
  const onSearchPage = location.pathname === '/busca'

  function go(query: string, replace: boolean) {
    const trimmed = query.trim()
    if (trimmed) {
      navigate(`/busca?q=${encodeURIComponent(trimmed)}`, { replace })
    } else if (onSearchPage) {
      navigate('/', { replace })
    }
  }

  // Busca com debounce: atualiza a página de resultados enquanto o usuário digita.
  useEffect(() => {
    if (debouncedValue.trim() === urlQuery.trim()) return
    if (!debouncedValue.trim() && !onSearchPage) return
    go(debouncedValue, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    go(value, onSearchPage)
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor={id} className="sr-only">
        Buscar séries
      </label>
      <span className="search__icon" aria-hidden="true">
        🔍
      </span>
      <input
        id={id}
        type="search"
        placeholder="Buscar séries e filmes de TV…"
        autoComplete="off"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search__clear"
          aria-label="Limpar busca"
          onClick={() => {
            setValue('')
            go('', true)
          }}
        >
          ✕
        </button>
      )}
    </form>
  )
}
