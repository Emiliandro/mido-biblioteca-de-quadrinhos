<script setup lang="ts">
import type { Comic } from '../data/comics'
import { genreById } from '../data/genres'

defineProps<{ comics: Comic[] }>()
defineEmits<{ select: [comic: Comic] }>()

const editionLabel = (volume: string) =>
  volume === '' || volume === '-' ? '—' : `#${volume}`

// Colour the row's left stripe with every genre of the item.
const rowStyle = (comic: Comic) => {
  const colors = comic.genres.map((id) => genreById(id).color)
  const stripe = colors.length > 1
    ? `linear-gradient(to bottom, ${colors.map((c, i) => `${c} ${(i / colors.length) * 100}% ${((i + 1) / colors.length) * 100}%`).join(', ')})`
    : colors[0] ?? 'var(--border)'
  return {
    '--row-accent': colors[0] ?? 'var(--border)',
    '--row-stripe': stripe,
  }
}
</script>

<template>
  <ul class="comic-list" aria-label="Library collection">
    <li class="comic-list__header" aria-hidden="true">
      <span>Title</span>
      <span>Author</span>
      <span>Edition</span>
    </li>

    <li v-for="comic in comics" :key="comic.id">
      <button
        type="button"
        class="comic-row"
        :style="rowStyle(comic)"
        :aria-label="`View details for ${comic.title} ${editionLabel(comic.volume)}`"
        @click="$emit('select', comic)"
      >
        <span class="comic-row__title">{{ comic.title }}</span>
        <span class="comic-row__author">{{ comic.author }}</span>
        <span class="comic-row__edition">{{ editionLabel(comic.volume) }}</span>
      </button>
    </li>
  </ul>
</template>

<style scoped>
.comic-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--panel);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.comic-list > li + li {
  border-top: 1px solid var(--border);
}

.comic-list__header,
.comic-row {
  display: grid;
  grid-template-columns:
    minmax(0, 2.2fr)
    minmax(0, 1.8fr)
    minmax(4.5rem, 0.6fr);
  gap: 1rem;
  align-items: center;
  text-align: left;
}

.comic-list__header {
  padding: 0.7rem 1rem 0.7rem calc(1rem + 5px);
  background: var(--panel-deep);
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.comic-row {
  appearance: none;
  width: 100%;
  border: 0;
  border-left: 5px solid transparent;
  border-image: var(--row-stripe) 1;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0.9rem 1rem;
  cursor: pointer;
  transition: background 0.15s ease;
}

.comic-row:hover,
.comic-row:focus-visible {
  background: color-mix(in srgb, var(--row-accent) 9%, var(--panel));
}

.comic-row:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: -3px;
}

.comic-row__title {
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.comic-row__author {
  color: var(--text-muted);
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.comic-row__edition {
  color: var(--accent);
  font-weight: 700;
  font-size: 0.92rem;
  white-space: nowrap;
}

@media (max-width: 720px) {
  .comic-list__header {
    display: none;
  }

  .comic-row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0.25rem 0.75rem;
    padding: 0.85rem 0.9rem;
  }

  .comic-row__edition {
    grid-column: 2;
    grid-row: 1;
  }

  .comic-row__author {
    grid-column: 1 / -1;
  }
}
</style>
