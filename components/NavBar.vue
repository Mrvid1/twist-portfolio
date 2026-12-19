<template>
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-500"
    :class="scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-bone/5' : 'bg-transparent'"
  >
    <nav class="section-pad flex items-center justify-between h-20 lg:h-24">
      <a href="#top" class="flex items-center gap-2 group" aria-label="Twist — на главную">
        <span class="font-display text-3xl tracking-[0.08em] text-bone group-hover:text-twist-red transition-colors duration-300">
          TWIST
        </span>
        <span class="w-2 h-2 rounded-full bg-twist-red mt-2 group-hover:scale-150 transition-transform duration-300"></span>
      </a>

      <div class="hidden md:flex items-center gap-10">
        <a
          v-for="item in links"
          :key="item.href"
          :href="item.href"
          class="nav-link text-[13px] tracking-[0.2em] uppercase text-mist hover:text-bone transition-colors duration-300 relative"
        >
          {{ item.label }}
        </a>
        <a href="#contact" class="btn-primary !py-3 !px-6 !text-[12px]">
          Обсудить проект
        </a>
      </div>

      <button
        class="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        @click="open = !open"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        aria-label="Открыть меню"
      >
        <span class="block h-px bg-bone transition-all duration-300" :class="open ? 'w-6 rotate-45 translate-y-[4px]' : 'w-6'"></span>
        <span class="block h-px bg-bone transition-all duration-300" :class="open ? 'w-6 -rotate-45 -translate-y-[3px]' : 'w-4 ml-2'"></span>
      </button>
    </nav>

    <Transition name="menu">
      <div
        v-if="open"
        id="mobile-menu"
        class="md:hidden bg-ink/98 backdrop-blur-lg border-t border-bone/5 section-pad pb-10 pt-6"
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
          <a href="#contact" class="btn-primary mt-4 self-start" @click="open = false">
            Обсудить проект
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const open = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Услуги', href: '#services' },
  { label: 'Проекты', href: '#work' },
  { label: 'Процесс', href: '#process' },
  { label: 'О нас', href: '#about' }
]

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
