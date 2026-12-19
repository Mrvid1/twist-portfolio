<template>
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-500"
    :class="scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-bone/5' : 'bg-transparent'"
  >
    <nav class="section-pad flex items-center justify-between h-20 lg:h-24">
      <a href="#top" class="flex items-center gap-2 group" :aria-label="t('nav.home')">
        <BrandLogo :size="36" :wordmark="true" wordmark-class="text-3xl" />
      </a>

      <div class="hidden lg:flex items-center gap-8 xl:gap-10">
        <a
          v-for="item in links"
          :key="item.href"
          :href="item.href"
          class="nav-link text-[13px] tracking-[0.2em] uppercase text-mist hover:text-bone transition-colors duration-300 relative"
        >
          {{ item.label }}
        </a>

        <div class="flex items-center gap-1 ml-2 border border-bone/10 px-1 py-1">
          <button
            v-for="l in locales"
            :key="l.code"
            @click="setLocale(l.code)"
            class="px-2.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-all duration-200"
            :class="locale === l.code ? 'bg-twist-red text-bone' : 'text-mist hover:text-bone'"
            :aria-label="`Switch language to ${l.label}`"
            :aria-pressed="locale === l.code"
          >
            {{ l.label }}
          </button>
        </div>

        <a href="#contact" class="btn-primary !py-3 !px-6 !text-[12px]">
          {{ t('nav.cta') }}
        </a>
      </div>

      <button
        class="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        @click="open = !open"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="t('nav.menuOpen')"
      >
        <span class="block h-px bg-bone transition-all duration-300" :class="open ? 'w-6 rotate-45 translate-y-[4px]' : 'w-6'"></span>
        <span class="block h-px bg-bone transition-all duration-300" :class="open ? 'w-6 -rotate-45 -translate-y-[3px]' : 'w-4 ml-2'"></span>
      </button>
    </nav>

    <Transition name="menu">
      <div
        v-if="open"
        id="mobile-menu"
        class="lg:hidden bg-ink/98 backdrop-blur-lg border-t border-bone/5 section-pad pb-10 pt-6"
      >
        <div class="flex flex-col gap-5">
          <a
            v-for="item in links"
            :key="item.href"
            :href="item.href"
            class="font-display text-4xl tracking-wide text-bone hover:text-twist-red transition-colors"
            @click="open = false"
          >
            {{ item.label }}
          </a>

          <div class="flex items-center gap-2 pt-4">
            <button
              v-for="l in locales"
              :key="l.code"
              @click="setLocale(l.code)"
              class="px-3 py-2 text-[12px] tracking-[0.14em] uppercase border transition-all duration-200"
              :class="locale === l.code ? 'bg-twist-red border-twist-red text-bone' : 'border-bone/15 text-mist'"
            >
              {{ l.label }}
            </button>
          </div>

          <a href="#contact" class="btn-primary mt-2 self-start" @click="open = false">
            {{ t('nav.cta') }}
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import type { Locale } from '~/composables/useI18n'

const { t, locale, setLocale } = useI18n()
const open = ref(false)
const scrolled = ref(false)

const locales: { code: Locale; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'ua', label: 'UA' },
  { code: 'en', label: 'EN' }
]

const links = computed(() => [
  { label: t('nav.services'), href: '#services' },
  { label: t('nav.work'), href: '#work' },
  { label: t('nav.process'), href: '#process' },
  { label: t('nav.about'), href: '#about' }
])

const onScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 100%;
  height: 1px;
  background: #e63b2e;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease;
}
.nav-link:hover::after {
  transform: scaleX(1);
}
.menu-enter-active,
.menu-leave-active {
  transition: all 0.35s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
