<script setup lang="ts">
import { Vue3Lottie } from 'vue3-lottie'

interface Props {
  animationData: unknown
  loop?: boolean
  autoplay?: boolean
  width?: number | string
  height?: number | string
}

withDefaults(defineProps<Props>(), {
  loop: false,
  autoplay: true,
  width: undefined,
  height: undefined,
})

const emit = defineEmits<{
  complete: []
}>()
</script>

<template>
  <Vue3Lottie
    :animation-data="animationData"
    :loop="loop"
    :auto-play="autoplay"
    :width="typeof width === 'number' ? `${width}px` : width"
    :height="typeof height === 'number' ? `${height}px` : height"
    @on-complete="emit('complete')"
  />
</template>
