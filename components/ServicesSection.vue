<template>
  <section id="services" class="section-pad py-24 lg:py-32 bg-ink relative">
    <div class="max-w-[1600px] mx-auto">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
        <div>
          <p class="label-line mb-6 reveal">Что мы делаем</p>
          <h2 class="reveal font-display text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.9] tracking-tightest text-bone">
            УСЛУГИ, КОТОРЫЕ
            <br />
            <span class="text-twist-red">ПРИНОСЯТ РЕЗУЛЬТАТ</span>
          </h2>
        </div>
        <p class="reveal text-mist max-w-md text-base lg:text-lg leading-relaxed lg:pb-3">
          Берём на себя полный цикл — от идеи и прототипа до запуска и поддержки.
          Каждый продукт собираем под задачу бизнеса.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-px bg-bone/10 border border-bone/10">
        <article
          v-for="(service, index) in services"
          :key="service.title"
          class="service-card reveal group relative bg-ink p-8 sm:p-10 lg:p-12 min-h-[280px] sm:min-h-[320px] flex flex-col justify-between overflow-hidden transition-colors duration-500 hover:bg-carbon"
        >
          <div class="absolute top-0 left-0 w-full h-[2px] bg-twist-red scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
          <div class="flex items-start justify-between gap-6">
            <span class="font-display text-5xl sm:text-6xl text-bone/[0.07] group-hover:text-twist-red/20 transition-colors duration-500">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <div class="w-14 h-14 flex items-center justify-center border border-bone/10 text-twist-red group-hover:border-twist-red/40 group-hover:bg-twist-red/5 transition-all duration-300">
              <component :is="service.icon" class="w-7 h-7" />
            </div>
          </div>
          <div class="mt-10">
            <h3 class="font-display text-3xl sm:text-4xl tracking-wide text-bone mb-4 group-hover:translate-x-1 transition-transform duration-300">
              {{ service.title }}
            </h3>
            <p class="text-mist leading-relaxed max-w-md">
              {{ service.description }}
            </p>
            <ul class="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              <li v-for="tag in service.tags" :key="tag" class="text-xs tracking-[0.14em] uppercase text-bone/50">
                {{ tag }}
              </li>
            </ul>
          </div>
          <div class="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-twist-red/0 group-hover:bg-twist-red/10 blur-2xl transition-all duration-500"></div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'

const iconBase = (children: any[]) =>
  defineComponent({
    render() {
      return h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', 'stroke-width': 1.5, 'aria-hidden': 'true' }, children)
    }
  })

const IconWeb = iconBase([
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M12 21a9 9 0 100-18 9 9 0 000 18z' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M3.6 9h16.8M3.6 15h16.8' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18' })
])

const IconBot = iconBase([
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M8 10h.01M16 10h.01M9 16h6' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M12 3v2m-6 4h12a2 2 0 012 2v5a3 3 0 01-3 3H7a3 3 0 01-3-3v-5a2 2 0 012-2z' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M7 19l-2 2m12-2l2 2' })
])

const IconCrm = iconBase([
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M6.75 4.5v4.5m5.25-1.5v4.5m4.5-7.5v4.5' })
])

const IconCustom = iconBase([
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', d: 'M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5' })
])

const services = [
  {
    title: 'Сайты и веб-сервисы',
    description: 'Лендинги, корпоративные сайты и веб-приложения, которые быстро грузятся, красиво выглядят и конвертируют посетителей в клиентов.',
    tags: ['Landing', 'Корпоративный сайт', 'Веб-приложение'],
    icon: IconWeb
  },
  {
    title: 'Телеграм-боты',
    description: 'Боты для продаж, поддержки, записи и автоматизации рутины. Интегрируем с вашими системами и делаем удобными для клиентов.',
    tags: ['Продажи', 'Поддержка', 'Автоматизация'],
    icon: IconBot
  },
  {
    title: 'CRM-системы',
    description: 'Настраиваем и разрабатываем CRM под ваши процессы: воронки, заявки, аналитика и контроль команды в одном месте.',
    tags: ['Воронки', 'Аналитика', 'Интеграции'],
    icon: IconCrm
  },
  {
    title: 'Индивидуальная разработка',
    description: 'Нестандартные задачи требуют нестандартных решений. Проектируем и собираем продукты под уникальные требования вашего бизнеса.',
    tags: ['MVP', 'Интеграции', 'Под ключ'],
    icon: IconCustom
  }
]
</script>
