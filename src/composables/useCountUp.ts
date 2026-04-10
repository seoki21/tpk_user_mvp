import { ref, watch, onUnmounted } from 'vue'

export function useCountUp(target: () => number, duration = 1200) {
  const value = ref(0)
  let rafId: number | null = null

  function animate(targetVal: number) {
    if (targetVal === 0) {
      value.value = 0
      return
    }

    let start: number | null = null

    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      value.value = Math.round(eased * targetVal)

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
  }

  watch(target, (newVal) => {
    if (rafId !== null) cancelAnimationFrame(rafId)
    animate(newVal)
  }, { immediate: true })

  onUnmounted(() => {
    if (rafId !== null) cancelAnimationFrame(rafId)
  })

  return value
}
