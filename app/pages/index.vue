<script setup lang="ts">
import { categories, featuredPost, posts } from '~/data/posts'

const search = ref('')
const activeCategory = ref('All')
const visiblePosts = computed(() => posts.filter((post) => {
  const matchesCategory = activeCategory.value === 'All' || post.category === activeCategory.value
  const query = search.value.trim().toLowerCase()
  const matchesSearch = !query || `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(' ')}`.toLowerCase().includes(query)
  return matchesCategory && matchesSearch && post.slug !== featuredPost.slug
}))

useSeoMeta({
  title: 'Fieldnotes — Ideas for thoughtful work',
  description: 'Notes on software, product design, creativity, and building useful things.',
  ogTitle: 'Fieldnotes — Ideas for thoughtful work',
  ogDescription: 'Notes on software, product design, creativity, and building useful things.',
  ogType: 'website',
})
</script>

<template>
  <main>
    <section class="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
      <div class="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-forest"><span class="h-px w-8 bg-forest" /> A journal for curious minds</div>
      <div class="grid gap-10 lg:grid-cols-[1fr_.7fr] lg:items-end">
        <h1 class="max-w-4xl font-display text-[clamp(3.4rem,8vw,7.6rem)] leading-[.91] tracking-[-.075em]">Ideas worth<br /><span class="text-forest italic">thinking</span> about.</h1>
        <div class="max-w-md pb-2 lg:justify-self-end">
          <p class="text-base leading-8 text-muted">Fieldnotes is an independent journal about technology, creativity, and the thoughtful work of building things that matter.</p>
          <a href="#journal" class="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-forest">Explore the journal <span class="grid size-8 place-items-center rounded-full border border-[#bdcbbf]">↓</span></a>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
      <div class="grid overflow-hidden rounded-[1.5rem] bg-[#e7ebe2] lg:grid-cols-[1.08fr_.92fr]">
        <div class="flex flex-col justify-between p-7 sm:p-10 lg:p-14">
          <div>
            <div class="mb-10 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.18em] text-forest"><span class="rounded-full bg-white/70 px-3 py-2">Featured story</span><span>{{ featuredPost.readingTime }}</span></div>
            <p class="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-forest">{{ featuredPost.category }} <span class="px-2 text-[#9aa69b]">/</span> {{ featuredPost.dateLabel }}</p>
            <h2 class="max-w-2xl font-display text-[clamp(2.5rem,4.5vw,4.7rem)] leading-[1.02] tracking-[-.06em]">{{ featuredPost.title }}</h2>
            <p class="mt-6 max-w-lg text-sm leading-8 text-[#65736a]">{{ featuredPost.excerpt }}</p>
          </div>
          <div class="mt-10 flex flex-wrap items-center justify-between gap-5">
            <div class="flex items-center gap-3"><span class="grid size-10 place-items-center rounded-full bg-[#cbd8c8] text-xs font-semibold text-forest">{{ featuredPost.avatar }}</span><div><p class="text-sm font-semibold">{{ featuredPost.author }}</p><p class="mt-1 text-xs text-muted">{{ featuredPost.role }}</p></div></div>
            <NuxtLink :to="`/posts/${featuredPost.slug}`" class="rounded-full bg-forest px-6 py-4 text-xs font-semibold text-white transition hover:bg-[#244437]">Read the story&nbsp; ↗</NuxtLink>
          </div>
        </div>
        <div class="min-h-[340px] overflow-hidden lg:min-h-[620px]">
          <img :src="featuredPost.image" :alt="featuredPost.imageAlt" class="h-full min-h-[340px] w-full object-cover lg:min-h-[620px]" />
        </div>
      </div>
    </section>

    <section id="journal" class="border-y border-line bg-[#fbfaf7] py-20 lg:py-24">
      <div class="mx-auto max-w-7xl px-5 sm:px-8">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><p class="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-forest">The journal</p><h2 class="font-display text-5xl tracking-[-.06em] sm:text-6xl">A little perspective.</h2><p class="mt-4 text-sm leading-7 text-muted">Ideas, lessons, and observations from the workbench.</p></div>
          <div class="flex flex-col gap-3 sm:flex-row">
            <label class="relative block"><span class="sr-only">Search articles</span><input v-model="search" type="search" placeholder="Search stories..." class="w-full rounded-full border border-line bg-white px-5 py-3.5 text-sm outline-none transition focus:border-forest sm:w-56" /></label>
            <label class="sr-only" for="category-filter">Filter by category</label>
            <select id="category-filter" v-model="activeCategory" class="rounded-full border border-line bg-white px-5 py-3.5 text-sm text-muted outline-none focus:border-forest">
              <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
          </div>
        </div>
        <div class="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          <PostCard v-for="post in visiblePosts" :key="post.slug" :post="post" />
        </div>
        <div v-if="!visiblePosts.length" class="rounded-2xl border border-dashed border-line px-6 py-16 text-center text-sm text-muted">No stories match that search. Try another keyword or category.</div>
      </div>
    </section>

    <section id="about" class="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.75fr_1fr] lg:gap-24 lg:py-28">
      <div><p class="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-forest">Why Fieldnotes</p><h2 class="font-display text-5xl leading-[1.08] tracking-[-.06em] sm:text-6xl">Make room<br />for <span class="italic text-forest">good ideas.</span></h2></div>
      <div class="max-w-2xl"><p class="text-lg leading-9 text-muted">The best work begins with curiosity. Fieldnotes is a place to pause, connect ideas, and share practical perspectives on the craft of creating useful digital experiences.</p><p class="mt-5 text-lg leading-9 text-muted">No noise. No hacks. Just considered writing for people who care about what they build and how they build it.</p></div>
    </section>

    <section id="newsletter" class="bg-[#e7ebe2]">
      <div class="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_.8fr] lg:items-center lg:py-20">
        <div><p class="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-forest">The occasional note</p><h2 class="max-w-xl font-display text-4xl leading-[1.1] tracking-[-.055em] sm:text-5xl">A thoughtful read, straight to your inbox.</h2><p class="mt-4 text-sm leading-7 text-muted">Get new essays and useful ideas. Only when there is something worth sharing.</p></div>
        <div class="relative"><NewsletterForm /><p class="mt-4 text-[11px] text-muted">No spam. Unsubscribe whenever you like.</p></div>
      </div>
    </section>
  </main>
</template>
