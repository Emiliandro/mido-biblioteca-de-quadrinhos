<script setup lang="ts">
import { computed } from 'vue'
import ComicCover from './ComicCover.vue'
import type { Comic } from '../data/comics'

const props = defineProps<{ comic: Comic }>()
defineEmits<{ select: [comic: Comic] }>()

const year = computed(() => props.comic.releaseDate.slice(0, 4))
</script>

<template>
  <button
    type="button"
    class="card"
    :aria-label="`View details for ${comic.title} #${comic.issue}`"
    @click="$emit('select', comic)"
  >
    <span class="card__cover">
      <ComicCover :comic="comic" />
    </span>
    <span class="card__body">
      <span class="card__title">{{ comic.title }} #{{ comic.issue }}</span>
      <span class="card__series">{{ comic.series }}</span>
      <span class="card__meta">{{ comic.publisher }} · {{ year }}</span>
      <span class="card__characters" v-if="comic.characters.length">
        {{ comic.characters.slice(0, 2).join(' · ') }}
      </span>
    </span>
  </button>
</template>

<style scoped>
.card {
  appearance: none;
  border: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  border-radius: 10px;
}

.card:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}

.card__cover {
  display: block;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 10px 24px rgb(0 0 0 / 0.45);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.card:hover .card__cover,
.card:focus-visible .card__cover {
  transform: translateY(-5px) rotate(-0.4deg) scale(1.015);
  box-shadow: 0 18px 34px rgb(0 0 0 / 0.55);
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0 0.15rem;
}

.card__title {
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.3;
}

.card__series {
  color: var(--text-muted);
  font-size: 0.88rem;
}

.card__meta {
  color: var(--accent);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.card__characters {
  color: var(--text-muted);
  font-size: 0.8rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
