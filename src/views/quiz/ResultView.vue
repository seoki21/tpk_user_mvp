<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import AppButton from '@/components/ui/AppButton.vue'
import CircularGauge from '@/components/ui/CircularGauge.vue'
import ResultCelebration from '@/components/ui/ResultCelebration.vue'
import { computed } from 'vue'

const router = useRouter()
const quiz = useQuizStore()

const gaugeColor = computed(() => {
  if (quiz.accuracy >= 70) return 'var(--color-success)'
  if (quiz.accuracy >= 40) return 'var(--color-warning)'
  return 'var(--color-error)'
})

const LEGEND = [
  { label: '정답', color: 'var(--color-success)' },
  { label: '오답', color: 'var(--color-error)' },
  { label: '건너뜀', color: 'var(--color-text-tertiary)' },
]

function handleRetry() {
  quiz.reset()
  router.push('/quiz?q=1')
}

function handleOtherType() {
  quiz.reset()
  router.push('/past-exam/select')
}

function handleDashboard() {
  quiz.reset()
  router.push('/dashboard')
}

function handleExplain() {
  router.push('/quiz/result/explain?q=1')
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
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
        padding: '16px 16px 14px',
      }"
    >
      <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">
        결과
      </h1>
    </div>

    <!-- 스크롤 콘텐츠 -->
    <div
      :style="{
        flex: 1,
        overflowY: 'auto',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }"
    >
      <ResultCelebration />

      <!-- 큰 점수 게이지 -->
      <div
        :style="{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-border)',
          padding: '28px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }"
      >
        <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)' }">최종 점수</p>
        <CircularGauge :value="quiz.accuracy" :size="140" :stroke-width="8" :color="gaugeColor">
          <div
            :style="{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              gap: '2px',
            }"
          >
            <span
              :style="{
                fontSize: '44px',
                fontWeight: 800,
                color: 'var(--color-primary)',
                lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
              }"
            >
              {{ quiz.correctCount }}
            </span>
            <span
              :style="{
                fontSize: '20px',
                fontWeight: 600,
                color: 'var(--color-text-tertiary)',
                lineHeight: 1,
              }"
            >
              /{{ quiz.totalQuestions }}
            </span>
          </div>
        </CircularGauge>
      </div>

      <!-- 3칸 통계 -->
      <div :style="{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }">
        <div
          :style="{
            backgroundColor: 'var(--color-success-light)',
            borderRadius: 'var(--radius-card)',
            border: '0.5px solid var(--color-border)',
            padding: '14px 8px',
            textAlign: 'center',
          }"
        >
          <span
            :style="{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--color-success-dark)',
              display: 'block',
              lineHeight: 1.2,
            }"
          >
            {{ quiz.correctCount }}
          </span>
          <span :style="{ fontSize: '12px', color: 'var(--color-success-dark)', fontWeight: 500 }">정답</span>
        </div>
        <div
          :style="{
            backgroundColor: 'var(--color-error-light)',
            borderRadius: 'var(--radius-card)',
            border: '0.5px solid var(--color-border)',
            padding: '14px 8px',
            textAlign: 'center',
          }"
        >
          <span
            :style="{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--color-error-dark)',
              display: 'block',
              lineHeight: 1.2,
            }"
          >
            {{ quiz.wrongCount }}
          </span>
          <span :style="{ fontSize: '12px', color: 'var(--color-error-dark)', fontWeight: 500 }">오답</span>
        </div>
        <div
          :style="{
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-card)',
            border: '0.5px solid var(--color-border)',
            padding: '14px 8px',
            textAlign: 'center',
          }"
        >
          <span
            :style="{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--color-text-secondary)',
              display: 'block',
              lineHeight: 1.2,
            }"
          >
            {{ quiz.skippedCount }}
          </span>
          <span :style="{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontWeight: 500 }">건너뜀</span>
        </div>
      </div>

      <!-- 문항별 결과 도트 -->
      <div
        :style="{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-border)',
          padding: '16px',
        }"
      >
        <div :style="{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }">
          <p :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }">
            문항별 결과
          </p>
          <button
            :style="{
              fontSize: '12px',
              color: 'var(--color-primary)',
              fontWeight: 600,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 8px',
              fontFamily: 'inherit',
            }"
            @click="handleExplain"
          >
            해설 보기 →
          </button>
        </div>
        <div :style="{ display: 'flex', flexWrap: 'wrap', gap: '8px' }" role="list" aria-label="문항별 정오답">
          <div
            v-for="(q, idx) in quiz.questions"
            :key="q.id"
            role="listitem"
            :aria-label="`${idx + 1}번: ${quiz.getResult(idx + 1) === 'correct' ? '정답' : quiz.getResult(idx + 1) === 'wrong' ? '오답' : '건너뜀'}`"
            :style="{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              backgroundColor:
                quiz.getResult(idx + 1) === 'correct'
                  ? 'var(--color-success)'
                  : quiz.getResult(idx + 1) === 'wrong'
                    ? 'var(--color-error)'
                    : 'var(--color-text-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: 700,
            }"
          >
            {{ idx + 1 }}
          </div>
        </div>
        <div
          :style="{
            display: 'flex',
            gap: '16px',
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid var(--color-divider)',
          }"
        >
          <div
            v-for="item in LEGEND"
            :key="item.label"
            :style="{ display: 'flex', alignItems: 'center', gap: '6px' }"
          >
            <div
              :style="{
                width: '12px',
                height: '12px',
                borderRadius: '3px',
                backgroundColor: item.color,
              }"
              aria-hidden="true"
            />
            <span :style="{ fontSize: '12px', color: 'var(--color-text-secondary)' }">{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 하단 액션 버튼 3개 -->
    <div
      :style="{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-divider)',
        backgroundColor: 'var(--color-surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }"
    >
      <AppButton full-width variant="primary" size="lg" @click="handleRetry">
        유사 문제 다시 풀기
      </AppButton>
      <div :style="{ display: 'flex', gap: '8px' }">
        <AppButton
          full-width
          variant="ghost"
          size="md"
          :style="{ flex: 1 }"
          @click="handleOtherType"
        >
          다른 유형 선택
        </AppButton>
        <AppButton
          full-width
          variant="ghost"
          size="md"
          :style="{ flex: 1 }"
          @click="handleDashboard"
        >
          대시보드
        </AppButton>
      </div>
    </div>
  </div>
</template>
