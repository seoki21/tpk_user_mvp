<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

/* -- Mock data -- */
interface Choice {
  id: number
  text: string
}

interface Question {
  id: number
  type: string
  area: string
  text: string
  question: string
  hasAudio: boolean
  choices: Choice[]
  correctIndex: number
}

const EXAM_INFO = {
  round: '102회',
  level: 'TOPIK I',
  area: '듣기 영역',
  totalMinutes: 5,
}

const QUESTIONS: Question[] = [
  {
    id: 1, type: '어휘·문법', area: '듣기',
    text: '다음을 듣고 알맞은 그림을 고르십시오.',
    question: '대화에서 두 사람이 있는 장소는 어디입니까?',
    hasAudio: true,
    choices: [{ id: 1, text: '병원' }, { id: 2, text: '학교' }, { id: 3, text: '은행' }, { id: 4, text: '도서관' }],
    correctIndex: 0,
  },
  {
    id: 2, type: '내용 이해', area: '듣기',
    text: '다음을 듣고 물음에 답하십시오.\n\n여자: 오늘 날씨가 정말 좋네요.\n남자: 네, 그런데 오후에는 비가 온다고 해요.\n여자: 그래요? 우산을 가져와야겠군요.',
    question: '남자가 전달하는 내용으로 가장 알맞은 것은 무엇입니까?',
    hasAudio: true,
    choices: [{ id: 1, text: '오늘 날씨가 맑다.' }, { id: 2, text: '오후에 비가 내릴 예정이다.' }, { id: 3, text: '우산을 잃어버렸다.' }, { id: 4, text: '내일 날씨가 좋을 것이다.' }],
    correctIndex: 1,
  },
  {
    id: 3, type: '세부 내용', area: '듣기',
    text: '다음을 듣고 물음에 답하십시오.\n\n남자: 실례합니다. 시청역이 어디에 있습니까?\n여자: 이 길을 따라 쭉 가시다가 신호등에서 왼쪽으로 돌면 돼요.\n남자: 감사합니다. 걸어서 얼마나 걸립니까?\n여자: 약 10분 정도 걸려요.',
    question: '시청역까지 걸어서 얼마나 걸립니까?',
    hasAudio: true,
    choices: [{ id: 1, text: '약 5분' }, { id: 2, text: '약 10분' }, { id: 3, text: '약 15분' }, { id: 4, text: '약 20분' }],
    correctIndex: 1,
  },
]

const TOTAL_SECONDS = EXAM_INFO.totalMinutes * 60

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const router = useRouter()
const currentIndex = ref(0)
const answers = ref<(number | null)[]>(new Array(QUESTIONS.length).fill(null))
const timeLeft = ref(TOTAL_SECONDS)
const startTime = Date.now()
let timerId: ReturnType<typeof setInterval> | null = null

const question = computed(() => QUESTIONS[currentIndex.value])
const answeredCount = computed(() => answers.value.filter((a) => a !== null).length)
const progressPercent = computed(() =>
  Math.round(((currentIndex.value + 1) / QUESTIONS.length) * 100)
)
const isTimeLow = computed(() => timeLeft.value <= 60)

function goToResult() {
  const elapsed = Math.floor((Date.now() - startTime) / 1000)
  const answersParam = answers.value.map((a) => (a === null ? '' : String(a))).join(',')
  router.push(`/past-exam/exam-mode/result?answers=${answersParam}&elapsed=${elapsed}`)
}

onMounted(() => {
  timerId = setInterval(() => {
    if (timeLeft.value <= 1) {
      timeLeft.value = 0
      if (timerId) clearInterval(timerId)
      goToResult()
      return
    }
    timeLeft.value--
  }, 1000)
})

onUnmounted(() => {
  if (timerId) clearInterval(timerId)
})

const handleChoiceSelect = (choiceId: number) => {
  const next = [...answers.value]
  next[currentIndex.value] = choiceId
  answers.value = next
}

const handlePrev = () => {
  if (currentIndex.value > 0) currentIndex.value--
}

