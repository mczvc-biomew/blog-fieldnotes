<script setup lang="ts">
import { posts, type ArticleBlock } from '~/data/posts'

const route = useRoute()
const post = computed(() => posts.find(item => item.slug === route.params.slug))

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

const saved = ref(false)
const copied = ref(false)
const activeHeading = ref('')
const readingProgress = ref(0)
const articleContent = ref<HTMLElement | null>(null)
let scrollFrame = 0

const toc = computed(() => post.value!.blocks
  .filter((block): block is Extract<ArticleBlock, { type: 'heading' }> => block.type === 'heading')
  .map(block => ({ id: block.id, text: block.text })))

activeHeading.value = toc.value[0]?.id ?? ''

useSeoMeta({
  title: () => `${post.value!.title} — Fieldnotes`,
  description: () => post.value!.excerpt,
  ogTitle: () => post.value!.title,
  ogDescription: () => post.value!.excerpt,
  ogImage: () => post.value!.image,
  ogType: 'article',
  articlePublishedTime: () => post.value!.date,
})

function updateReadingState() {
  const content = articleContent.value
  const contentTop = content
    ? content.getBoundingClientRect().top + window.scrollY
    : 0
  const contentBottom = contentTop + (content?.scrollHeight ?? 0)
  const readingLine = window.scrollY + Math.min(240, Math.max(130, window.innerHeight * 0.3))

  if (content) {
    const range = Math.max(1, contentBottom - contentTop)
    readingProgress.value = Math.min(100, Math.max(0, ((readingLine - contentTop) / range) * 100))
  }

  const headingElements = toc.value
    .map(item => document.getElementById(item.id))
    .filter((element): element is HTMLElement => element instanceof HTMLElement)

  if (!headingElements.length) return

  let currentHeading = headingElements[0]
  for (const heading of headingElements) {
    if (heading.getBoundingClientRect().top <= Math.min(240, Math.max(130, window.innerHeight * 0.3))) {
      currentHeading = heading
    } else {
      break
    }
  }

  // Keep the final section active while the reader reaches the end of the article.
  if (content && window.scrollY + window.innerHeight >= contentBottom - 32) {
    currentHeading = headingElements[headingElements.length - 1]
  }

  activeHeading.value = currentHeading.id
}

function scheduleReadingUpdate() {
  if (scrollFrame) return
  scrollFrame = window.requestAnimationFrame(() => {
    updateReadingState()
    scrollFrame = 0
  })
}

onMounted(() => {
  saved.value = localStorage.getItem(`fieldnotes:saved:${post.value!.slug}`) === 'true'
  updateReadingState()
  window.addEventListener('scroll', scheduleReadingUpdate, { passive: true })
  window.addEventListener('resize', scheduleReadingUpdate, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleReadingUpdate)
  window.removeEventListener('resize', scheduleReadingUpdate)
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
})

function toggleSaved() {
  saved.value = !saved.value
  localStorage.setItem(`fieldnotes:saved:${post.value!.slug}`, String(saved.value))
}

async function shareArticle() {
  const url = window.location.href
  try {
    if (navigator.share) {
      await navigator.share({ title: post.value!.title, text: post.value!.excerpt, url })
    } else {
      await navigator.clipboard.writeText(url)
      copied.value = true
      window.setTimeout(() => { copied.value = false }, 2200)
    }
  } catch (error) {
    if (error instanceof Error && error.name !== 'AbortError') console.error('Unable to share article', error)
  }
}
</script>

