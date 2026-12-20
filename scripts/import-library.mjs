/**
 * Regenerates src/data/comics.ts from "Controle da Biblioteca.csv".
 *
 * Usage: npm run import-library
 *
 * The CSV is Windows-1252 encoded with ";" separators. Genres are inferred
 * from each series title via SERIES_GENRES below (the spreadsheet has no
 * genre column).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const csvPath = resolve(root, 'Controle da Biblioteca.csv')
const outPath = resolve(root, 'src/data/comics.ts')

const SERIES_GENRES = {
  'Um Estranho Sonhador': ['ficcao', 'magia'],
  'A Musa dos Pesadelos': ['ficcao', 'magia'],
  'Wind Breaker': ['porrada'],
  'Jujutsu Kaisen': ['luta-contra-demonios', 'magia', 'porrada'],
  'Jujutsu Kaisen - O Caminho Espinhoso ao Amanhecer': ['luta-contra-demonios', 'magia'],
  'Atelier of Witch Hat': ['magia'],
  'Demon Slayer': ['luta-contra-demonios', 'porrada'],
  'Bem Vindo à Escola de demônios Iruma-kun': ['magia', 'luta-contra-demonios'],
  'One Piece': ['one-piece', 'porrada'],
  'One Piece - Ace': ['one-piece', 'porrada'],
  "Hell's Paradise": ['luta-contra-demonios', 'magia', 'porrada'],
  Bakemonogatari: ['realismo-magico', 'terror', 'comedia-romantica'],
  'As Quintuplas': ['comedia-romantica'],
  'Love is War': ['comedia-romantica'],
  'Choujin X': ['ficcao', 'porrada', 'terror'],
  Galaxias: ['ficcao', 'porrada'],
  Gachiakuta: ['ficcao', 'porrada'],
  Radiant: ['magia', 'porrada'],
  Kagurabachi: ['porrada', 'luta-contra-demonios'],
  Gokurakugai: ['luta-contra-demonios', 'porrada'],
  'Tower Dungeon': ['magia', 'terror', 'ficcao'],
  'Sakamoto Days': ['porrada'],
  'Pokémon - Red Green Blue': ['magia'],
  'Golden Kamuy': ['ficcao-historica', 'porrada'],
  'Vinland Saga': ['ficcao-historica', 'porrada'],
  SpyxFamily: ['comedia-romantica', 'porrada'],
  'Kaiju n8': ['ficcao', 'porrada'],
  'Black Clover': ['magia', 'porrada'],
}
const JOJO_GENRES = ['porrada', 'magia']

const genresFor = (title) =>
  SERIES_GENRES[title] ?? (title.startsWith('Jojo Parte') ? JOJO_GENRES : ['ficcao'])

const decodeCsv = (buffer) => new TextDecoder('windows-1252').decode(buffer)

const splitCsvLine = (line) => {
  const cells = []
  let current = ''
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (quoted) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          quoted = false
        }
      } else {
        current += ch
      }
    } else if (ch === '"') {
      quoted = true
    } else if (ch === ';') {
      cells.push(current)
      current = ''
    } else {
      current += ch
    }
  }
  cells.push(current)
  return cells
}

const slugify = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const lines = decodeCsv(readFileSync(csvPath)).split(/\r?\n/)
const items = []
const usedIds = new Set()

for (let i = 1; i < lines.length; i++) {
  if (!lines[i].trim()) continue
  const cells = splitCsvLine(lines[i])
  if (!cells[0]?.trim()) continue

  const title = (cells[1] ?? '').trim()
  const author = (cells[2] ?? '').trim()
  const volume = (cells[3] ?? '').trim()
  const publisher = (cells[4] ?? '').trim()
  const type = (cells[5] ?? '').trim()
  if (!title || !type) continue

  const volumeSlug = volume === '' || volume === '-' ? 'unico' : volume
  const baseId = `${slugify(title)}-${slugify(volumeSlug)}`
  let id = baseId
  let suffix = 2
  while (usedIds.has(id)) id = `${baseId}-${suffix++}`
  usedIds.add(id)

  items.push({ id, title, volume, author, publisher, type, genres: genresFor(title) })
}

const genreIds = [
  'terror',
  'ficcao',
  'realismo-magico',
  'luta-contra-demonios',
  'magia',
  'porrada',
  'comedia-romantica',
  'dc-comics',
  'marvel-comics',
  'ficcao-historica',
  'one-piece',
]

for (const item of items) {
  for (const genre of item.genres) {
    if (!genreIds.includes(genre)) {
      throw new Error(`Unknown genre "${genre}" for "${item.title}"`)
    }
  }
}

const escape = (value) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const linesOut = items.map((item) => {
  const genres = item.genres.map((g) => `'${g}'`).join(', ')
  return `  {
    id: ${escape(item.id)},
    title: ${escape(item.title)},
    volume: ${escape(item.volume)},
    author: ${escape(item.author)},
    publisher: ${escape(item.publisher)},
    type: ${escape(item.type)},
    genres: [${genres}],
  },`
})

const source = `/**
 * Real library data generated from "Controle da Biblioteca.csv" by
 * scripts/import-library.mjs. Do not edit by hand — update the CSV and run
 * \`npm run import-library\`.
 */

import type { GenreId } from './genres'

export type ItemType = 'Mangá' | 'Livro' | 'Novel'

export interface Comic {
  id: string
  /** Series title (TÍTULO in the spreadsheet). */
  title: string
  /** Edition / volume number (VOLUME in the spreadsheet; "-" means single edition). */
  volume: string
  author: string
  publisher: string
  type: ItemType
  /** Colour-coded genres; each entry maps to a colour in \`genres.ts\`. */
  genres: GenreId[]
}

export const comics: Comic[] = [
${linesOut.join('\n')}
]
`

writeFileSync(outPath, source, 'utf8')
console.log(`Wrote ${items.length} items to ${outPath}`)