const handleNext = () => {
  if (currentIndex.value < QUESTIONS.length - 1) {
    currentIndex.value++
  } else {
    goToResult()
  }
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
    <!-- 다크 헤더 -->
    <div :style="{ backgroundColor: 'var(--color-primary-dark)', padding: '16px 16px 0' }">
      <!-- 상단 행 -->
      <div :style="{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }">
        <span :style="{ fontSize: '12px', color: 'var(--color-primary-muted)', fontWeight: 500 }">
          {{ EXAM_INFO.round }} {{ EXAM_INFO.level }}
        </span>
        <button
          aria-label="실전모드 종료"
          :style="{
            width: '32px', height: '32px', borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.15)', border: 'none',
            cursor: 'pointer', color: '#FFFFFF', fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }"
          @click="router.push('/past-exam')"
        >
          ✕
        </button>
      </div>

      <h1 :style="{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', margin: '0 0 16px' }">
        {{ EXAM_INFO.area }}
      </h1>

      <!-- 타이머 -->
      <div :style="{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }">
        <div
          :style="{
            backgroundColor: isTimeLow ? 'var(--color-error)' : 'var(--color-primary)',
            borderRadius: '12px', padding: '10px 24px',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: '2px', minWidth: '120px', transition: 'background-color 0.3s ease',
          }"
          :aria-label="`남은 시간 ${formatTime(timeLeft)}`"
        >
          <span :style="{ fontSize: '28px', fontWeight: 700, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums', letterSpacing: '2px' }">
            {{ formatTime(timeLeft) }}
          </span>
          <span :style="{ fontSize: '11px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }">남은 시간</span>
        </div>
      </div>

      <!-- 진행 상태 -->
      <div :style="{ backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '12px 12px 0 0', padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }">
        <div :style="{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }">
          <span :style="{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }">
            {{ currentIndex + 1 }} / {{ QUESTIONS.length }} 문항
          </span>
          <span :style="{ fontSize: '13px', color: 'var(--color-primary-muted)', fontWeight: 600 }">
            {{ progressPercent }}%
          </span>
        </div>
        <div
          :style="{ height: '4px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden' }"
          role="progressbar"
          :aria-valuenow="progressPercent"
          :aria-valuemin="0"
          :aria-valuemax="100"
          :aria-label="`${progressPercent}% 진행`"
        >
          <div :style="{ height: '100%', width: `${progressPercent}%`, backgroundColor: 'var(--color-primary-muted)', borderRadius: '4px', transition: 'width 0.3s ease' }" />
        </div>
      </div>
    </div>

    <!-- 문제 영역 -->
    <div :style="{ flex: 1, backgroundColor: 'var(--color-background)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }">
      <div :style="{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }">
        <!-- 문제 번호 + 유형 -->
        <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
          <span :style="{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)' }">{{ question.id }}번</span>
          <span :style="{ fontSize: '11px', color: 'var(--color-primary)', backgroundColor: 'var(--color-primary-light)', padding: '2px 8px', borderRadius: 'var(--radius-pill)', fontWeight: 500 }">{{ question.type }}</span>
          <span :style="{ fontSize: '11px', color: 'var(--color-text-secondary)', backgroundColor: 'var(--color-divider)', padding: '2px 8px', borderRadius: 'var(--radius-pill)', fontWeight: 500 }">{{ question.area }}</span>
        </div>

        <!-- 지문 + 오디오 -->
        <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px' }">
          <div
            v-if="question.hasAudio"
            :style="{ backgroundColor: 'var(--color-background)', borderRadius: '8px', padding: '10px 14px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }"
            aria-label="오디오 플레이어"
          >
            <button
              aria-label="오디오 재생"
              :style="{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }"
            >
              ▶
            </button>
            <div :style="{ flex: 1 }">
              <div :style="{ height: '3px', backgroundColor: 'var(--color-border)', borderRadius: '3px', position: 'relative' }">
                <div :style="{ position: 'absolute', left: 0, top: 0, height: '100%', width: '0%', backgroundColor: 'var(--color-primary)', borderRadius: '3px' }" />
              </div>
            </div>
            <span :style="{ fontSize: '11px', color: 'var(--color-text-tertiary)' }">0:00 / 0:35</span>
          </div>
          <p :style="{ fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-primary)', whiteSpace: 'pre-wrap', margin: 0 }">
            {{ question.text }}
          </p>
        </div>

        <!-- 질문 -->
        <p :style="{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.5, margin: 0 }">
          {{ question.question }}
        </p>

        <!-- 선택지 -->
        <div :style="{ display: 'flex', flexDirection: 'column', gap: '8px' }" role="radiogroup" aria-label="선택지">
          <button
            v-for="choice in question.choices"
            :key="choice.id"
            :aria-label="`선택지 ${choice.id}: ${choice.text}`"
            :aria-pressed="answers[currentIndex] === choice.id"
            :style="{
              width: '100%', padding: '14px 16px', borderRadius: '10px',
              border: answers[currentIndex] === choice.id ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
              backgroundColor: answers[currentIndex] === choice.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px',
              textAlign: 'left', fontFamily: 'inherit', minHeight: '44px', transition: 'all 0.15s ease',
            }"
            @click="handleChoiceSelect(choice.id)"
          >
            <span
              :style="{
                width: '28px', height: '28px', borderRadius: '50%',
                backgroundColor: answers[currentIndex] === choice.id ? 'var(--color-primary)' : 'var(--color-divider)',
                color: answers[currentIndex] === choice.id ? '#fff' : 'var(--color-text-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: 700, flexShrink: 0,
              }"
              aria-hidden="true"
            >
              {{ choice.id }}
            </span>
            <span
              :style="{
                fontSize: '14px',
                color: answers[currentIndex] === choice.id ? 'var(--color-primary)' : 'var(--color-text-primary)',
                fontWeight: answers[currentIndex] === choice.id ? 600 : 400,
              }"
            >
              {{ choice.text }}
            </span>
          </button>
        </div>

        <!-- 문항 이동 그리드 -->
        <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', padding: '16px' }">
          <p :style="{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px' }">
            문항 이동 ({{ answeredCount }}/{{ QUESTIONS.length }} 답변)
          </p>
          <div :style="{ display: 'flex', gap: '8px', flexWrap: 'wrap' }" role="group" aria-label="문항 이동">
            <button
              v-for="(q, idx) in QUESTIONS"
              :key="q.id"
              :aria-label="`${q.id}번 문항${answers[idx] !== null ? ' (답변 완료)' : ''}${idx === currentIndex ? ' (현재)' : ''}`"
              :style="{
                width: '36px', height: '36px', borderRadius: '8px',
                border: idx === currentIndex ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                backgroundColor: idx === currentIndex ? 'var(--color-primary-light)' : answers[idx] !== null ? 'var(--color-primary)' : 'var(--color-divider)',
                color: answers[idx] !== null && idx !== currentIndex ? '#fff' : idx === currentIndex ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: '13px', fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'inherit', transition: 'all 0.15s ease',
              }"
              @click="currentIndex = idx"
            >
              {{ q.id }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 하단 네비게이션 -->
    <div :style="{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', backgroundColor: 'var(--color-surface)', display: 'flex', gap: '8px' }">
      <button
        :disabled="currentIndex === 0"
        aria-label="이전 문제"
        :style="{
          flex: 1, height: '48px', borderRadius: 'var(--radius-btn)',
          border: '1.5px solid var(--color-border)', backgroundColor: 'transparent',
          color: currentIndex === 0 ? 'var(--color-text-tertiary)' : 'var(--color-text-secondary)',
          fontSize: '15px', fontWeight: 600,
          cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
          opacity: currentIndex === 0 ? 0.5 : 1,
          fontFamily: 'inherit', minHeight: '44px',
        }"
        @click="handlePrev"
      >
        이전
      </button>
      <button
        :aria-label="currentIndex === QUESTIONS.length - 1 ? '시험 제출' : '다음 문제'"
        :style="{
          flex: 2, height: '48px', borderRadius: 'var(--radius-btn)',
          border: 'none', backgroundColor: 'var(--color-primary-dark)',
          color: '#FFFFFF', fontSize: '15px', fontWeight: 600,
          cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px',
        }"
        @click="handleNext"
      >
        {{ currentIndex === QUESTIONS.length - 1 ? '시험 제출' : '다음' }}
      </button>
    </div>
  </div>
</template>
