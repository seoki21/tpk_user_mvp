import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const locale = ref<string>('ko')
  const onboardingCompleted = ref<boolean>(false)

  function setLocale(lang: string) {
    locale.value = lang
  }

  function completeOnboarding() {
    onboardingCompleted.value = true
  }

  return { locale, onboardingCompleted, setLocale, completeOnboarding }
})
