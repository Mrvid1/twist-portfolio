<template>
  <div class="flex items-center gap-2 select-none" :aria-label="label">
    <svg :width="size" :height="size" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0">
      <defs>
        <linearGradient id="twg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff6a3d"/>
          <stop offset="100%" stop-color="#e63b2e"/>
        </linearGradient>
      </defs>
      <path d="M18 14H46" stroke="url(#twg)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M32 14V50" stroke="#F5F0E8" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M18 50H46" stroke="rgba(245,240,232,0.25)" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M46 14L22 42" stroke="url(#twg)" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
      <circle cx="46" cy="14" r="4" fill="#e63b2e"/>
    </svg>
    <span v-if="wordmark" class="font-display tracking-[0.08em] text-bone" :class="wordmarkClass">TWIST</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  size?: number
  wordmark?: boolean
  wordmarkClass?: string
  label?: string
}>(), {
  size: 34,
  wordmark: true,
  wordmarkClass: 'text-3xl',
  label: 'Twist'
})
</script>