<template>
  <main v-if="post">
    <div
      class="fixed inset-x-0 top-[76px] z-[45] h-[2px] bg-line"
      role="progressbar"
      :aria-valuenow="Math.round(readingProgress)"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Article reading progress"
    >
      <div class="h-full bg-forest transition-[width] duration-150 ease-out" :style="{ width: `${readingProgress}%` }" />
    </div>

    <div class="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
      <NuxtLink to="/" class="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-forest">← <span>Back to journal</span></NuxtLink>
    </div>

    <article class="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:pb-28 lg:pt-16">
      <header class="mx-auto max-w-4xl text-center">
        <div class="mb-6 flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[.17em]">
          <span class="rounded-full bg-[#e5ece2] px-3 py-2 text-forest">{{ post.category }}</span>
          <span class="text-muted">{{ post.dateLabel }}</span><span class="size-1 rounded-full bg-[#aeb7af]" /><span class="text-muted">{{ post.readingTime }}</span>
        </div>
        <h1 class="font-display text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[.98] tracking-[-.07em]">{{ post.title }}</h1>
        <p class="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">{{ post.excerpt }}</p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <span class="grid size-11 place-items-center rounded-full bg-[#dce8d9] text-xs font-semibold text-forest">{{ post.avatar }}</span>
          <div class="text-left"><p class="text-sm font-semibold">{{ post.author }}</p><p class="mt-1 text-xs text-muted">{{ post.role }}</p></div>
          <span class="mx-1 hidden h-8 w-px bg-line sm:block" />
          <button class="rounded-full border border-line px-4 py-2.5 text-xs font-semibold text-muted transition hover:border-forest hover:text-forest" @click="toggleSaved">{{ saved ? '✓ Saved' : '＋ Save article' }}</button>
          <button class="rounded-full border border-line px-4 py-2.5 text-xs font-semibold text-muted transition hover:border-forest hover:text-forest" @click="shareArticle">{{ copied ? 'Link copied ✓' : 'Share ↗' }}</button>
        </div>
      </header>

      <figure class="mt-12 overflow-hidden rounded-[1.4rem] bg-[#e9e8e1] sm:mt-16 lg:rounded-[1.8rem]">
        <img :src="post.image" :alt="post.imageAlt" fetchpriority="high" class="max-h-[660px] min-h-[300px] w-full object-cover" />
      </figure>

      <div class="mx-auto mt-14 grid max-w-6xl gap-12 lg:grid-cols-[210px_minmax(0,720px)] lg:gap-20">
        <aside class="hidden lg:block">
          <div class="sticky top-28">
            <p class="mb-5 text-[10px] font-semibold uppercase tracking-[.2em] text-forest">In this article</p>
            <nav class="flex flex-col gap-4 border-l border-line pl-4">
              <a
                v-for="item in toc"
                :key="item.id"
                :href="`#${item.id}`"
                :aria-current="activeHeading === item.id ? 'location' : undefined"
                class="-ml-[17px] border-l-2 py-1 pl-[14px] text-xs leading-5 transition-colors duration-200"
                :class="activeHeading === item.id ? 'border-forest font-semibold text-forest' : 'border-transparent text-muted hover:text-forest'"
              >{{ item.text }}</a>
            </nav>
            <div class="mt-10 border-t border-line pt-5"><p class="text-xs leading-6 text-muted">Enjoying this story?</p><button class="mt-2 text-xs font-semibold text-forest" @click="toggleSaved">{{ saved ? 'Remove bookmark' : 'Save it for later ↗' }}</button></div>
          </div>
        </aside>

        <div ref="articleContent" class="prose-fieldnotes min-w-0">
          <div v-if="toc.length" class="sticky top-[78px] z-30 -mx-5 mb-7 border-y border-line bg-paper/95 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:hidden">
            <div class="flex items-center justify-between gap-4">
              <div class="min-w-0">
                <p class="text-[9px] font-semibold uppercase tracking-[.18em] text-forest">Currently reading</p>
                <p class="mt-1 truncate text-xs font-medium text-ink">{{ toc.find(item => item.id === activeHeading)?.text || toc[0]?.text }}</p>
              </div>
              <span class="shrink-0 font-mono text-[10px] text-muted">{{ Math.round(readingProgress) }}%</span>
            </div>
          </div>

          <template v-for="(block, index) in post.blocks" :key="index">
            <p v-if="block.type === 'paragraph'">{{ block.text }}</p>
            <h2 v-else-if="block.type === 'heading'" :id="block.id" class="flex gap-3">
              <span class="self-stretch min-h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-amber-400 to-orange-500">
              
              </span>{{ block.text }}</h2>
            <blockquote v-else-if="block.type === 'quote'">“{{ block.text }}”</blockquote>
            <ul v-else-if="block.type === 'list'"><li v-for="item in block.items" :key="item">{{ item }}</li></ul>
            <div v-else-if="block.type === 'callout'" class="article-callout"><strong class="mb-1 block text-xs uppercase tracking-[.16em]">A useful principle</strong>{{ block.text }}</div>
          </template>

          <div class="mt-12 border-y border-line py-7">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-forest">Filed under</p>
            <div class="flex flex-wrap gap-2"><span v-for="tag in post.tags" :key="tag" class="rounded-full border border-line px-3 py-2 text-[11px] text-muted">{{ tag }}</span></div>
          </div>

          <div class="mt-10 flex flex-col justify-between gap-5 rounded-2xl bg-[#e7ebe2] p-6 sm:flex-row sm:items-center sm:p-8">
            <div><p class="font-display text-2xl tracking-[-.04em]">Keep exploring.</p><p class="mt-2 text-sm text-muted">There are more ideas waiting in the journal.</p></div>
            <NuxtLink to="/" class="inline-flex w-fit rounded-full bg-forest px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-[#244437]">More stories&nbsp; →</NuxtLink>
          </div>
        </div>
      </div>
    </article>
  </main>
</template>
