<script setup lang="ts">
import type { BlogPost } from '~/data/posts'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <article class="group">
    <NuxtLink :to="`/posts/${post.slug}`" class="mb-5 block overflow-hidden rounded-[1.15rem] bg-[#e9e8e1]">
      <img :src="post.image" :alt="post.imageAlt" loading="lazy" class="aspect-[1.48/1] w-full object-cover transition duration-700 group-hover:scale-[1.035]" />
    </NuxtLink>
    <div class="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.15em]">
      <span class="text-forest">{{ post.category }}</span>
      <span class="size-1 rounded-full bg-[#aeb7af]" />
      <span class="text-muted">{{ post.readingTime }}</span>
    </div>
    <h3 class="max-w-lg font-display text-[1.65rem] leading-[1.18] tracking-[-.035em] transition group-hover:text-forest sm:text-[1.85rem]">
      <NuxtLink :to="`/posts/${post.slug}`">{{ post.title }}</NuxtLink>
    </h3>
    <p class="mt-3 max-w-lg text-sm leading-7 text-muted">{{ post.excerpt }}</p>
    <div class="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
      <span>{{ post.author }} · {{ post.dateLabel }}</span>
      <NuxtLink :to="`/posts/${post.slug}`" class="font-semibold text-forest transition group-hover:translate-x-1">Read story&nbsp; →</NuxtLink>
    </div>
  </article>
</template>
