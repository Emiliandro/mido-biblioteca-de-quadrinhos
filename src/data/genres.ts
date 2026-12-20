export type GenreId =
  | 'terror'
  | 'ficcao'
  | 'realismo-magico'
  | 'luta-contra-demonios'
  | 'magia'
  | 'porrada'
  | 'comedia-romantica'
  | 'dc-comics'
  | 'marvel-comics'
  | 'ficcao-historica'
  | 'one-piece'

export interface Genre {
  id: GenreId
  label: string
  /** Colour used to represent the genre across the list and detail view. */
  color: string
  /** Readable foreground colour on top of `color`. */
  text: string
}

export const genres: Genre[] = [
  { id: 'terror', label: 'Terror', color: '#000000', text: '#ffffff' },
  { id: 'ficcao', label: 'Ficção', color: '#e53935', text: '#ffffff' },
  { id: 'realismo-magico', label: 'Realismo mágico', color: '#1e88e5', text: '#ffffff' },
  { id: 'luta-contra-demonios', label: 'Luta contra demônios', color: '#fb8c00', text: '#111111' },
  { id: 'magia', label: 'Magia', color: '#8e24aa', text: '#ffffff' },
  { id: 'porrada', label: 'Porrada', color: '#fdd835', text: '#111111' },
  { id: 'comedia-romantica', label: 'Comédia romântica', color: '#f06292', text: '#111111' },
  { id: 'dc-comics', label: 'DC Comics', color: '#00acc1', text: '#111111' },
  { id: 'marvel-comics', label: 'Marvel Comics', color: '#43a047', text: '#ffffff' },
  { id: 'ficcao-historica', label: 'Ficção histórica', color: '#a1887f', text: '#111111' },
  { id: 'one-piece', label: 'One Piece', color: '#9ccc65', text: '#111111' },
]

const genreMap = new Map<string, Genre>(genres.map((genre) => [genre.id, genre]))

export const genreById = (id: GenreId): Genre => genreMap.get(id) ?? genres[0]!
