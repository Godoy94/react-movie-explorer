const STATUS_LABELS: Record<string, string> = {
  Running: 'Em exibição',
  Ended: 'Encerrada',
  'To Be Determined': 'Indefinido',
  'In Development': 'Em desenvolvimento',
}

const TYPE_LABELS: Record<string, string> = {
  Scripted: 'Roteirizada',
  Reality: 'Reality show',
  Animation: 'Animação',
  Documentary: 'Documentário',
  Talk: 'Talk show',
  Game: 'Game show',
  News: 'Jornalismo',
  Sports: 'Esportes',
  Variety: 'Variedades',
  Award: 'Premiação',
  Panel: 'Painel',
}

export const GENRE_LABELS: Record<string, string> = {
  Action: 'Ação',
  Adventure: 'Aventura',
  Anime: 'Anime',
  Children: 'Infantil',
  Comedy: 'Comédia',
  Crime: 'Crime',
  DIY: 'Faça você mesmo',
  Drama: 'Drama',
  Espionage: 'Espionagem',
  Family: 'Família',
  Fantasy: 'Fantasia',
  Food: 'Culinária',
  History: 'História',
  Horror: 'Terror',
  Legal: 'Jurídico',
  Medical: 'Médico',
  Music: 'Música',
  Mystery: 'Mistério',
  Nature: 'Natureza',
  Romance: 'Romance',
  'Science-Fiction': 'Ficção científica',
  Sports: 'Esportes',
  Supernatural: 'Sobrenatural',
  Thriller: 'Suspense',
  Travel: 'Viagem',
  War: 'Guerra',
  Western: 'Faroeste',
}

export function translateStatus(status: string): string {
  return STATUS_LABELS[status] ?? status
}

export function translateType(type: string): string {
  return TYPE_LABELS[type] ?? type
}

export function translateGenre(genre: string): string {
  return GENRE_LABELS[genre] ?? genre
}

export function getYear(date: string | null | undefined): string {
  if (!date) return '—'
  return date.slice(0, 4)
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return '—'
  const [year, month, day] = date.split('-')
  if (!year || !month || !day) return date
  return `${day}/${month}/${year}`
}

export function formatRating(rating: number | null | undefined): string {
  if (rating === null || rating === undefined) return '—'
  return rating.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
