<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
const route = useRoute()
const quiz = useQuizStore()

const questionNum = computed(() => {
  const q = parseInt(route.query.q as string)
  return isNaN(q) ? 1 : q
})

const question = computed(() => quiz.questions[questionNum.value - 1])
const userAnswer = computed(() => quiz.answers[questionNum.value] ?? null)
const isCorrect = computed(() => {
  if (!question.value || userAnswer.value === null) return false
  return userAnswer.value === question.value.correctIndex + 1
})

const correctChoiceId = computed(() =>
  question.value ? question.value.correctIndex + 1 : 0,
)

const correctChoiceText = computed(() => {
  if (!question.value) return ''
  return question.value.choices[question.value.correctIndex]?.text ?? ''
})

const userChoiceText = computed(() => {
  if (!question.value || userAnswer.value === null) return ''
  return question.value.choices.find((c) => c.id === userAnswer.value)?.text ?? ''
})

// 모국어 피드백 (베트남어 예시 — CLAUDE.md 스펙)
const feedbackTitle = computed(() => (isCorrect.value ? 'Chinh xac!' : 'Sai roi!'))
const feedbackSubtitle = computed(() =>
  isCorrect.value ? '정답입니다!' : '오답입니다',
)

const explanation = computed(() => {
  if (!question.value) return ''
  if (isCorrect.value) {
    return `"${correctChoiceText.value}"이(가) 정답입니다. 문맥과 의미를 정확하게 파악했습니다.`
  }
  return `정답은 "${correctChoiceText.value}"입니다. "${userChoiceText.value}"은(는) 이 문맥에 적합하지 않습니다.`
})

function handleNext() {
  quiz.markFeedbackSeen(questionNum.value)
  if (questionNum.value < quiz.totalQuestions) {
    router.push(`/quiz?q=${questionNum.value + 1}`)
  } else {
    router.push('/quiz/result')
  }
}

function handleExit() {
  quiz.reset()
  router.push('/dashboard')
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
    <!-- 상단 바 -->
    <div
      :style="{
        padding: '12px 16px',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }"
    >
      <button
        aria-label="닫기"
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
        @click="handleExit"
      >
        ✕
      </button>
      <span :style="{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }">
        {{ questionNum }} / {{ quiz.totalQuestions }}
      </span>
      <div :style="{ width: '32px' }" />
    </div>

    <!-- 피드백 콘텐츠 -->
    <div
      :style="{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }"
    >
      <!-- 정답/오답 결과 카드 -->
      <div
        :style="{
          backgroundColor: isCorrect
            ? 'var(--color-success-light)'
            : 'var(--color-error-light)',
          borderRadius: 'var(--radius-card)',
          border: `1px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-error)'}`,
          padding: '24px 20px',
          textAlign: 'center',
        }"
      >
        <!-- 아이콘 -->
        <div
          :style="{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: isCorrect ? 'var(--color-success)' : 'var(--color-error)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            fontSize: '28px',
          }"
        >
          {{ isCorrect ? '✓' : '✗' }}
        </div>

        <!-- 모국어 피드백 -->
        <p
          :style="{
            fontSize: '22px',
            fontWeight: 700,
            color: isCorrect ? 'var(--color-success-dark)' : 'var(--color-error-dark)',
            margin: '0 0 4px',
          }"
        >
          {{ feedbackTitle }}
        </p>
        <p
          :style="{
            fontSize: '14px',
            color: isCorrect ? 'var(--color-success-dark)' : 'var(--color-error-dark)',
            margin: 0,
            opacity: 0.8,
          }"
        >
          {{ feedbackSubtitle }}
        </p>
      </div>

      <!-- 선택지 결과 표시 -->
      <div
        v-if="question"
        :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }"
      >
        <div
          v-for="choice in question.choices"
          :key="choice.id"
          :style="{
            padding: '14px 16px',
            borderRadius: '10px',
            border:
              choice.id === correctChoiceId
                ? '2px solid var(--color-success)'
                : choice.id === userAnswer && !isCorrect
                  ? '2px solid var(--color-error)'
                  : '1.5px solid var(--color-border)',
            backgroundColor:
              choice.id === correctChoiceId
                ? 'var(--color-success-light)'
                : choice.id === userAnswer && !isCorrect
                  ? 'var(--color-error-light)'
                  : 'var(--color-surface)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            minHeight: '44px',
          }"
        >
          <span
            :style="{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor:
                choice.id === correctChoiceId
                  ? 'var(--color-success)'
                  : choice.id === userAnswer && !isCorrect
                    ? 'var(--color-error)'
                    : 'var(--color-divider)',
              color:
                choice.id === correctChoiceId || (choice.id === userAnswer && !isCorrect)
                  ? '#fff'
                  : 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              fontWeight: 700,
              flexShrink: 0,
            }"
          >
            {{ choice.id === correctChoiceId ? '✓' : choice.id === userAnswer && !isCorrect ? '✗' : choice.id }}
          </span>
          <span
            :style="{
              fontSize: '14px',
              color:
                choice.id === correctChoiceId
                  ? 'var(--color-success-dark)'
                  : choice.id === userAnswer && !isCorrect
                    ? 'var(--color-error-dark)'
                    : 'var(--color-text-primary)',
              fontWeight: choice.id === correctChoiceId ? 600 : 400,
            }"
          >
            {{ choice.text }}
          </span>
        </div>
      </div>

      <!-- 해설 카드 -->
      <div
        :style="{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-border)',
          padding: '16px',
        }"
      >
        <p
          :style="{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: '8px',
          }"
        >
          해설
        </p>
        <p
          :style="{
            fontSize: '14px',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            margin: 0,
          }"
        >
          {{ explanation }}
        </p>

        <!-- 관련 강의 링크 -->
        <div
          :style="{
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid var(--color-divider)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }"
        >
          <span :style="{ fontSize: '14px' }" aria-hidden="true">📹</span>
          <span
            :style="{
              fontSize: '12px',
              color: 'var(--color-primary)',
              fontWeight: 500,
              cursor: 'pointer',
            }"
          >
            관련 강의 보기
          </span>
        </div>
      </div>
    </div>

    <!-- 하단 CTA -->
    <div
      :style="{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-divider)',
        backgroundColor: 'var(--color-surface)',
      }"
    >
      <AppButton full-width variant="primary" size="lg" @click="handleNext">
        {{ questionNum < quiz.totalQuestions ? '다음 문제' : '결과 보기' }}
      </AppButton>
    </div>
  </div>
</template>
