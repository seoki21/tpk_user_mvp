<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import { useQuizStore } from '@/stores/quiz'

const router = useRouter()
const quiz = useQuizStore()

// Mock 데이터: 최근 틀린 유형, 약점 포인트
const recentWrongTypes = [
  { type: '어휘·문법', count: 3, area: '읽기' },
  { type: '주제 파악', count: 2, area: '읽기' },
]

const weakPoints = [
  { label: '조사 사용이 혼동됨', detail: '"은/는" vs "이/가" 구분' },
  { label: '긴 지문 독해력 부족', detail: '문맥 파악에서 오답률 높음' },
]

function startPractice() {
  quiz.reset()
  router.push('/quiz?q=1')
}
</script>

<template>
  <div
    :style="{
      backgroundColor: 'var(--color-background)',
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
    }"
  >
    <!-- 헤더 -->
    <div
      :style="{
        padding: '16px',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }"
    >
      <button
        aria-label="뒤로 가기"
        :style="{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-divider)',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--color-text-secondary)',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }"
        @click="router.back()"
      >
        ‹
      </button>
      <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">
        추천학습 브리핑
      </h1>
    </div>

    <!-- 스크롤 콘텐츠 -->
    <div
      :style="{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }"
    >
      <!-- 블록 1: 최근 틀린 유형 (ErrorLight) -->
      <div
        :style="{
          backgroundColor: 'var(--color-error-light)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-error)',
          padding: '16px',
        }"
      >
        <div :style="{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }">
          <span
            :style="{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-error)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
            }"
          >
            !
          </span>
          <p :style="{ fontSize: '15px', fontWeight: 700, color: 'var(--color-error-dark)', margin: 0 }">
            최근 틀린 유형
          </p>
        </div>
        <div :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }">
          <div
            v-for="item in recentWrongTypes"
            :key="item.type"
            :style="{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 12px',
              backgroundColor: 'rgba(255,255,255,0.7)',
              borderRadius: '8px',
            }"
          >
            <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
              <span
                :style="{
                  fontSize: '11px',
                  color: 'var(--color-error-dark)',
                  backgroundColor: 'var(--color-error-light)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-pill)',
                  fontWeight: 500,
                  border: '0.5px solid var(--color-error)',
                }"
              >
                {{ item.area }}
              </span>
              <span :style="{ fontSize: '14px', fontWeight: 600, color: 'var(--color-error-dark)' }">
                {{ item.type }}
              </span>
            </div>
            <span :style="{ fontSize: '13px', fontWeight: 700, color: 'var(--color-error)' }">
              {{ item.count }}회 오답
            </span>
          </div>
        </div>
      </div>

      <!-- 블록 2: 약점 포인트 (WarningLight) -->
      <div
        :style="{
          backgroundColor: 'var(--color-warning-light)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-warning)',
          padding: '16px',
        }"
      >
        <div :style="{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }">
          <span
            :style="{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-warning)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
            }"
          >
            ⚡
          </span>
          <p :style="{ fontSize: '15px', fontWeight: 700, color: 'var(--color-warning-dark)', margin: 0 }">
            약점 포인트
          </p>
        </div>
        <div :style="{ display: 'flex', flexDirection: 'column', gap: '10px' }">
          <div
            v-for="item in weakPoints"
            :key="item.label"
            :style="{
              padding: '10px 12px',
              backgroundColor: 'rgba(255,255,255,0.7)',
              borderRadius: '8px',
            }"
          >
            <p :style="{ fontSize: '14px', fontWeight: 600, color: 'var(--color-warning-dark)', margin: '0 0 2px' }">
              {{ item.label }}
            </p>
            <p :style="{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: 0 }">
              {{ item.detail }}
            </p>
          </div>
        </div>
      </div>

      <!-- 블록 3: 추천 안내 -->
      <div
        :style="{
          backgroundColor: 'var(--color-success-light)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-success)',
          padding: '16px',
        }"
      >
        <div :style="{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }">
          <span
            :style="{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-success)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 700,
            }"
          >
            ✓
          </span>
          <p :style="{ fontSize: '15px', fontWeight: 700, color: 'var(--color-success-dark)', margin: 0 }">
            오늘의 추천
          </p>
        </div>
        <p :style="{ fontSize: '14px', lineHeight: 1.6, color: 'var(--color-success-dark)', margin: 0 }">
          약점 유형 위주로 <strong>3문제</strong>를 준비했습니다. 틀린 유형을 집중적으로 복습하면 실력이 빠르게 향상됩니다.
        </p>
      </div>
    </div>

    <!-- 하단 고정 CTA (borderTop으로 시각적 분리) -->
    <div
      :style="{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-divider)',
        backgroundColor: 'var(--color-surface)',
      }"
    >
      <AppButton full-width variant="primary" size="lg" @click="startPractice">
        문제 연습 시작
      </AppButton>
    </div>
  </div>
</template>
