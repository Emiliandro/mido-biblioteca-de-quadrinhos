<script setup lang="ts">
import ComicCover from './ComicCover.vue'
import { formatReleaseDate, type Comic } from '../data/comics'

defineProps<{
  comic: Comic
  position: string
}>()

defineEmits<{
  close: []
  prev: []
  next: []
  selectCharacter: [character: string]
}>()
</script>

<template>
  <div class="overlay" @click.self="$emit('close')">
    <div
      class="dialog"
      role="dialog"
      aria-modal="true"
      :aria-label="`Details for ${comic.title} #${comic.issue}`"
    >
      <button type="button" class="dialog__close" aria-label="Close details" @click="$emit('close')">
        ×
      </button>

      <div class="dialog__cover">
        <ComicCover :comic="comic" />
        <p v-if="!comic.coverImage" class="dialog__note">Placeholder cover — artwork coming soon</p>
      </div>

      <div class="dialog__body">
        <p class="dialog__position">{{ position }}</p>
        <h2>{{ comic.title }} #{{ comic.issue }}</h2>
        <p class="dialog__series">{{ comic.series }}</p>

        <dl class="details">
          <div>
            <dt>Publisher</dt>
            <dd>{{ comic.publisher }}</dd>
          </div>
          <div>
            <dt>Release date</dt>
            <dd>{{ formatReleaseDate(comic.releaseDate) }}</dd>
          </div>
          <div>
            <dt>Writer</dt>
            <dd>{{ comic.writer }}</dd>
          </div>
          <div>
            <dt>Artist</dt>
            <dd>{{ comic.artist }}</dd>
          </div>
          <div>
            <dt>Condition</dt>
            <dd>{{ comic.condition }}</dd>
          </div>
        </dl>

        <div class="characters">
          <h3>Characters</h3>
          <div class="characters__list">
            <button
              v-for="character in comic.characters"
              :key="character"
              type="button"
              class="chip"
              :aria-label="`Filter by ${character}`"
              @click="$emit('selectCharacter', character)"
            >
              {{ character }}
            </button>
          </div>
        </div>

        <div class="synopsis">
          <h3>About this issue</h3>
          <p>{{ comic.synopsis }}</p>
        </div>

        <nav class="dialog__nav" aria-label="Browse adjacent comics">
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
  background: rgb(0 0 0 / 0.72);
  display: grid;
  place-items: center;
  padding: 1rem;
  overflow-y: auto;
}

.dialog {
  position: relative;
  width: min(880px, 100%);
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 28px 70px rgb(0 0 0 / 0.6);
  display: grid;
  grid-template-columns: minmax(240px, 340px) 1fr;
  gap: 1.75rem;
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

.dialog__cover {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  align-self: start;
}

.dialog__cover :deep(.cover) {
  border-radius: 8px;
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.5);
}

.dialog__note {
  margin: 0;
  text-align: center;
  font-size: 0.82rem;
  color: var(--text-muted);
  font-style: italic;
}

.dialog__body {
  min-width: 0;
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

.characters h3,
.synopsis h3 {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.characters {
  margin-bottom: 1.25rem;
}

.characters__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.chip {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--panel-deep);
  color: var(--text);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  border-radius: 999px;
  padding: 0.35rem 0.85rem;
  cursor: pointer;
}

.chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.synopsis p {
  margin: 0;
  line-height: 1.65;
  color: var(--text);
}

.synopsis {
  margin-bottom: 1.5rem;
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
    grid-template-columns: 1fr;
    padding: 1.25rem;
  }

  .dialog__cover {
    width: min(260px, 100%);
    margin: 0 auto;
  }
}
</style>
