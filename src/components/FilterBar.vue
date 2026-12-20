<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Genre } from '../data/genres'

defineProps<{
  publishers: string[]
  seriesOptions: string[]
  types: string[]
  genres: Genre[]
  resultCount: number
  totalCount: number
  hasActiveFilters: boolean
}>()

const search = defineModel<string>('search', { default: '' })
const publisher = defineModel<string>('publisher', { default: '' })
const series = defineModel<string>('series', { default: '' })
const type = defineModel<string>('type', { default: '' })
const genre = defineModel<string>('genre', { default: '' })
const sort = defineModel<string>('sort', { default: 'title' })

defineEmits<{ clear: [] }>()

// Always start collapsed so the list is visible first, on every viewport.
const isOpen = ref(false)

const activeFilterCount = computed(
  () =>
    [
      search.value.trim(),
      publisher.value,
      series.value,
      type.value,
      genre.value,
    ].filter(Boolean).length,
)

const toggleGenre = (id: string) => {
  genre.value = genre.value === id ? '' : id
}
</script>

<template>
  <section class="filters" :class="{ 'filters--open': isOpen }" aria-label="Search and filter the library">
    <button
      type="button"
      class="filters__toggle"
      :aria-expanded="isOpen"
      aria-controls="filters-body"
      @click="isOpen = !isOpen"
    >
      <span class="filters__toggle-label">
        Search &amp; filters
        <span v-if="activeFilterCount" class="filters__badge">
          {{ activeFilterCount }} active
        </span>
      </span>
      <span class="filters__toggle-summary">
        {{ resultCount }} of {{ totalCount }}
        <span class="filters__chevron" aria-hidden="true">▾</span>
      </span>
    </button>

    <div id="filters-body" class="filters__body">
    <div class="filters__row filters__row--search">
      <label class="field field--search">
        <span>Search</span>
        <input
          v-model="search"
          type="search"
          placeholder="Title, author, publisher, edition…"
          autocomplete="off"
        />
      </label>
      <label class="field">
        <span>Sort by</span>
        <select v-model="sort">
          <option value="title">Title · A–Z</option>
          <option value="edition">Series · A–Z, then edition</option>
          <option value="author">Author · A–Z</option>
          <option value="publisher">Publisher · A–Z</option>
        </select>
      </label>
    </div>

    <div class="filters__row">
      <label class="field">
        <span>Publisher</span>
        <select v-model="publisher">
          <option value="">All publishers</option>
          <option v-for="p in publishers" :key="p" :value="p">{{ p }}</option>
        </select>
      </label>

      <label class="field">
        <span>Series</span>
        <select v-model="series">
          <option value="">All series</option>
          <option v-for="s in seriesOptions" :key="s" :value="s">{{ s }}</option>
        </select>
      </label>

      <label class="field">
        <span>Type</span>
        <select v-model="type">
          <option value="">All types</option>
          <option v-for="t in types" :key="t" :value="t">{{ t }}</option>
        </select>
      </label>

      <label class="field">
        <span>Genre</span>
        <select v-model="genre">
          <option value="">All genres</option>
          <option v-for="g in genres" :key="g.id" :value="g.id">{{ g.label }}</option>
        </select>
      </label>
    </div>

    <div class="genre-legend" aria-label="Genre colours">
      <span class="genre-legend__label">Colours</span>
      <button
        v-for="g in genres"
        :key="g.id"
        type="button"
        class="genre-legend__item"
        :class="{ 'genre-legend__item--active': genre === g.id }"
        :aria-pressed="genre === g.id"
        :style="{ '--chip-color': g.color, '--chip-text': g.text }"
        @click="toggleGenre(g.id)"
      >
        {{ g.label }}
      </button>
    </div>

    <div class="filters__meta">
      <p role="status">
        Showing <strong>{{ resultCount }}</strong> of {{ totalCount }} items
      </p>
      <button v-if="hasActiveFilters" type="button" class="clear" @click="$emit('clear')">
        Clear all filters
      </button>
    </div>
    </div>
  </section>
</template>

<style scoped>
.filters {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1rem;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.filters__row {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
}

.filters__row--search {
  grid-template-columns: 2fr 1fr;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.field input,
.field select {
  font: inherit;
  font-size: 0.95rem;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
  color: var(--text);
  background: var(--panel-deep);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.55rem 0.7rem;
  min-height: 2.6rem;
  width: 100%;
}

.field input:focus,
.field select:focus {
  outline: 3px solid var(--accent);
  outline-offset: 1px;
  border-color: transparent;
}

.genre-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.genre-legend__label {
  margin-right: 0.2rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.genre-legend__item {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 0.18rem 0.62rem;
  background: var(--chip-color);
  color: var(--chip-text);
  font: inherit;
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.22);
  opacity: 0.78;
}

.genre-legend__item:hover,
.genre-legend__item:focus-visible {
  opacity: 1;
}

.genre-legend__item:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.genre-legend__item--active {
  opacity: 1;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.22),
    0 0 0 2px var(--accent);
}

.filters__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.filters__meta p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.filters__meta strong {
  color: var(--text);
}

.clear {
  appearance: none;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  border-radius: 999px;
  padding: 0.4rem 0.9rem;
  cursor: pointer;
}

.clear:hover {
  border-color: var(--accent);
}

.filters__toggle {
  appearance: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  min-height: 2.6rem;
  border: 0;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0.2rem 0.1rem;
}

.filters__toggle:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
  border-radius: 6px;
}

.filters__toggle-label {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.filters__badge {
  background: var(--accent);
  color: #fffaf0;
  font-size: 0.72rem;
  font-weight: 700;
  border-radius: 999px;
  padding: 0.12rem 0.55rem;
}

.filters__toggle-summary {
  color: var(--text-muted);
  font-size: 0.88rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
}

.filters__chevron {
  display: inline-block;
  transition: transform 0.18s ease;
}

.filters--open .filters__chevron {
  transform: rotate(180deg);
}

.filters__body {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.filters:not(.filters--open) .filters__body {
  display: none;
}

.filters:not(.filters--open) {
  padding: 0.7rem 1rem;
}

@media (max-width: 640px) {
  .filters__row--search {
    grid-template-columns: 1fr;
  }
}
</style>
