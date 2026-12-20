<script setup lang="ts">
import type { Comic } from '../data/comics'
import { genreById } from '../data/genres'

defineProps<{
  comic: Comic
  position: string
}>()

defineEmits<{
  close: []
  prev: []
  next: []
  selectGenre: [genre: string]
}>()

const editionLabel = (volume: string) =>
  volume === '' || volume === '-' ? 'Single edition' : `#${volume}`
</script>

<template>
  <div class="overlay" @click.self="$emit('close')">
    <div
      class="dialog"
      role="dialog"
      aria-modal="true"
      :aria-label="`Details for ${comic.title} ${editionLabel(comic.volume)}`"
    >
      <button type="button" class="dialog__close" aria-label="Close details" @click="$emit('close')">
        ×
      </button>

      <div class="dialog__body">
        <p class="dialog__position">{{ position }}</p>
        <h2>{{ comic.title }}</h2>
        <p class="dialog__series">{{ comic.author }} · Edition {{ editionLabel(comic.volume) }}</p>

        <div class="genres">
          <h3>Genres</h3>
          <div class="genres__list">
            <button
              v-for="genreId in comic.genres"
              :key="genreId"
              type="button"
              class="genre-chip"
              :style="{
                '--chip-color': genreById(genreId).color,
                '--chip-text': genreById(genreId).text,
              }"
              :aria-label="`Filter by ${genreById(genreId).label}`"
              @click="$emit('selectGenre', genreId)"
            >
              {{ genreById(genreId).label }}
            </button>
          </div>
        </div>

        <dl class="details">
          <div>
            <dt>Author</dt>
            <dd>{{ comic.author }}</dd>
          </div>
          <div>
            <dt>Publisher</dt>
            <dd>{{ comic.publisher }}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{{ comic.type }}</dd>
          </div>
          <div>
            <dt>Edition</dt>
            <dd>{{ editionLabel(comic.volume) }}</dd>
          </div>
        </dl>

        <nav class="dialog__nav" aria-label="Browse adjacent items">
          <button type="button" @click="$emit('prev')">← Previous</button>
          <button type="button" @click="$emit('next')">Next →</button>
        </nav>
        <p class="dialog__hint">Use ← / → arrow keys to browse, Esc to close</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgb(52 42 27 / 0.45);
  display: grid;
  place-items: center;
  padding: 1rem;
  overflow-y: auto;
}

.dialog {
  position: relative;
  width: min(640px, 100%);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 28px 70px rgb(52 42 27 / 0.3);
  padding: 1.75rem;
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
}

.dialog__close {
  position: absolute;
  top: 0.6rem;
  right: 0.75rem;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--panel-deep);
  color: var(--text);
  font-size: 1.4rem;
  line-height: 1;
  cursor: pointer;
  z-index: 2;
}

.dialog__close:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.dialog__body {
  min-width: 0;
}

.genres {
  margin-bottom: 1.25rem;
}

.genres__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.genre-chip {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 0.22rem 0.7rem;
  background: var(--chip-color);
  color: var(--chip-text);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.5;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.22);
}

.genre-chip:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.dialog__position {
  margin: 0 0 0.35rem;
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.dialog__body h2 {
  margin: 0;
  font-family: Georgia, 'Iowan Old Style', 'Palatino Linotype', 'Times New Roman', serif;
  font-size: clamp(1.5rem, 3.5vw, 2.1rem);
  line-height: 1.15;
}

.dialog__series {
  margin: 0.3rem 0 1.25rem;
  color: var(--text-muted);
  font-size: 1.05rem;
}

.details {
  margin: 0 0 1.25rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.8rem 1.25rem;
}

.details dt {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.details dd {
  margin: 0.15rem 0 0;
  font-weight: 600;
}

.genres h3 {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.dialog__nav {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.dialog__nav button {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--panel-deep);
  color: var(--text);
  font: inherit;
  font-weight: 600;
  border-radius: 8px;
  padding: 0.55rem 1.1rem;
  cursor: pointer;
}

.dialog__nav button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.dialog__hint {
  margin: 0.7rem 0 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

@media (max-width: 680px) {
  .dialog {
    padding: 1.25rem;
  }
}
</style>
