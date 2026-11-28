<script setup lang="ts">
const email = ref('')
const submitted = ref(false)
const error = ref('')

function subscribe() {
  error.value = ''
  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    error.value = 'Enter a valid email address.'
    return
  }
  submitted.value = true
  email.value = ''
}
</script>

<template>
  <form v-if="!submitted" class="flex flex-col gap-3 sm:flex-row" @submit.prevent="subscribe">
    <label for="newsletter-email" class="sr-only">Email address</label>
    <input id="newsletter-email" v-model="email" type="email" autocomplete="email" placeholder="Your email address" class="min-w-0 flex-1 rounded-full border border-[#d5ddd4] bg-white px-5 py-4 text-sm outline-none transition placeholder:text-[#9aa49b] focus:border-forest focus:ring-2 focus:ring-forest/10" />
    <button type="submit" class="rounded-full bg-forest px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#244437]">Subscribe&nbsp; ↗</button>
    <p v-if="error" class="text-xs text-red-700 sm:absolute sm:mt-[4.25rem]">{{ error }}</p>
  </form>
  <p v-else class="rounded-2xl border border-[#cbdcc9] bg-white/70 px-5 py-4 text-sm text-forest">You’re on the list. Thanks for reading with us.</p>
</template>
