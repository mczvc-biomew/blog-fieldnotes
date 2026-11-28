<script setup lang="ts">
const menuOpen = ref(false)
const route = useRoute()

watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
    <div class="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
      <NuxtLink to="/" class="group flex items-center gap-3" aria-label="Fieldnotes home">
        <span class="grid size-10 place-items-center rounded-full bg-forest text-sm font-semibold tracking-tight text-white transition-transform group-hover:rotate-[-8deg]">F.</span>
        <span class="font-display text-[1.55rem] tracking-[-.06em]">fieldnotes<span class="text-forest">.</span></span>
      </NuxtLink>

      <nav class="hidden items-center gap-9 text-[13px] font-medium text-muted md:flex" aria-label="Main navigation">
        <NuxtLink to="/" class="transition hover:text-forest">Journal</NuxtLink>
        <NuxtLink to="/#about" class="transition hover:text-forest">About</NuxtLink>
        <NuxtLink to="/#newsletter" class="transition hover:text-forest">Newsletter</NuxtLink>
      </nav>

      <div class="hidden items-center gap-3 sm:flex">
        <NuxtLink to="/#newsletter" class="inline-flex rounded-full bg-forest px-5 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#244437]">Get the newsletter <span class="ml-2">↗</span></NuxtLink>
      </div>

      <button class="grid size-10 place-items-center rounded-full border border-line text-xl text-ink md:hidden" :aria-expanded="menuOpen" aria-label="Toggle menu" @click="menuOpen = !menuOpen">
        {{ menuOpen ? '×' : '☰' }}
      </button>
    </div>
    <div v-if="menuOpen" class="border-t border-line bg-paper px-5 py-5 md:hidden">
      <nav class="mx-auto flex max-w-7xl flex-col gap-4 text-sm font-medium text-muted" aria-label="Mobile navigation">
        <NuxtLink to="/">Journal</NuxtLink>
        <NuxtLink to="/#about">About</NuxtLink>
        <NuxtLink to="/#newsletter">Newsletter</NuxtLink>
      </nav>
    </div>
  </header>
</template>
