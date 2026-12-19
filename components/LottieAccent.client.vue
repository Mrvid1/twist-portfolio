<template>
  <div class="lottie-accent relative" :class="containerClass">
    <ClientOnly>
      <DotLottieVue
        v-if="!failed"
        :src="src"
        autoplay
        loop
        :style="{ width: '100%', height: '100%' }"
        @error="failed = true"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <div class="fallback-orbit">
          <div class="fallback-orbit-inner"></div>
        </div>
      </div>
      <template #fallback>
        <div class="w-full h-full flex items-center justify-center">
          <div class="fallback-orbit">
            <div class="fallback-orbit-inner"></div>
          </div>
        </div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { DotLottieVue } from '@lottiefiles/dotlottie-vue'

withDefaults(defineProps<{
  src?: string
  containerClass?: string
}>(), {
  // Google Noto animated emoji (lightning) - stable public CDN
  src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/26a1/lottie.json',
  containerClass: ''
})

const failed = ref(false)
</script>

<style scoped>
.fallback-orbit {
  width: min(260px, 70%);
  aspect-ratio: 1;
  border: 1px solid rgba(230, 59, 46, 0.35);
  border-radius: 50%;
  position: relative;
  animation: spin 14s linear infinite;
}
.fallback-orbit::before,
.fallback-orbit::after {
  content: '';
  position: absolute;
  border-radius: 50%;
}
.fallback-orbit::before {
  inset: 14%;
  border: 1px solid rgba(245, 240, 232, 0.15);
}
.fallback-orbit::after {
  width: 10px;
  height: 10px;
  background: #e63b2e;
  top: -5px;
  left: 50%;
  margin-left: -5px;
  box-shadow: 0 0 20px rgba(230, 59, 46, 0.8);
}
.fallback-orbit-inner {
  position: absolute;
  inset: 28%;
  border: 1px solid rgba(230, 59, 46, 0.2);
  border-radius: 50%;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
