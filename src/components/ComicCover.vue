<script setup lang="ts">
import { computed } from 'vue'
import type { Comic } from '../data/comics'

const props = defineProps<{ comic: Comic }>()

const year = computed(() => props.comic.releaseDate.slice(0, 4))
// Prefix local cover paths with the deploy base (e.g. /<repo>/ on GitHub Pages).
const coverSrc = computed(() => {
  const src = props.comic.coverImage
  if (!src || /^https?:\/\//.test(src) || !src.startsWith('/')) return src
  const base = import.meta.env.BASE_URL || '/'
  return src.startsWith(base) ? src : `${base}${src.slice(1)}`
})
const emblem = computed(() => {
  const name = props.comic.characters[0] ?? props.comic.title
  return name.replace(/^The\s+/i, '').charAt(0).toUpperCase()
})
const coverStyle = computed(() => ({
  '--cover-from': props.comic.palette.from,
  '--cover-to': props.comic.palette.to,
  '--cover-accent': props.comic.palette.accent,
}))
</script>

<template>
  <img
    v-if="comic.coverImage"
    class="cover cover--photo"
    :src="coverSrc"
    :alt="`${comic.title} #${comic.issue} cover`"
    loading="lazy"
  />
  <div
    v-else
    class="cover cover--placeholder"
    :style="coverStyle"
    role="img"
    :aria-label="`Placeholder cover for ${comic.title} #${comic.issue}`"
  >
    <div class="cover__burst" aria-hidden="true"></div>
    <div class="cover__dots" aria-hidden="true"></div>

    <div class="cover__top">
      <span class="cover__publisher">{{ comic.publisher }}</span>
      <span class="cover__issue-badge">#{{ comic.issue }}</span>
    </div>

    <p class="cover__series">{{ comic.series }}</p>

    <div class="cover__emblem" aria-hidden="true">{{ emblem }}</div>

    <div class="cover__bottom">
      <span class="cover__title">{{ comic.title }}</span>
      <span class="cover__meta">{{ year }} · Issue #{{ comic.issue }}</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 2 / 3;
}

.cover--photo {
  object-fit: cover;
}

.cover--placeholder {
  container-type: inline-size;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 7cqw 6cqw 6cqw;
  color: #fff;
  background:
    linear-gradient(160deg, var(--cover-from), var(--cover-to) 75%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.18);
  font-family: 'Arial Black', Arial, sans-serif;
}

.cover__dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgb(255 255 255 / 0.14) 1px, transparent 1.6px);
  background-size: 7cqw 7cqw;
}

.cover__burst {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 78cqw;
  height: 78cqw;
  transform: translate(-50%, -50%) rotate(12deg);
  background: var(--cover-accent);
  opacity: 0.28;
  clip-path: polygon(
    50% 0%, 61% 12%, 76% 5%, 81% 20%, 95% 18%, 94% 33%, 100% 42%, 91% 52%,
    98% 64%, 86% 70%, 88% 84%, 75% 85%, 73% 99%, 61% 91%, 50% 100%, 39% 91%,
    27% 99%, 25% 85%, 12% 84%, 14% 70%, 2% 64%, 9% 52%, 0% 42%, 6% 33%, 5% 18%,
    19% 20%, 24% 5%, 39% 12%
  );
}

.cover__top {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2cqw;
}

.cover__publisher {
  font-size: 4.2cqw;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.9;
}

.cover__issue-badge {
  flex: none;
  background: var(--cover-accent);
  color: #141414;
  font-size: 5cqw;
  padding: 1cqw 2.4cqw;
  transform: rotate(3deg);
}

.cover__series {
  position: relative;
  margin: 6cqw 0 0;
  font-size: 8.5cqw;
  line-height: 1.05;
  text-transform: uppercase;
  text-shadow: 0.6cqw 0.6cqw 0 rgb(0 0 0 / 0.45);
}

.cover__emblem {
  position: relative;
  margin: auto auto;
  display: grid;
  place-items: center;
  width: 42cqw;
  height: 42cqw;
  border: 1.6cqw solid #fff;
  border-radius: 50%;
  background: rgb(0 0 0 / 0.35);
  font-size: 22cqw;
  line-height: 1;
  text-shadow: 0.8cqw 0.8cqw 0 rgb(0 0 0 / 0.4);
}

.cover__bottom {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1cqw;
}

.cover__title {
  font-size: 5.4cqw;
  line-height: 1.15;
  text-transform: uppercase;
}

.cover__meta {
  font-family: Arial, sans-serif;
  font-size: 4cqw;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.85;
}
</style>
