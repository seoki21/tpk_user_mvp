<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import LottieAnimation from '@/components/ui/LottieAnimation.vue'
import celebrationData from '@/assets/lottie/success-check.json'

const visible = ref(true)
let timer: ReturnType<typeof setTimeout>

onMounted(() => {
  timer = setTimeout(() => (visible.value = false), 2200)
})
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div v-if="visible" class="result-celebration">
    <LottieAnimation
      :animation-data="celebrationData"
      :loop="false"
      :autoplay="true"
      :width="180"
      :height="180"
    />
  </div>
</template>

<style scoped>
.result-celebration {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.8);
  animation: result-celebration 2.2s ease-in forwards;
  pointer-events: none;
}

@keyframes result-celebration {
  0% { opacity: 0; }
  10% { opacity: 1; }
  75% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
