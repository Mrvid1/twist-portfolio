<template>
  <section id="top" class="relative min-h-screen flex items-end overflow-hidden bg-ink">
    <!-- Decorative grid -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="hero-grid absolute inset-0"></div>
      <div class="absolute top-[-10%] right-[-5%] w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] rounded-full bg-twist-red/10 blur-[120px]"></div>
      <div class="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full bg-ember/10 blur-[100px]"></div>
      <!-- vertical lines -->
      <div class="hidden lg:block absolute top-0 left-[25%] w-px h-full bg-bone/[0.04]"></div>
      <div class="hidden lg:block absolute top-0 left-[50%] w-px h-full bg-bone/[0.04]"></div>
      <div class="hidden lg:block absolute top-0 left-[75%] w-px h-full bg-bone/[0.04]"></div>
    </div>

    <div class="section-pad relative w-full pt-32 pb-12 lg:pb-16">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
        <div class="lg:col-span-8">
          <p class="label-line hero-reveal mb-8">
            <span>Агентство цифровой разработки</span>
          </p>
          <h1 class="hero-title font-display leading-[0.88] tracking-tightest text-bone">
            <span class="block hero-line overflow-hidden">
              <span class="hero-line-inner block text-[clamp(3.8rem,11.5vw,11rem)]">СОЗДАЁМ</span>
            </span>
            <span class="block hero-line overflow-hidden">
              <span class="hero-line-inner block text-[clamp(3.8rem,11.5vw,11rem)]">
                <span class="text-twist-red">ЦИФРОВОЙ</span>
              </span>
            </span>
            <span class="block hero-line overflow-hidden">
              <span class="hero-line-inner block text-[clamp(3.8rem,11.5vw,11rem)]">
                Продукт<span class="text-twist-red">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div class="lg:col-span-4 lg:pb-4">
          <p class="hero-reveal text-mist text-base sm:text-lg leading-relaxed max-w-md mb-10">
            Сайты, боты, CRM и сервисы, которые работают на ваш бизнес.
            Мы в Twist превращаем идеи в инструменты роста.
          </p>
          <div class="hero-reveal flex flex-wrap items-center gap-4">
            <a href="#contact" class="btn-primary">
              <span>Начать проект</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#work" class="btn-outline">Смотреть работы</a>
          </div>
        </div>
      </div>

      <div class="hero-reveal mt-16 lg:mt-20 pt-8 border-t border-bone/10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
        <div class="flex gap-10 sm:gap-16">
          <div>
            <p class="font-display text-4xl sm:text-5xl text-bone">50<span class="text-twist-red">+</span></p>
            <p class="text-mist text-sm mt-2 tracking-wide">проектов запущено</p>
          </div>
          <div>
            <p class="font-display text-4xl sm:text-5xl text-bone">4</p>
            <p class="text-mist text-sm mt-2 tracking-wide">направления экспертизы</p>
          </div>
          <div>
            <p class="font-display text-4xl sm:text-5xl text-bone">24/7</p>
            <p class="text-mist text-sm mt-2 tracking-wide">на связи с клиентом</p>
          </div>
        </div>
        <a href="#services" class="hidden sm:inline-flex items-center gap-3 text-mist text-xs tracking-[0.25em] uppercase hover:text-bone transition-colors group">
          <span>Скролл</span>
          <span class="w-px h-10 bg-bone/20 relative overflow-hidden">
            <span class="absolute inset-x-0 top-0 h-4 bg-twist-red scroll-line"></span>
          </span>
        </a>
      </div>
    </div>

    <!-- big decorative word -->
    <div class="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden xl:block" aria-hidden="true">
      <span class="font-display text-[22vw] leading-none text-stroke opacity-[0.07] block pr-4">TW</span>
    </div>
  </section>
</template>

<script setup lang="ts">
const { $gsap } = useNuxtApp()

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const tl = $gsap.timeline({ defaults: { ease: 'power4.out' } })
  tl.from('.hero-line-inner', {
    yPercent: 110,
    duration: 1.2,
    stagger: 0.12,
    delay: 0.2
  })
  tl.from('.hero-reveal', {
    y: 30,
    opacity: 0,
    duration: 0.9,
    stagger: 0.15
  }, '-=0.7')
})
</script>

<style scoped>
.hero-grid {
  background-image:
    linear-gradient(to right, rgba(245, 240, 232, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 240, 232, 0.035) 1px, transparent 1px);
  background-size: 120px 120px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 40%, black 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 40%, black 30%, transparent 100%);
}
.scroll-line {
  animation: scrollDrop 1.8s ease-in-out infinite;
}
@keyframes scrollDrop {
  0% { transform: translateY(-100%); opacity: 0; }
  30% { opacity: 1; }
  100% { transform: translateY(250%); opacity: 0; }
}
</style>
