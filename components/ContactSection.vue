<template>
  <section id="contact" class="section-pad py-24 lg:py-32 bg-ink relative overflow-hidden">
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] max-w-[1000px] max-h-[500px] rounded-full bg-twist-red/10 blur-[140px]"></div>
    </div>

    <div class="max-w-[1600px] mx-auto relative">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-10">
        <div class="lg:col-span-5">
          <p class="label-line mb-6 reveal">{{ t('contact.eyebrow') }}</p>
          <h2 class="reveal font-display text-[clamp(2.6rem,6vw,5.8rem)] leading-[0.92] tracking-tightest text-bone mb-8 break-words">
            {{ t('contact.title1') }}
            <br />
            <span class="text-twist-red">{{ t('contact.title2') }}</span>
            <br />
            {{ t('contact.title3') }}
          </h2>
          <p class="reveal text-mist text-base lg:text-lg leading-relaxed max-w-md mb-10">
            {{ t('contact.lead') }}
          </p>

          <div class="reveal space-y-6">
            <a href="mailto:hello@twist.agency" class="group flex items-start gap-4">
              <span class="w-11 h-11 border border-bone/10 flex items-center justify-center text-twist-red group-hover:border-twist-red/50 transition-colors flex-shrink-0">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              <div>
                <p class="text-xs tracking-[0.18em] uppercase text-bone/50 mb-1">{{ t('contact.mailLabel') }}</p>
                <p class="text-bone group-hover:text-twist-red transition-colors break-all">hello@twist.agency</p>
              </div>
            </a>

            <a href="https://t.me/twist_agency" target="_blank" rel="noopener noreferrer" class="group flex items-start gap-4">
              <span class="w-11 h-11 border border-bone/10 flex items-center justify-center text-twist-red group-hover:border-twist-red/50 transition-colors flex-shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.05 3.58 2.87 10.97c-1.31.53-1.3 1.26-.24 1.58l4.92 1.54 1.9 5.83c.23.64.12.89.8.89.52 0 .75-.24 1.04-.52l2.36-2.3 4.92 3.63c.9.5 1.56.24 1.78-.84l3.22-15.18c.33-1.32-.5-1.92-1.52-1.42Z"/>
                </svg>
              </span>
              <div>
                <p class="text-xs tracking-[0.18em] uppercase text-bone/50 mb-1">{{ t('contact.tgLabel') }}</p>
                <p class="text-bone group-hover:text-twist-red transition-colors">@twist_agency</p>
              </div>
            </a>

            <div class="flex items-start gap-4">
              <span class="w-11 h-11 border border-bone/10 flex items-center justify-center text-twist-red flex-shrink-0">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <div>
                <p class="text-xs tracking-[0.18em] uppercase text-bone/50 mb-1">{{ t('contact.timeLabel') }}</p>
                <p class="text-bone">{{ t('contact.timeValue') }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="reveal bg-carbon/70 border border-bone/10 p-6 sm:p-8 lg:p-10 backdrop-blur-sm">
            <form @submit.prevent="handleSubmit" class="space-y-6">
              <div class="grid sm:grid-cols-2 gap-6">
                <label class="block min-w-0">
                  <span class="block text-xs tracking-[0.18em] uppercase text-mist mb-3">{{ t('contact.nameLabel') }}</span>
                  <input
                    v-model="form.name"
                    type="text"
                    name="name"
                    required
                    autocomplete="name"
                    :placeholder="t('contact.namePlaceholder')"
                    class="field"
                  />
                </label>
                <label class="block min-w-0">
                  <span class="block text-xs tracking-[0.18em] uppercase text-mist mb-3">{{ t('contact.contactLabel') }}</span>
                  <input
                    v-model="form.contact"
                    type="text"
                    name="contact"
                    required
                    :placeholder="t('contact.contactPlaceholder')"
                    class="field"
                  />
                </label>
              </div>

              <div class="block">
                <span class="block text-xs tracking-[0.18em] uppercase text-mist mb-3">{{ t('contact.serviceLabel') }}</span>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="option in serviceOptions"
                    :key="option"
                    type="button"
                    @click="toggleService(option)"
                    class="px-4 py-2 text-sm border transition-all duration-200"
                    :class="form.services.includes(option)
                      ? 'bg-twist-red border-twist-red text-bone'
                      : 'border-bone/15 text-mist hover:border-bone/40 hover:text-bone'"
                  >
                    {{ option }}
                  </button>
                </div>
              </div>

              <label class="block">
                <span class="block text-xs tracking-[0.18em] uppercase text-mist mb-3">{{ t('contact.messageLabel') }}</span>
                <textarea
                  v-model="form.message"
                  name="message"
                  rows="5"
                  required
                  :placeholder="t('contact.messagePlaceholder')"
                  class="field resize-none"
                ></textarea>
              </label>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
                <p class="text-xs text-mist/70 leading-relaxed max-w-xs">
                  {{ t('contact.consent') }}
                </p>
                <button type="submit" class="btn-primary self-start sm:self-auto">
                  <span>{{ submitted ? t('contact.sent') : t('contact.send') }}</span>
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              <p v-if="submitted" class="text-sm text-bone/80 bg-bone/5 border border-bone/10 p-4">
                {{ t('contact.sentNote') }}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const serviceOptions = computed(() => t('contact.serviceOptions') as string[])

const form = reactive({
  name: '',
  contact: '',
  services: [] as string[],
  message: ''
})

const submitted = ref(false)

const toggleService = (option: string) => {
  const idx = form.services.indexOf(option)
  if (idx === -1) form.services.push(option)
  else form.services.splice(idx, 1)
}

const handleSubmit = () => {
  const subject = encodeURIComponent(`Twist — ${form.name}`)
  const body = encodeURIComponent(
    `Name: ${form.name}\nContact: ${form.contact}\nServices: ${form.services.join(', ') || '-'}\nLang: ${locale.value}\n\nMessage:\n${form.message}`
  )
  submitted.value = true
  window.location.href = `mailto:hello@twist.agency?subject=${subject}&body=${body}`
}
</script>

<style scoped>
.field {
  @apply w-full bg-ink/60 border border-bone/10 px-4 py-4 text-bone placeholder:text-bone/25 outline-none transition-all duration-300;
  min-width: 0;
}
.field:focus {
  @apply border-twist-red/70;
  box-shadow: 0 0 0 3px rgba(230, 59, 46, 0.08);
}
</style>
