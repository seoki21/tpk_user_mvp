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
const result = computed(() => quiz.getResult(questionNum.value))
const correctChoiceId = computed(() => question.value ? question.value.correctIndex + 1 : 0)

const explanationText = computed(() => {
  if (!question.value) return ''
  const correct = question.value.choices[question.value.correctIndex]
  if (result.value === 'correct') {
    return `정답: "${correct.text}"\n\n이 문제는 ${question.value.type} 유형입니다. 문맥을 정확히 파악하여 올바른 답을 선택했습니다. 이 유형의 문제에서는 핵심 키워드와 문맥의 흐름을 파악하는 것이 중요합니다.`
  }
  if (result.value === 'wrong') {
    const userChoice = question.value.choices.find((c) => c.id === userAnswer.value)
    return `정답: "${correct.text}"\n선택한 답: "${userChoice?.text ?? '없음'}"\n\n이 문제는 ${question.value.type} 유형입니다. "${userChoice?.text}"을(를) 선택했지만, 문맥상 "${correct.text}"이(가) 가장 적합합니다. 지문의 핵심 내용을 다시 확인해 보세요.`
  }
  return `정답: "${correct.text}"\n\n이 문항을 건너뛰었습니다. ${question.value.type} 유형에서는 지문의 핵심 정보를 빠르게 파악하는 연습이 필요합니다.`
})

function goToQuestion(num: number) {
  router.replace(`/quiz/result/explain?q=${num}`)
}

