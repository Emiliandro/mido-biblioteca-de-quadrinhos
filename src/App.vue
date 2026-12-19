<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import ComicCard from './components/ComicCard.vue'
import ComicDetail from './components/ComicDetail.vue'
import FilterBar from './components/FilterBar.vue'
import { comics, decadeOf, type Comic } from './data/comics'

const search = ref('')
const publisher = ref('')
const series = ref('')
const character = ref('')
const decade = ref('')
const sort = ref('newest')

const publishers = computed(() => [...new Set(comics.map((c) => c.publisher))].sort())
const seriesOptions = computed(() => {
  const pool = publisher.value ? comics.filter((c) => c.publisher === publisher.value) : comics
  return [...new Set(pool.map((c) => c.series))].sort()
})
const characters = computed(() =>
  [...new Set(comics.flatMap((c) => c.characters))].sort(),
)
const totalSeries = computed(() => new Set(comics.map((c) => c.series)).size)
const decades = computed(() =>
  [...new Set(comics.map((c) => decadeOf(c.releaseDate)))].sort(),
)

// Keep the series filter valid when the publisher changes.
watch(seriesOptions, (options) => {
  if (series.value && !options.includes(series.value)) series.value = ''
})

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  const result = comics.filter((comic) => {
    if (publisher.value && comic.publisher !== publisher.value) return false
    if (series.value && comic.series !== series.value) return false
    if (character.value && !comic.characters.includes(character.value)) return false
    if (decade.value && decadeOf(comic.releaseDate) !== decade.value) return false
    if (query) {
      const haystack = [
        comic.title,
        comic.series,
        comic.publisher,
        comic.issue,
        ...comic.characters,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })

  switch (sort.value) {
    case 'oldest':
      return result.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
    case 'title':
      return result.sort((a, b) => a.title.localeCompare(b.title))
    case 'series':
      return result.sort((a, b) => a.series.localeCompare(b.series) || Number(a.issue) - Number(b.issue))
    default:
      return result.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
  }
})

const hasActiveFilters = computed(
  () =>
    search.value.trim() !== '' ||
    publisher.value !== '' ||
    series.value !== '' ||
    character.value !== '' ||
    decade.value !== '',
)

const clearFilters = () => {
  search.value = ''
  publisher.value = ''
  series.value = ''
  character.value = ''
  decade.value = ''
}

// --- Detail view (kept in the URL hash so a comic can be linked/shared) ---
const selectedId = ref<string | null>(null)
const selected = computed(() => comics.find((c) => c.id === selectedId.value) ?? null)
const selectedIndex = computed(() =>
  selected.value ? filtered.value.findIndex((c) => c.id === selected.value!.id) : -1,
)
const positionLabel = computed(() =>
  selectedIndex.value >= 0
    ? `Comic ${selectedIndex.value + 1} of ${filtered.value.length}`
    : 'From your collection',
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

const filterByCharacter = (name: string) => {
  closeComic()
  character.value = name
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
      <p class="hero__eyebrow">The Collection</p>
      <h1>My Comic Book Collection</h1>
      <p class="hero__intro">
        A gallery-style showcase of the comics on my shelves — from Golden Age
        debuts to modern favourites. Click any cover to see it up close.
      </p>
      <p class="hero__stats">
        {{ comics.length }} issues · {{ publishers.length }} publishers ·
        {{ totalSeries }} series · {{ characters.length }} characters
      </p>
    </header>

    <main class="content">
      <FilterBar
        v-model:search="search"
        v-model:publisher="publisher"
        v-model:series="series"
        v-model:character="character"
        v-model:decade="decade"
        v-model:sort="sort"
        :publishers="publishers"
        :series-options="seriesOptions"
        :characters="characters"
        :decades="decades"
        :result-count="filtered.length"
        :total-count="comics.length"
        :has-active-filters="hasActiveFilters"
        @clear="clearFilters"
      />

      <section v-if="filtered.length" class="grid" aria-label="Comic collection">
        <ComicCard
          v-for="comic in filtered"
          :key="comic.id"
          :comic="comic"
          @select="openComic"
        />
      </section>

      <div v-else class="empty">
        <h2>No comics match those filters</h2>
        <p>Try a different search term, or clear the filters to see the whole collection again.</p>
        <button type="button" class="empty__reset" @click="clearFilters">Clear all filters</button>
      </div>
    </main>

    <footer class="footer">
      <p>Personal collection showcase · Covers shown are placeholders until the real artwork is added.</p>
    </footer>

    <ComicDetail
      v-if="selected"
      :comic="selected"
      :position="positionLabel"
      @close="closeComic"
      @prev="step(-1)"
      @next="step(1)"
      @select-character="filterByCharacter"
    />
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: clamp(2.5rem, 6vw, 4rem) 1.25rem 2rem;
  background:
    radial-gradient(ellipse 60% 90% at 50% -10%, rgb(242 180 65 / 0.18), transparent),
    var(--panel-deep);
  border-bottom: 1px solid var(--border);
}

.hero__eyebrow {
  margin: 0 0 0.6rem;
  color: var(--accent);
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-size: 0.8rem;
}

.hero h1 {
  margin: 0;
  font-family: 'Arial Black', Arial, sans-serif;
  font-size: clamp(2rem, 5.5vw, 3.4rem);
  line-height: 1.1;
  letter-spacing: 0.01em;
}

.hero__intro {
  margin: 1rem auto 0;
  max-width: 38rem;
  color: var(--text-muted);
  line-height: 1.65;
}

.hero__stats {
  margin: 1.25rem auto 0;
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
  gap: 1.75rem 1.25rem;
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
  color: #1a1405;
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

@media (max-width: 520px) {
  .grid {
    grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
    gap: 1.4rem 0.9rem;
  }
}
</style>
