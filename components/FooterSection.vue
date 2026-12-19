<template>
  <footer class="bg-carbon border-t border-bone/10">
    <div class="section-pad py-14 lg:py-16">
      <div class="max-w-[1600px] mx-auto">
        <div class="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div class="lg:col-span-5">
            <div class="flex items-center gap-2 mb-5">
              <span class="font-display text-4xl tracking-[0.08em] text-bone">TWIST</span>
              <span class="w-2 h-2 rounded-full bg-twist-red mt-2"></span>
            </div>
            <p class="text-mist leading-relaxed max-w-sm">
              Агентство разработки цифровых продуктов.
              Сайты, боты, CRM и решения под задачи вашего бизнеса.
            </p>
          </div>

          <div class="lg:col-span-3">
            <p class="text-xs tracking-[0.2em] uppercase text-bone/50 mb-5">Навигация</p>
            <ul class="space-y-3">
              <li v-for="link in nav" :key="link.href">
                <a :href="link.href" class="text-mist hover:text-bone transition-colors duration-200">{{ link.label }}</a>
              </li>
            </ul>
          </div>

          <div class="lg:col-span-4">
            <p class="text-xs tracking-[0.2em] uppercase text-bone/50 mb-5">На связи</p>
            <ul class="space-y-3">
              <li>
                <a href="mailto:hello@twist.agency" class="text-mist hover:text-twist-red transition-colors duration-200">hello@twist.agency</a>
              </li>
              <li>
                <a href="https://t.me/twist_agency" target="_blank" rel="noopener noreferrer" class="text-mist hover:text-twist-red transition-colors duration-200">Telegram: @twist_agency</a>
              </li>
            </ul>
            <div class="mt-8">
              <a href="#contact" class="inline-flex items-center gap-3 text-sm tracking-[0.14em] uppercase text-bone hover:text-twist-red transition-colors group">
                <span>Начать проект</span>
                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div class="mt-14 pt-6 border-t border-bone/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p class="text-sm text-bone/40">© {{ year }} Twist. Все права защищены.</p>
          <p class="text-sm text-bone/40">Сделано с вниманием к деталям.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const nav = [
  { label: 'Услуги', href: '#services' },
  { label: 'Проекты', href: '#work' },
  { label: 'Процесс', href: '#process' },
  { label: 'О нас', href: '#about' },
  { label: 'Контакты', href: '#contact' }
]
</script>