function handleBack() {
  router.push('/quiz/result')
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
        padding: '12px 16px',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }"
    >
      <button
        aria-label="결과로 돌아가기"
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
        @click="handleBack"
      >
        ‹
      </button>
      <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">
        해설
      </h1>
      <span :style="{ fontSize: '13px', color: 'var(--color-text-secondary)', marginLeft: 'auto' }">
        {{ questionNum }} / {{ quiz.totalQuestions }}
      </span>
    </div>

    <!-- 문항 선택 탭 -->
    <div
      :style="{
        padding: '12px 16px',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
      }"
    >
      <button
        v-for="(q, idx) in quiz.questions"
        :key="q.id"
        :aria-label="`${idx + 1}번 문항 해설`"
        :aria-current="questionNum === idx + 1 ? 'true' : undefined"
        :style="{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          border:
            questionNum === idx + 1
              ? '2px solid var(--color-primary)'
              : '1.5px solid var(--color-border)',
          backgroundColor:
            questionNum === idx + 1
              ? 'var(--color-primary-light)'
              : quiz.getResult(idx + 1) === 'correct'
                ? 'var(--color-success-light)'
                : quiz.getResult(idx + 1) === 'wrong'
                  ? 'var(--color-error-light)'
                  : 'var(--color-surface)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          fontWeight: 700,
          color:
            questionNum === idx + 1
              ? 'var(--color-primary)'
              : quiz.getResult(idx + 1) === 'correct'
                ? 'var(--color-success-dark)'
                : quiz.getResult(idx + 1) === 'wrong'
                  ? 'var(--color-error-dark)'
                  : 'var(--color-text-secondary)',
          fontFamily: 'inherit',
          flexShrink: 0,
        }"
        @click="goToQuestion(idx + 1)"
      >
        {{ idx + 1 }}
      </button>
    </div>

    <!-- 해설 콘텐츠 -->
    <div
      v-if="question"
      :style="{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }"
    >
      <!-- 결과 뱃지 -->
      <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
        <span :style="{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }">
          {{ questionNum }}번
        </span>
        <span
          :style="{
            fontSize: '11px',
            fontWeight: 600,
            color:
              result === 'correct'
                ? 'var(--color-success-dark)'
                : result === 'wrong'
                  ? 'var(--color-error-dark)'
                  : 'var(--color-text-secondary)',
            backgroundColor:
              result === 'correct'
                ? 'var(--color-success-light)'
                : result === 'wrong'
                  ? 'var(--color-error-light)'
                  : 'var(--color-divider)',
            padding: '2px 10px',
            borderRadius: 'var(--radius-pill)',
          }"
        >
          {{ result === 'correct' ? '정답' : result === 'wrong' ? '오답' : '건너뜀' }}
        </span>
        <span
          :style="{
            fontSize: '11px',
            color: 'var(--color-primary)',
            backgroundColor: 'var(--color-primary-light)',
            padding: '2px 8px',
            borderRadius: 'var(--radius-pill)',
            fontWeight: 500,
          }"
        >
          {{ question.type }}
        </span>
      </div>

      <!-- 지문 -->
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
            fontSize: '14px',
            lineHeight: 1.8,
            color: 'var(--color-text-primary)',
            whiteSpace: 'pre-wrap',
            margin: '0 0 8px',
          }"
        >
          {{ question.text }}
        </p>
        <p
          :style="{
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            margin: 0,
          }"
        >
          {{ question.question }}
        </p>
      </div>

      <!-- 선택지 (정답/오답 표시) -->
      <div :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }">
        <div
          v-for="choice in question.choices"
          :key="choice.id"
          :style="{
            padding: '12px 14px',
            borderRadius: '10px',
            border:
              choice.id === correctChoiceId
                ? '2px solid var(--color-success)'
                : choice.id === userAnswer && result === 'wrong'
                  ? '2px solid var(--color-error)'
                  : '1.5px solid var(--color-border)',
            backgroundColor:
              choice.id === correctChoiceId
                ? 'var(--color-success-light)'
                : choice.id === userAnswer && result === 'wrong'
                  ? 'var(--color-error-light)'
                  : 'var(--color-surface)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '44px',
          }"
        >
          <span
            :style="{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor:
                choice.id === correctChoiceId
                  ? 'var(--color-success)'
                  : choice.id === userAnswer && result === 'wrong'
                    ? 'var(--color-error)'
                    : 'var(--color-divider)',
              color:
                choice.id === correctChoiceId || (choice.id === userAnswer && result === 'wrong')
                  ? '#fff'
                  : 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 700,
              flexShrink: 0,
            }"
          >
            {{ choice.id === correctChoiceId ? '✓' : choice.id === userAnswer && result === 'wrong' ? '✗' : choice.id }}
          </span>
          <span
            :style="{
              fontSize: '14px',
              color:
                choice.id === correctChoiceId
                  ? 'var(--color-success-dark)'
                  : choice.id === userAnswer && result === 'wrong'
                    ? 'var(--color-error-dark)'
                    : 'var(--color-text-primary)',
              fontWeight: choice.id === correctChoiceId ? 600 : 400,
            }"
          >
            {{ choice.text }}
          </span>
        </div>
      </div>

      <!-- AI 해설 -->
      <div
        :style="{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-border)',
          padding: '16px',
        }"
      >
        <div :style="{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }">
          <span :style="{ fontSize: '16px' }" aria-hidden="true">🤖</span>
          <p :style="{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)', margin: 0 }">
            AI 해설
          </p>
        </div>
        <p
          :style="{
            fontSize: '14px',
            lineHeight: 1.8,
            color: 'var(--color-text-secondary)',
            whiteSpace: 'pre-wrap',
            margin: 0,
          }"
        >
          {{ explanationText }}
        </p>
      </div>
    </div>

    <!-- 하단 이전/다음 -->
    <div
      :style="{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-divider)',
        backgroundColor: 'var(--color-surface)',
        display: 'flex',
        gap: '8px',
      }"
    >
      <AppButton
        v-if="questionNum > 1"
        full-width
        variant="ghost"
        size="md"
        :style="{ flex: 1 }"
        @click="goToQuestion(questionNum - 1)"
      >
        이전 문항
      </AppButton>
      <AppButton
        v-if="questionNum < quiz.totalQuestions"
        full-width
        variant="primary"
        size="md"
        :style="{ flex: 1 }"
        @click="goToQuestion(questionNum + 1)"
      >
        다음 문항
      </AppButton>
      <AppButton
        v-if="questionNum === quiz.totalQuestions"
        full-width
        variant="primary"
        size="md"
        :style="{ flex: 1 }"
        @click="handleBack"
      >
        결과로 돌아가기
      </AppButton>
    </div>
  </div>
</template>
