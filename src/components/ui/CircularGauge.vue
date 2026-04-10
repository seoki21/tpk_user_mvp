<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface Props {
  value: number
  size?: number
  strokeWidth?: number
  color?: string
  trackColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 140,
  strokeWidth: 8,
  color: 'var(--color-primary)',
  trackColor: 'var(--color-divider)',
})

const animatedValue = ref(0)

onMounted(() => {
  requestAnimationFrame(() => {
    animatedValue.value = props.value
  })
})

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const offset = computed(
  () => circumference.value - (animatedValue.value / 100) * circumference.value
)
</script>

<template>
  <div
    :style="{
      position: 'relative',
      zIndex: 1,
      width: `${size}px`,
      height: `${size}px`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }"
  >
    <svg
      :width="size"
      :height="size"
      :style="{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }"
      aria-hidden="true"
    >
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="trackColor"
        :stroke-width="strokeWidth"
      />
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="offset"
        style="transition: stroke-dashoffset 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
      />
    </svg>
    <div style="position: relative; z-index: 1">
      <slot />
    </div>
  </div>
</template>
