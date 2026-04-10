<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
const selected = ref('topik1-2')

const LEVEL_OPTIONS = [
  { id: 'topik1-1', title: 'TOPIK I  1급', desc: '한국어 기초 · 입문' },
  { id: 'topik1-2', title: 'TOPIK I  2급', desc: '일상 대화 · 기본 문장' },
  { id: 'topik2-34', title: 'TOPIK II  3~4급', desc: '일반 업무 · 대학 진학' },
  { id: 'topik2-56', title: 'TOPIK II  5~6급', desc: '고급 표현 · 전문 한국어' },
  { id: 'unknown', title: '아직 모르겠어요', desc: '앱을 먼저 탐색할게요' },
]
</script>

<template>
  <div :style="{ minHeight: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-surface)', padding: '32px 20px 0' }">
    <div style="margin-bottom: 24px">
      <h1 :style="{ fontSize: '26px', fontWeight: 800, color: 'var(--color-text-primary)', margin: '0 0 8px 0', lineHeight: 1.3, letterSpacing: '-0.3px' }">
        목표 레벨을<br />선택해주세요
      </h1>
      <p :style="{ fontSize: '14px', color: 'var(--color-text-secondary)', margin: 0 }">
        맞춤 학습 콘텐츠를 추천해드려요.
      </p>
    </div>

    <div :style="{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }" role="radiogroup" aria-label="목표 레벨 선택">
      <button
        v-for="option in LEVEL_OPTIONS"
        :key="option.id"
        role="radio"
        :aria-checked="selected === option.id"
        :aria-label="`${option.title} - ${option.desc}`"
        :style="{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 16px', borderRadius: '10px', minHeight: '60px', width: '100%',
          border: selected === option.id ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
          backgroundColor: selected === option.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
          cursor: 'pointer', transition: 'border-color 0.15s ease, background-color 0.15s ease', textAlign: 'left',
        }"
        @click="selected = option.id"
      >
        <div>
          <p :style="{ fontSize: '14px', fontWeight: 700, color: selected === option.id ? 'var(--color-primary)' : 'var(--color-text-primary)', margin: '0 0 3px 0' }">
            {{ option.title }}
          </p>
          <p :style="{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: 0 }">
            {{ option.desc }}
          </p>
        </div>
        <div :style="{
          width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
          border: selected === option.id ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
          backgroundColor: selected === option.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }" aria-hidden="true">
          <div v-if="selected === option.id" :style="{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-primary)' }" />
        </div>
      </button>
    </div>

    <button
      :style="{
        background: 'none', border: 'none', fontSize: '13px', color: 'var(--color-text-secondary)',
        cursor: 'pointer', padding: '8px', minHeight: '44px', display: 'block', margin: '0 auto',
        textDecoration: 'underline', textDecorationColor: 'var(--color-border)', textUnderlineOffset: '3px',
      }"
      @click="router.push('/onboarding/complete')"
    >목표 설정 건너뛰기</button>

    <div style="flex: 1" />

    <div style="padding: 16px 0 40px">
      <AppButton variant="primary" full-width size="lg" @click="router.push('/onboarding/complete')">
        다음
      </AppButton>
    </div>
  </div>
</template>
