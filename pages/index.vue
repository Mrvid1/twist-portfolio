<template>
  <div>
    <NavBar />
    <main>
      <HeroSection />
      <MarqueeStrip />
      <ServicesSection />
      <WorkSection />
      <ProcessSection />
      <AboutSection />
      <ContactSection />
    </main>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
const { $gsap, $ScrollTrigger } = useNuxtApp()

let ctx: ReturnType<typeof $gsap.context> | null = null

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    // Make sure reveal elements are visible
    document.querySelectorAll('.reveal').forEach((el) => {
      (el as HTMLElement).style.opacity = '1'
      ;(el as HTMLElement).style.transform = 'none'
    })
    return
  }

  ctx = $gsap.context(() => {
    // Generic reveal on scroll (exclude cards which have their own animation)
    $gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      if (el.classList.contains('service-card') || el.classList.contains('project-card')) return
      $gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      )
    })

    // Service cards stagger a bit per row
    $gsap.utils.toArray<HTMLElement>('.service-card').forEach((card, i) => {
      $gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: (i % 2) * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true
          }
        }
      )
    })

    // Project cards parallax-ish lift
    $gsap.utils.toArray<HTMLElement>('.project-card').forEach((card, i) => {
      $gsap.fromTo(
        card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: (i % 2) * 0.12,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true
          }
        }
      )
    })
  })
})

onBeforeUnmount(() => {
  if (ctx) ctx.revert()
  // Clean up any stray triggers
  $ScrollTrigger.getAll().forEach((t: any) => t.kill())
})
</script>
