<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ComicDetail from './components/ComicDetail.vue'
import ComicList from './components/ComicList.vue'
import FilterBar from './components/FilterBar.vue'
import { comics, type Comic } from './data/comics'
import { genreById, genres, type GenreId } from './data/genres'

const logoSrc = `${import.meta.env.BASE_URL || '/'}logo.png`

const search = ref('')
const publisher = ref('')
const series = ref('')
const type = ref('')
const genre = ref('')
const sort = ref('title')

const publishers = computed(() => [...new Set(comics.map((c) => c.publisher))].sort())
const seriesOptions = computed(() => {
  const pool = publisher.value ? comics.filter((c) => c.publisher === publisher.value) : comics
  return [...new Set(pool.map((c) => c.title))].sort((a, b) => a.localeCompare(b))
})
const types = computed(() => [...new Set(comics.map((c) => c.type))].sort())
const totalSeries = computed(() => new Set(comics.map((c) => c.title)).size)
const authors = computed(() => [...new Set(comics.map((c) => c.author))].sort())

// Keep the series filter valid when the publisher changes.
watch(seriesOptions, (options) => {
  if (series.value && !options.includes(series.value)) series.value = ''
})

const byVolume = (a: Comic, b: Comic) => {
  const av = Number(a.volume)
  const bv = Number(b.volume)
  if (Number.isNaN(av) || Number.isNaN(bv)) return a.volume.localeCompare(b.volume)
  return av - bv
}

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  const result = comics.filter((comic) => {
    if (publisher.value && comic.publisher !== publisher.value) return false
    if (series.value && comic.title !== series.value) return false
    if (type.value && comic.type !== type.value) return false
    if (genre.value && !comic.genres.includes(genre.value as GenreId)) return false
    if (query) {
      const haystack = [
        comic.title,
        comic.author,
        comic.publisher,
        comic.volume,
        comic.type,
        ...comic.genres.map((id) => genreById(id).label),
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })

  switch (sort.value) {
    case 'author':
      return result.sort(
        (a, b) => a.author.localeCompare(b.author) || a.title.localeCompare(b.title) || byVolume(a, b),
      )
    case 'publisher':
      return result.sort(
        (a, b) =>
          a.publisher.localeCompare(b.publisher) || a.title.localeCompare(b.title) || byVolume(a, b),
      )
    case 'edition':
      return result.sort((a, b) => a.title.localeCompare(b.title) || byVolume(a, b))
    default:
      return result.sort((a, b) => a.title.localeCompare(b.title) || byVolume(a, b))
  }
})

const hasActiveFilters = computed(
  () =>
    search.value.trim() !== '' ||
    publisher.value !== '' ||
    series.value !== '' ||
    type.value !== '' ||
    genre.value !== '',
)

const clearFilters = () => {
  search.value = ''
  publisher.value = ''
  series.value = ''
  type.value = ''
  genre.value = ''
}

// --- Detail view (kept in the URL hash so an item can be linked/shared) ---
const selectedId = ref<string | null>(null)
const selected = computed(() => comics.find((c) => c.id === selectedId.value) ?? null)
const selectedIndex = computed(() =>
  selected.value ? filtered.value.findIndex((c) => c.id === selected.value!.id) : -1,
)
const positionLabel = computed(() =>
  selectedIndex.value >= 0
    ? `Item ${selectedIndex.value + 1} of ${filtered.value.length}`
    : 'From the library',
)

const setHash = (id: string | null) => {
  const next = id ? `#comic=${id}` : window.location.pathname + window.location.search
  window.history.replaceState(null, '', id ? next : next)
}

const openComic = (comic: Comic) => {
  selectedId.value = comic.id
  setHash(comic.id)
}
const closeComic = () => {
  selectedId.value = null
  setHash(null)
}

const step = (delta: 1 | -1) => {
  if (!selected.value) return
  const list = filtered.value.length ? filtered.value : comics
  const index = list.findIndex((c) => c.id === selected.value!.id)
  const next = list[(index + delta + list.length) % list.length]
  if (next) openComic(next)
}

