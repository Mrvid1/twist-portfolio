<template>
  <div class="relative py-6 border-y border-bone/10 bg-carbon overflow-hidden" aria-hidden="true">
    <div class="marquee-track flex items-center gap-10 whitespace-nowrap">
      <template v-for="n in 2" :key="n">
        <span
          v-for="(item, i) in items"
          :key="`${n}-${i}`"
          class="flex items-center gap-10"
        >
          <span class="font-display text-2xl sm:text-3xl tracking-[0.08em] text-bone/80">{{ item }}</span>
          <span class="w-2 h-2 rotate-45 bg-twist-red flex-shrink-0"></span>
        </span>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const items = [
  'ВЕБ-РАЗРАБОТКА',
  'ТЕЛЕГРАМ-БОТЫ',
  'CRM-СИСТЕМЫ',
  'АВТОМАТИЗАЦИЯ',
  'UX/UI ДИЗАЙН',
  'ПОДДЕРЖКА'
]
</script>

<style scoped>
.marquee-track {
  animation: marquee 28s linear infinite;
  width: max-content;
}
.marquee-track:hover {
  animation-play-state: paused;
}
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
</style>
