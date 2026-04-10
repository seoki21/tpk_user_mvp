<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useQuizStore } from '@/stores/quiz'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const router = useRouter()
const route = useRoute()
const quiz = useQuizStore()

// URL param으로 문제 번호 관리
const questionNum = computed(() => {
  const q = parseInt(route.query.q as string)
  return isNaN(q) ? quiz.currentQuestion : q
})

const question = computed(() => quiz.questions[questionNum.value - 1])
const selectedChoice = computed(() => quiz.answers[questionNum.value] ?? null)
const progressPercent = computed(() =>
  Math.round((questionNum.value / quiz.totalQuestions) * 100),
)

function selectChoice(choiceId: number) {
  quiz.setAnswer(questionNum.value, choiceId)
  // 즉시 피드백으로 이동
  setTimeout(() => {
    router.push(`/quiz/feedback?q=${questionNum.value}`)
  }, 300)
}

function handleNext() {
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
        flexDirection: 'column',
        gap: '10px',
      }"
    >
      <!-- 행: 닫기 + 진행 텍스트 -->
      <div :style="{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }">
        <button
          aria-label="문제 풀기 종료"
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
      <!-- 진행 바 -->
      <ProgressBar :value="progressPercent" />
    </div>

    <!-- 문제 영역 -->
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
      <!-- 문제 번호 + 유형 태그 -->
      <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
        <span :style="{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }">
          {{ question.id }}번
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
        <span
          :style="{
            fontSize: '11px',
            color: 'var(--color-text-secondary)',
            backgroundColor: 'var(--color-divider)',
            padding: '2px 8px',
            borderRadius: 'var(--radius-pill)',
            fontWeight: 500,
          }"
        >
          {{ question.area }}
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
        <!-- 오디오 (있을 경우) -->
        <div
          v-if="question.hasAudio"
          :style="{
            backgroundColor: 'var(--color-background)',
            borderRadius: '8px',
            padding: '10px 14px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }"
        >
          <button
            aria-label="오디오 재생"
            :style="{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary)',
              border: 'none',
              cursor: 'pointer',
              color: '#fff',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }"
          >
            ▶
          </button>
          <div :style="{ flex: 1 }">
            <div
              :style="{
                height: '3px',
                backgroundColor: 'var(--color-border)',
                borderRadius: '3px',
              }"
            />
          </div>
          <span :style="{ fontSize: '11px', color: 'var(--color-text-tertiary)' }">
            0:00 / 0:35
          </span>
        </div>

        <p
          :style="{
            fontSize: '14px',
            lineHeight: 1.8,
            color: 'var(--color-text-primary)',
            whiteSpace: 'pre-wrap',
            margin: 0,
          }"
        >
          {{ question.text }}
        </p>
      </div>

      <!-- 질문 -->
      <p
        :style="{
          fontSize: '15px',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          lineHeight: 1.5,
          margin: 0,
        }"
      >
        {{ question.question }}
      </p>

      <!-- 선택지 -->
      <div
        :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }"
        role="radiogroup"
        aria-label="선택지"
      >
        <button
          v-for="choice in question.choices"
          :key="choice.id"
          :aria-label="`선택지 ${choice.id}: ${choice.text}`"
          :aria-pressed="selectedChoice === choice.id"
          :style="{
            width: '100%',
            padding: '14px 16px',
            borderRadius: '10px',
            border:
              selectedChoice === choice.id
                ? '2px solid var(--color-primary)'
                : '1.5px solid var(--color-border)',
            backgroundColor:
              selectedChoice === choice.id
                ? 'var(--color-primary-light)'
                : 'var(--color-surface)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textAlign: 'left',
            fontFamily: 'inherit',
            minHeight: '44px',
            transition: 'all 0.15s ease',
          }"
          @click="selectChoice(choice.id)"
        >
          <span
            :style="{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor:
                selectedChoice === choice.id
                  ? 'var(--color-primary)'
                  : 'var(--color-divider)',
              color:
                selectedChoice === choice.id ? '#fff' : 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '13px',
              fontWeight: 700,
              flexShrink: 0,
            }"
            aria-hidden="true"
          >
            {{ choice.id }}
          </span>
          <span
            :style="{
              fontSize: '14px',
              color:
                selectedChoice === choice.id
                  ? 'var(--color-primary)'
                  : 'var(--color-text-primary)',
              fontWeight: selectedChoice === choice.id ? 600 : 400,
            }"
          >
            {{ choice.text }}
          </span>
        </button>
      </div>
    </div>

    <!-- 하단: 다음 문제 (선택 안 한 경우 건너뛰기) -->
    <div
      :style="{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-divider)',
        backgroundColor: 'var(--color-surface)',
      }"
    >
      <button
        :style="{
          width: '100%',
          height: '48px',
          borderRadius: 'var(--radius-btn)',
          border: 'none',
          backgroundColor: 'var(--color-primary)',
          color: '#FFFFFF',
          fontSize: '15px',
          fontWeight: 600,
          cursor: 'pointer',
          fontFamily: 'inherit',
          minHeight: '44px',
          opacity: selectedChoice ? 1 : 0.7,
        }"
        :aria-label="
          questionNum === quiz.totalQuestions ? '결과 보기' : '다음 문제'
        "
        @click="handleNext"
      >
        {{ questionNum === quiz.totalQuestions ? '결과 보기' : '다음 문제' }}
      </button>
    </div>
  </div>
</template>