const filterByGenre = (id: string) => {
  closeComic()
  genre.value = id
}

const comicFromHash = () => {
  const match = window.location.hash.match(/#comic=([\w-]+)/)
  const id = match?.[1]
  selectedId.value = id && comics.some((c) => c.id === id) ? id : null
}

const onKeydown = (event: KeyboardEvent) => {
  if (!selected.value) return
  if (event.key === 'Escape') closeComic()
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

watch(selected, (comic) => {
  document.body.style.overflow = comic ? 'hidden' : ''
})

onMounted(() => {
  comicFromHash()
  window.addEventListener('hashchange', comicFromHash)
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('hashchange', comicFromHash)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="page">
    <header class="hero">
      <img
        class="hero__logo"
        :src="logoSrc"
        alt="Biblioteca Particular — Casa dos Gatos e Livros"
        width="434"
        height="392"
      />
      <p class="hero__stats">
        {{ comics.length }} editions · {{ publishers.length }} publishers ·
        {{ totalSeries }} series · {{ authors.length }} authors
      </p>
    </header>

    <main class="content">
      <FilterBar
        v-model:search="search"
        v-model:publisher="publisher"
        v-model:series="series"
        v-model:type="type"
        v-model:genre="genre"
        v-model:sort="sort"
        :publishers="publishers"
        :series-options="seriesOptions"
        :types="types"
        :genres="genres"
        :result-count="filtered.length"
        :total-count="comics.length"
        :has-active-filters="hasActiveFilters"
        @clear="clearFilters"
      />

      <ComicList v-if="filtered.length" :comics="filtered" @select="openComic" />

      <div v-else class="empty">
        <h2>No items match those filters</h2>
        <p>Try a different search term, or clear the filters to see the whole library again.</p>
        <button type="button" class="empty__reset" @click="clearFilters">Clear all filters</button>
      </div>
    </main>

    <footer class="footer">
      <p>Biblioteca Particular · Casa dos Gatos e Livros · Genres are colour-coded in every row.</p>
    </footer>

    <ComicDetail
      v-if="selected"
      :comic="selected"
      :position="positionLabel"
      @close="closeComic"
      @prev="step(-1)"
      @next="step(1)"
      @select-genre="filterByGenre"
    />
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  text-align: center;
  padding: clamp(1.25rem, 3vw, 2rem) 1.25rem;
  background:
    radial-gradient(ellipse 45% 90% at 50% 0%, rgb(120 142 86 / 0.14), transparent),
    var(--panel-deep);
  border-bottom: 1px solid var(--border);
  box-shadow: inset 0 -4px 0 -3px var(--panel-deep), inset 0 -5px 0 -4px var(--border);
}

.hero__logo {
  display: block;
  width: clamp(132px, 17.6vw, 176px);
  height: auto;
  margin: 0 auto;
  mix-blend-mode: multiply;
  user-select: none;
}

.hero__stats {
  display: inline-block;
  margin: 0.9rem auto 0;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
}

.content {
  width: min(1240px, 100%);
  margin: 0 auto;
  padding: 1.5rem 1.25rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.empty {
  text-align: center;
  padding: 3.5rem 1rem;
  border: 1px dashed var(--border);
  border-radius: 14px;
  color: var(--text-muted);
}

.empty h2 {
  color: var(--text);
  margin: 0 0 0.5rem;
}

.empty p {
  margin: 0 auto 1.25rem;
  max-width: 26rem;
}

.empty__reset {
  appearance: none;
  border: 0;
  background: var(--accent);
  color: #fffaf0;
  font: inherit;
  font-weight: 700;
  border-radius: 999px;
  padding: 0.6rem 1.4rem;
  cursor: pointer;
}

.footer {
  border-top: 1px solid var(--border);
  padding: 1.5rem 1.25rem 2rem;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.88rem;
}

.footer p {
  margin: 0;
}
</style>
