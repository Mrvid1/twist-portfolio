<template>
  <section id="work" class="section-pad py-24 lg:py-32 bg-carbon relative overflow-hidden">
    <div class="max-w-[1600px] mx-auto">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
        <div>
          <p class="label-line mb-6 reveal">{{ t('work.eyebrow') }}</p>
          <h2 class="reveal font-display text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.9] tracking-tightest text-bone">
            {{ t('work.title1') }}
            <br />
            <span class="text-stroke">{{ t('work.title2') }}</span>
          </h2>
        </div>
        <p class="reveal text-mist max-w-md text-base lg:text-lg leading-relaxed lg:pb-3">
          {{ t('work.lead') }}
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
        <article
          v-for="(project, index) in projects"
          :key="index"
          class="project-card reveal group relative"
        >
          <div class="relative aspect-[4/3] overflow-hidden bg-graphite border border-bone/10">
            <div class="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" :style="{ background: project.bg }">
              <div class="absolute inset-0 opacity-30" :style="{ backgroundImage: project.pattern }"></div>
              <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"></div>
              <div class="absolute inset-0 p-6 sm:p-8 flex flex-col">
                <div class="flex items-center justify-between gap-4">
                  <span class="font-display text-lg sm:text-xl tracking-wider text-bone/80">{{ project.name }}</span>
                  <span class="text-[10px] tracking-[0.2em] uppercase text-bone/60 border border-bone/15 px-3 py-1 bg-ink/20 backdrop-blur-sm">{{ project.type }}</span>
                </div>
                <div class="mt-auto flex items-end justify-between gap-4">
                  <div class="space-y-3 w-full max-w-[70%]">
                    <div class="h-px bg-bone/20 w-full"></div>
                    <div class="h-px bg-bone/10 w-2/3"></div>
                    <div class="h-px bg-bone/10 w-1/2"></div>
                  </div>
                  <div class="w-16 h-16 sm:w-20 sm:h-20 border border-twist-red/40 flex items-center justify-center text-twist-red/90 font-display text-2xl bg-ink/20 backdrop-blur-sm">
                    {{ String(index + 1).padStart(2, '0') }}
                  </div>
                </div>
              </div>
            </div>

            <div class="absolute inset-0 bg-twist-red/0 group-hover:bg-twist-red/[0.06] transition-colors duration-500"></div>
            <div class="absolute top-6 right-6 w-12 h-12 rounded-full border border-bone/20 flex items-center justify-center text-bone translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-ink/30 backdrop-blur-sm">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </div>
          </div>

          <div class="pt-6 flex items-start justify-between gap-6">
            <div>
              <p class="text-xs tracking-[0.2em] uppercase text-twist-red mb-2">{{ project.category }}</p>
              <h3 class="font-display text-2xl sm:text-3xl tracking-wide text-bone group-hover:text-twist-red transition-colors duration-300">
                {{ project.name }}
              </h3>
              <p class="text-mist mt-2 text-sm sm:text-base leading-relaxed max-w-md">{{ project.description }}</p>
            </div>
            <span class="hidden sm:block text-bone/15 font-display text-5xl leading-none">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
        </article>
      </div>

      <div class="reveal mt-14 lg:mt-16 pt-8 border-t border-bone/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p class="text-mist text-base max-w-md">
          {{ t('work.ctaLabel') }}
        </p>
        <a href="#contact" class="inline-flex items-center gap-4 text-bone font-semibold tracking-[0.12em] uppercase text-sm group">
          <span class="group-hover:text-twist-red transition-colors">{{ t('work.cta') }}</span>
          <span class="w-12 h-12 border border-bone/20 flex items-center justify-center group-hover:border-twist-red group-hover:bg-twist-red transition-all duration-300">
            <svg class="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const visuals = [
  {
    bg: 'linear-gradient(135deg, #1a1a1a 0%, #2a1614 50%, #141414 100%)',
    pattern: 'repeating-linear-gradient(135deg, transparent, transparent 28px, rgba(230,59,46,0.08) 28px, rgba(230,59,46,0.08) 29px)'
  },
  {
    bg: 'linear-gradient(135deg, #141414 0%, #1c1c1c 40%, #2a1a12 100%)',
    pattern: 'radial-gradient(circle at 1px 1px, rgba(245,240,232,0.07) 1px, transparent 0)'
  },
  {
    bg: 'linear-gradient(160deg, #1f1212 0%, #141414 45%, #1a1a1a 100%)',
    pattern: 'linear-gradient(to right, rgba(245,240,232,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,240,232,0.04) 1px, transparent 1px)'
  },
  {
    bg: 'linear-gradient(135deg, #161616 0%, #201614 60%, #1a1410 100%)',
    pattern: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(245,240,232,0.03) 39px, rgba(245,240,232,0.03) 40px)'
  }
]

const projects = computed(() => {
  const items = t('work.items') as any[]
  return items.map((item, i) => ({ ...item, ...visuals[i] }))
})
</script>
