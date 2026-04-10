<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  value: number
  height?: number
  color?: string
  trackColor?: string
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: 6,
  color: 'var(--color-primary)',
  trackColor: 'var(--color-divider)',
  ariaLabel: '',
})

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="clamped"
    :aria-valuemin="0"
    :aria-valuemax="100"
    :aria-label="ariaLabel || `진행률 ${clamped}%`"
    :style="{
      width: '100%',
      height: `${height}px`,
      backgroundColor: trackColor,
      borderRadius: `${height}px`,
      overflow: 'hidden',
    }"
  >
    <div
      :style="{
        width: `${clamped}%`,
        height: '100%',
        backgroundColor: color,
        borderRadius: `${height}px`,
        transition: 'width 0.4s ease',
      }"
    />
  </div>
</template>
