<template>
  <div class="grain">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const { initLocale, locale } = useI18n()

onMounted(() => {
  initLocale()
})

useHead(() => ({
  htmlAttrs: { lang: locale.value === 'ua' ? 'uk' : locale.value },
  title: locale.value === 'en'
    ? 'Twist — Digital Product Agency'
    : locale.value === 'ua'
      ? 'Twist — Агенція цифрової розробки'
      : 'Twist — Агентство цифровой разработки'
}))
</script>
