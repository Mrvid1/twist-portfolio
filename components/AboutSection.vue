<template>
  <section id="about" class="section-pad py-24 lg:py-32 bg-carbon relative overflow-hidden">
    <div class="max-w-[1600px] mx-auto">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="reveal relative">
            <div class="relative aspect-[4/5] max-w-[520px] bg-graphite border border-bone/10 overflow-hidden">
              <!-- Abstract visual panel -->
              <div class="absolute inset-0 bg-gradient-to-br from-ink via-graphite to-[#2a1614]"></div>
              <div class="absolute inset-0 about-grid opacity-60"></div>
              <div class="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-twist-red/20 blur-[80px]"></div>
              <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-carbon to-transparent"></div>

              <div class="absolute inset-0 flex items-center justify-center p-10">
                <div class="relative w-full max-w-[320px] aspect-square">
                  <div class="absolute inset-0 border border-bone/10 rounded-full"></div>
                  <div class="absolute inset-[15%] border border-twist-red/30 rounded-full"></div>
                  <div class="absolute inset-[30%] border border-bone/10 rounded-full"></div>
                  <div class="absolute inset-0 flex items-center justify-center">
                    <span class="font-display text-[7rem] sm:text-[9rem] leading-none text-bone/90 tracking-tight">T<span class="text-twist-red">.</span></span>
                  </div>
                  <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-carbon px-4 py-2 border border-bone/10">
                    <span class="text-[10px] tracking-[0.25em] uppercase text-mist">Est. 2024</span>
                  </div>
                  <div class="absolute bottom-[15%] -right-4 bg-twist-red px-4 py-3">
                    <span class="font-display text-2xl text-bone tracking-wide">TWIST</span>
                  </div>
                </div>
              </div>

              <!-- Lottie accent -->
              <div class="absolute bottom-5 left-5 w-24 h-24 sm:w-28 sm:h-28 opacity-90 mix-blend-screen pointer-events-none">
                <LottieAccent container-class="w-full h-full" />
              </div>
            </div>
            <!-- offset frame -->
            <div class="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-full h-full border border-twist-red/20 -z-0 hidden sm:block max-w-[520px]" aria-hidden="true"></div>
          </div>
        </div>

        <div class="lg:col-span-7 order-1 lg:order-2 lg:pl-10">
          <p class="label-line mb-6 reveal">О студии</p>
          <h2 class="reveal font-display text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.9] tracking-tightest text-bone mb-8">
            МЫ — <span class="text-twist-red">TWIST</span>.
            <br />
            ДЕЛАЕМ СЛОЖНОЕ
            <br />
            <span class="text-stroke">ПРОСТЫМ.</span>
          </h2>
          <div class="reveal space-y-5 text-mist text-base lg:text-lg leading-relaxed max-w-2xl">
            <p>
              Twist — агентство разработки, которое помогает бизнесу расти через цифровые инструменты.
              Мы создаём сайты, телеграм-ботов, CRM и кастомные решения, которые экономят время и приносят заявки.
            </p>
            <p>
              Нам важно не просто «сдать проект», а сделать продукт понятным, удобным и полезным.
              Поэтому мы говорим на человеческом языке, предлагаем честные решения и держим фокус на результате.
            </p>
          </div>

          <div class="reveal mt-10 grid sm:grid-cols-3 gap-8 pt-10 border-t border-bone/10">
            <div>
              <p class="font-display text-3xl text-bone mb-2">Скорость</p>
              <p class="text-sm text-mist leading-relaxed">Работаем оперативно, не теряя качество.</p>
            </div>
            <div>
              <p class="font-display text-3xl text-bone mb-2">Честность</p>
              <p class="text-sm text-mist leading-relaxed">Только те решения, которые реально нужны.</p>
            </div>
            <div>
              <p class="font-display text-3xl text-bone mb-2">Вовлечённость</p>
              <p class="text-sm text-mist leading-relaxed">Относимся к проекту как к своему продукту.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  background-image:
    linear-gradient(to right, rgba(245, 240, 232, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(245, 240, 232, 0.05) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
