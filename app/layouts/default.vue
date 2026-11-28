<template>
  <div class="min-h-screen">
    <SiteHeader />
    <slot />
    <footer class="border-t border-line bg-paper">
      <div class="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-9 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <NuxtLink to="/" class="font-display text-xl tracking-[-.05em] text-ink">fieldnotes<span class="text-forest">.</span></NuxtLink>
        <p>Thoughtful notes on technology, creativity, and the work in between.</p>
        <p>© {{ new Date().getFullYear() }} Fieldnotes. Built with Nuxt.</p>
      </div>
    </footer>
  </div>
</template>
