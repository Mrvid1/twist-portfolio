<template>
  <section id="process" class="section-pad py-24 lg:py-32 bg-ink relative overflow-hidden">
    <div class="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-twist-red/5 blur-[120px] pointer-events-none" aria-hidden="true"></div>
    <div class="max-w-[1600px] mx-auto">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div class="lg:col-span-4">
          <div class="lg:sticky lg:top-28">
            <p class="label-line mb-6 reveal">{{ t('process.eyebrow') }}</p>
            <h2 class="reveal font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.9] tracking-tightest text-bone mb-8">
              {{ t('process.title1') }}
              <br />
              <span class="text-twist-red">{{ t('process.title2') }}</span>
            </h2>
            <p class="reveal text-mist leading-relaxed max-w-sm mb-10">
              {{ t('process.lead') }}
            </p>
            <a href="#contact" class="reveal btn-outline">
              {{ t('process.cta') }}
            </a>
          </div>
        </div>

        <div class="lg:col-span-8">
          <div class="space-y-0">
            <div
              v-for="(step, index) in steps"
              :key="index"
              class="reveal group grid sm:grid-cols-[100px_1fr] gap-6 sm:gap-8 py-10 border-t border-bone/10 last:border-b"
            >
              <div class="flex sm:flex-col items-start gap-4 sm:gap-2">
                <span class="font-display text-5xl sm:text-6xl text-twist-red/80 leading-none">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="sm:hidden mt-2 w-8 h-px bg-bone/20"></span>
              </div>
              <div>
                <h3 class="font-display text-2xl sm:text-3xl tracking-wide text-bone mb-3 group-hover:text-twist-red transition-colors duration-300">
                  {{ step.title }}
                </h3>
                <p class="text-mist leading-relaxed max-w-xl">
                  {{ step.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const steps = computed(() => t('process.steps') as any[])
</script>
