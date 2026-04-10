<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import FlagIcon from '@/components/ui/FlagIcon.vue'

const router = useRouter()
const selected = ref('vi')

const LANGUAGES = [
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'uz', name: 'Oʻzbek' },
  { code: 'mn', name: 'Монгол' },
  { code: 'en', name: 'English' },
  { code: 'fil', name: 'Filipino' },
  { code: 'th', name: 'ภาษาไทย' },
]
</script>

<template>
  <div :style="{ minHeight: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface)', padding: '32px 20px 0' }">
    <div style="margin-bottom: 24px">
      <h1 :style="{ fontSize: '26px', fontWeight: 800, color: 'var(--color-text-primary)', margin: '0 0 8px 0', lineHeight: 1.3, letterSpacing: '-0.3px' }">
        학습 언어를<br />선택해주세요
      </h1>
      <p :style="{ fontSize: '14px', color: 'var(--color-text-secondary)', margin: 0 }">
        모국어로 AI 피드백을 받아요.
      </p>
    </div>

    <div :style="{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }" role="radiogroup" aria-label="학습 언어 선택">
      <button
        v-for="lang in LANGUAGES"
        :key="lang.code"
        role="radio"
        :aria-checked="selected === lang.code"
        :aria-label="`${lang.name} 선택`"
        :style="{
          display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '10px',
          border: selected === lang.code ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
          backgroundColor: selected === lang.code ? 'var(--color-primary-light)' : 'var(--color-surface)',
          cursor: 'pointer', minHeight: '44px', transition: 'border-color 0.15s ease, background-color 0.15s ease',
          textAlign: 'left', width: '100%',
        }"
        @click="selected = lang.code"
      >
        <FlagIcon :code="lang.code" :size="24" />
        <span :style="{
          fontSize: '13px', fontWeight: selected === lang.code ? 700 : 500,
          color: selected === lang.code ? 'var(--color-primary)' : 'var(--color-text-primary)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }">{{ lang.name }}</span>
      </button>
    </div>

    <div :style="{ backgroundColor: 'var(--color-background)', borderRadius: '8px', border: '1px solid var(--color-border)', padding: '12px 14px', marginBottom: '24px' }">
      <p :style="{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }">
        ⓘ 마이페이지 → 설정에서 언제든 변경 가능해요.
      </p>
    </div>

    <div style="flex: 1" />

    <div style="padding: 0 0 40px">
      <AppButton variant="primary" full-width size="lg" @click="router.push('/onboarding/level')">
        다음
      </AppButton>
    </div>
  </div>
</template>
