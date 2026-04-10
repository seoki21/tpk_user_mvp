<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppButton from '@/components/ui/AppButton.vue'
import CircularGauge from '@/components/ui/CircularGauge.vue'
import ResultCelebration from '@/components/ui/ResultCelebration.vue'

const QUESTIONS_META = [
  { id: 1, correctIndex: 0 },
  { id: 2, correctIndex: 1 },
  { id: 3, correctIndex: 1 },
]

const EXAM_INFO = {
  round: '102회',
  level: 'TOPIK I',
  areas: '듣기+읽기',
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}초`
  return `${m}분 ${s}초`
}

const router = useRouter()
const route = useRoute()

const answersParam = computed(() => (route.query.answers as string) ?? '')
const elapsed = computed(() => parseInt((route.query.elapsed as string) ?? '0', 10))

const userAnswers = computed<(number | null)[]>(() =>
  answersParam.value.split(',').map((s) => (s === '' ? null : parseInt(s, 10)))
)

const results = computed(() =>
  QUESTIONS_META.map((q, idx) => {
    const userAnswer = userAnswers.value[idx] ?? null
    const correctChoiceId = q.correctIndex + 1
    if (userAnswer === null) return 'skipped' as const
    if (userAnswer === correctChoiceId) return 'correct' as const
    return 'wrong' as const
  })
)

const correctCount = computed(() => results.value.filter((r) => r === 'correct').length)
const wrongCount = computed(() => results.value.filter((r) => r === 'wrong').length)
const skippedCount = computed(() => results.value.filter((r) => r === 'skipped').length)
const totalCount = QUESTIONS_META.length
const accuracy = computed(() => Math.round((correctCount.value / totalCount) * 100))

const gaugeColor = computed(() => {
  if (accuracy.value >= 70) return 'var(--color-success)'
  if (accuracy.value >= 40) return 'var(--color-warning)'
  return 'var(--color-error)'
})

const LEGEND = [
  { label: '정답', color: 'var(--color-success)' },
  { label: '오답', color: 'var(--color-error)' },
  { label: '미응답', color: 'var(--color-text-tertiary)' },
]
</script>

<template>
  <div :style="{ backgroundColor: 'var(--color-background)', minHeight: '100%', display: 'flex', flexDirection: 'column' }">
    <!-- 헤더 -->
    <div :style="{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-divider)', padding: '16px 16px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }">
      <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">결과</h1>
      <span :style="{ fontSize: '12px', color: 'var(--color-text-secondary)' }">
        {{ EXAM_INFO.round }} {{ EXAM_INFO.level }} · {{ EXAM_INFO.areas }}
      </span>
    </div>

    <!-- 스크롤 콘텐츠 -->
    <div :style="{ flex: 1, overflowY: 'auto', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }">
      <ResultCelebration />

      <!-- 큰 점수 -->
      <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '28px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }">
        <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)' }">최종 점수</p>
        <CircularGauge :value="accuracy" :size="140" :stroke-width="8" :color="gaugeColor">
          <div :style="{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '2px' }">
            <span :style="{ fontSize: '44px', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }">{{ correctCount }}</span>
            <span :style="{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-tertiary)', lineHeight: 1 }">/{{ totalCount }}</span>
          </div>
        </CircularGauge>
      </div>

      <!-- 4개 통계 -->
      <div :style="{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }">
        <div :style="{ backgroundColor: 'var(--color-success-light)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px', textAlign: 'center' }">
          <span :style="{ fontSize: '28px', fontWeight: 700, color: 'var(--color-success-dark)', display: 'block', lineHeight: 1.2 }">{{ correctCount }}</span>
          <span :style="{ fontSize: '12px', color: 'var(--color-success-dark)', fontWeight: 500 }">정답</span>
        </div>
        <div :style="{ backgroundColor: 'var(--color-error-light)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px', textAlign: 'center' }">
          <span :style="{ fontSize: '28px', fontWeight: 700, color: 'var(--color-error-dark)', display: 'block', lineHeight: 1.2 }">{{ wrongCount }}</span>
          <span :style="{ fontSize: '12px', color: 'var(--color-error-dark)', fontWeight: 500 }">오답</span>
        </div>
        <div :style="{ backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px', textAlign: 'center' }">
          <span :style="{ fontSize: '28px', fontWeight: 700, color: 'var(--color-primary)', display: 'block', lineHeight: 1.2 }">{{ accuracy }}%</span>
          <span :style="{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 500 }">정답률</span>
        </div>
        <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px', textAlign: 'center' }">
          <span :style="{ fontSize: '22px', fontWeight: 700, color: 'var(--color-text-secondary)', display: 'block', lineHeight: 1.2 }">{{ formatElapsed(elapsed) }}</span>
          <span :style="{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontWeight: 500 }">소요시간</span>
        </div>
      </div>

      <!-- 문항별 도트 그리드 -->
      <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px' }">
        <p :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '12px' }">문항별 결과</p>
        <div :style="{ display: 'flex', flexWrap: 'wrap', gap: '8px' }" role="list" aria-label="문항별 정오답">
          <div
            v-for="(result, idx) in results"
            :key="idx"
            role="listitem"
            :aria-label="`${idx + 1}번: ${result === 'correct' ? '정답' : result === 'wrong' ? '오답' : '미응답'}`"
            :style="{
              width: '36px', height: '36px', borderRadius: '8px',
              backgroundColor: result === 'correct' ? 'var(--color-success)' : result === 'wrong' ? 'var(--color-error)' : 'var(--color-text-tertiary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#FFFFFF', fontSize: '13px', fontWeight: 700,
            }"
          >
            {{ idx + 1 }}
          </div>
        </div>
        <div :style="{ display: 'flex', gap: '16px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-divider)' }">
          <div v-for="item in LEGEND" :key="item.label" :style="{ display: 'flex', alignItems: 'center', gap: '6px' }">
            <div :style="{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: item.color }" aria-hidden="true" />
            <span :style="{ fontSize: '12px', color: 'var(--color-text-secondary)' }">{{ item.label }}</span>
          </div>
        </div>
      </div>

      <!-- 미응답 안내 -->
      <div
        v-if="skippedCount > 0"
        :style="{ backgroundColor: 'var(--color-warning-light)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-warning)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px' }"
        role="alert"
      >
        <span :style="{ fontSize: '16px' }" aria-hidden="true">⚠️</span>
        <span :style="{ fontSize: '13px', color: 'var(--color-warning-dark)', fontWeight: 500 }">
          {{ skippedCount }}개 문항에 답변하지 않았습니다.
        </span>
      </div>
    </div>

    <!-- 하단 액션 -->
    <div :style="{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column', gap: '8px' }">
      <AppButton
        full-width variant="primary" size="lg"
        aria-label="문항별 피드백 보기"
        :style="{ backgroundColor: 'var(--color-primary-dark)' }"
        @click="router.push('/quiz/feedback?selected=1&correct=1')"
      >
        문항별 피드백 보기
      </AppButton>
      <AppButton
        full-width variant="ghost" size="lg"
        aria-label="대시보드로 이동"
        @click="router.push('/dashboard')"
      >
        대시보드로 이동
      </AppButton>
    </div>
  </div>
</template>
