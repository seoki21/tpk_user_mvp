<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import LottieAnimation from '@/components/ui/LottieAnimation.vue'
import logoAnimation from '@/assets/lottie/sparkle.json'

const router = useRouter()
const started = ref(false)

let timer: ReturnType<typeof setTimeout>

onMounted(() => {
  requestAnimationFrame(() => (started.value = true))
  timer = setTimeout(() => router.push('/onboarding/intro'), 2500)
})

onUnmounted(() => clearTimeout(timer))

function onAnimComplete() {
  router.push('/onboarding/intro')
}
</script>

<template>
  <div
    :style="{
      minHeight: '100svh',
      backgroundColor: 'var(--color-primary-dark)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      padding: '32px 24px',
    }"
  >
    <div :style="{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }">
      <LottieAnimation
        :animation-data="logoAnimation"
        :loop="false"
        :autoplay="true"
        width="120px"
        height="120px"
        @complete="onAnimComplete"
      />

      <div style="text-align: center">
        <h1 :style="{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '0 0 8px 0', letterSpacing: '-0.3px' }">
          TOPIK 문제은행
        </h1>
        <p :style="{ fontSize: '14px', color: 'var(--color-primary-muted)', margin: 0 }">
          한국어능력시험 학습 플랫폼
        </p>
      </div>
    </div>

    <div :style="{ position: 'absolute', bottom: '80px', left: '24px', right: '24px' }">
      <div
        :style="{
          height: '4px',
          backgroundColor: 'rgba(255,255,255,0.12)',
          borderRadius: '2px',
          overflow: 'hidden',
        }"
        role="progressbar"
        :aria-valuenow="started ? 100 : 0"
        :aria-valuemin="0"
        :aria-valuemax="100"
        aria-label="로딩 중"
      >
        <div
          :style="{
            height: '100%',
            width: started ? '100%' : '0%',
            backgroundColor: 'var(--color-primary-muted)',
            borderRadius: '2px',
            transition: 'width 2s linear',
          }"
        />
      </div>
    </div>

    <p :style="{ position: 'absolute', bottom: '40px', left: 0, right: 0, textAlign: 'center', fontSize: '11px', color: 'var(--color-primary)', margin: 0 }">
      Powered by Claude AI
    </p>
  </div>
</template>
