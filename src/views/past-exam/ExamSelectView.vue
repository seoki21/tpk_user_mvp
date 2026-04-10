<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import AppTag from '@/components/ui/AppTag.vue'
import AppButton from '@/components/ui/AppButton.vue'

type Level = 'TOPIK I' | 'TOPIK II'

interface Round { id: string; label: string }

const RECENT_ROUNDS: Round[] = [
  { id: '102', label: '102회' },
  { id: '101', label: '101회' },
  { id: '100', label: '100회' },
  { id: '99', label: '99회' },
  { id: '98', label: '98회' },
]

const ALL_ROUNDS = [
  { id: '102', label: '102회', date: '2025.10', levels: 'TOPIK I · II' },
  { id: '101', label: '101회', date: '2025.04', levels: 'TOPIK I · II' },
  { id: '100', label: '100회', date: '2024.10', levels: 'TOPIK I · II' },
  { id: '99', label: '99회', date: '2024.04', levels: 'TOPIK I · II' },
  { id: '98', label: '98회', date: '2023.10', levels: 'TOPIK I · II' },
  { id: '97', label: '97회', date: '2023.04', levels: 'TOPIK I · II' },
  { id: '96', label: '96회', date: '2022.10', levels: 'TOPIK I · II' },
  { id: '95', label: '95회', date: '2022.04', levels: 'TOPIK I · II' },
  { id: '94', label: '94회', date: '2021.10', levels: 'TOPIK I · II' },
  { id: '93', label: '93회', date: '2021.04', levels: 'TOPIK I' },
  { id: '92', label: '92회', date: '2020.10', levels: 'TOPIK I · II' },
  { id: '91', label: '91회', date: '2020.04', levels: 'TOPIK I' },
]

const EXAM_COMPOSITION: Record<Level, { area: string; count: number; time: number }[]> = {
  'TOPIK I': [
    { area: '듣기', count: 30, time: 40 },
    { area: '읽기', count: 40, time: 60 },
  ],
  'TOPIK II': [
    { area: '듣기', count: 50, time: 60 },
    { area: '읽기', count: 50, time: 70 },
    { area: '쓰기', count: 4, time: 50 },
  ],
}

const router = useRouter()
const selectedRound = ref('102')
const selectedLevel = ref<Level>('TOPIK I')
const showAllRounds = ref(false)

const composition = computed(() => EXAM_COMPOSITION[selectedLevel.value])

function getAreaIcon(area: string) {
  if (area === '듣기') return '🎧'
  if (area === '읽기') return '📖'
  return '✏️'
}

function handleOverlayClick() {
  showAllRounds.value = false
}

function handleSelectRound(id: string) {
  selectedRound.value = id
  showAllRounds.value = false
}

// Close bottom sheet on Escape
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && showAllRounds.value) {
    showAllRounds.value = false
  }
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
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
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }"
    >
      <button
        aria-label="기출문제로 뒤로 가기"
        :style="{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '18px', color: 'var(--color-text-primary)',
          display: 'flex', alignItems: 'center',
          minWidth: '44px', minHeight: '44px', justifyContent: 'center', padding: '0',
        }"
        @click="router.push('/past-exam')"
      >
        ←
      </button>
      <div>
        <p :style="{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginBottom: '1px' }">기출문제</p>
        <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">실전모드</h1>
      </div>
    </div>

    <!-- 요약 칩 -->
    <div
      :style="{ padding: '8px 16px', backgroundColor: 'var(--color-primary-light)', borderBottom: '1px solid #C8CCFF', display: 'flex', alignItems: 'center', gap: '6px' }"
      aria-live="polite"
      aria-label="현재 선택 상태"
    >
      <AppTag variant="primary" size="sm">{{ selectedRound }}회</AppTag>
      <AppTag variant="primary" size="sm">{{ selectedLevel }}</AppTag>
      <AppTag variant="primary" size="sm">실전모드</AppTag>
    </div>

    <!-- 스크롤 콘텐츠 -->
    <div :style="{ flex: 1, overflowY: 'auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '24px' }">
      <!-- 회차 선택 -->
      <section aria-labelledby="round-label">
        <p id="round-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">
          회차
        </p>
        <div :style="{ display: 'flex', flexWrap: 'nowrap', gap: '6px', alignItems: 'center' }" role="group" aria-label="회차 선택">
          <button
            v-for="round in RECENT_ROUNDS"
            :key="round.id"
            :aria-pressed="selectedRound === round.id"
            :style="{
              padding: '6px 10px', lineHeight: '20px', borderRadius: 'var(--radius-pill)',
              border: selectedRound === round.id ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
              backgroundColor: selectedRound === round.id ? 'var(--color-primary)' : 'var(--color-surface)',
              color: selectedRound === round.id ? '#fff' : 'var(--color-text-secondary)',
              fontSize: '13px', fontWeight: selectedRound === round.id ? 700 : 400,
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }"
            @click="selectedRound = round.id"
          >
            {{ round.label }}
          </button>
          <button
            aria-label="전체 회차 목록 보기"
            :style="{
              width: '36px', padding: '6px 0', lineHeight: '20px',
              borderRadius: 'var(--radius-pill)', border: '1.5px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)', color: 'var(--color-primary)',
              fontSize: '15px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, letterSpacing: '1px',
            }"
            @click="showAllRounds = true"
          >
            ···
          </button>
        </div>
      </section>

      <!-- 등급 선택 -->
      <section aria-labelledby="level-label">
        <p id="level-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">
          등급
        </p>
        <div :style="{ display: 'flex', gap: '10px' }">
          <button
            v-for="level in (['TOPIK I', 'TOPIK II'] as Level[])"
            :key="level"
            :aria-pressed="selectedLevel === level"
            :style="{
              flex: 1, height: '52px', borderRadius: 'var(--radius-pill)',
              border: selectedLevel === level ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
              backgroundColor: selectedLevel === level ? 'var(--color-primary)' : 'var(--color-surface)',
              color: selectedLevel === level ? '#fff' : 'var(--color-text-secondary)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '2px', cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px',
            }"
            @click="selectedLevel = level"
          >
            <span :style="{ fontSize: '14px', fontWeight: 700 }">{{ level }}</span>
            <span :style="{ fontSize: '11px', fontWeight: 400, opacity: 0.8 }">
              {{ level === 'TOPIK I' ? '1~2급' : '3~6급' }}
            </span>
          </button>
        </div>
      </section>

      <!-- 시험 구성 정보 -->
      <section aria-labelledby="composition-label">
        <p id="composition-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">
          시험 구성
        </p>
        <div
          :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', overflow: 'hidden' }"
          role="list"
          aria-label="시험 구성 정보"
        >
          <div
            v-for="(item, i) in composition"
            :key="item.area"
            role="listitem"
            :style="{
              padding: '14px 16px',
              borderBottom: i < composition.length - 1 ? '1px solid var(--color-divider)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }"
          >
            <div :style="{ display: 'flex', alignItems: 'center', gap: '10px' }">
              <span :style="{ fontSize: '16px' }" aria-hidden="true">{{ getAreaIcon(item.area) }}</span>
              <span :style="{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)' }">{{ item.area }}</span>
            </div>
            <div :style="{ display: 'flex', alignItems: 'center', gap: '12px' }">
              <span :style="{ fontSize: '13px', color: 'var(--color-text-secondary)' }">{{ item.count }}문항</span>
              <span :style="{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: 600, backgroundColor: 'var(--color-primary-light)', padding: '3px 10px', borderRadius: 'var(--radius-pill)' }">
                {{ item.time }}분
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- 실전 환경 안내 -->
      <div
        :style="{
          backgroundColor: 'var(--color-warning-light)', borderRadius: 'var(--radius-card)',
          border: '0.5px solid var(--color-warning)', padding: '16px',
          display: 'flex', gap: '12px', alignItems: 'flex-start',
        }"
        role="note"
        aria-label="실전모드 안내"
      >
        <div
          :style="{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }"
          aria-hidden="true"
        >
          <span :style="{ fontSize: '16px' }">⏱</span>
        </div>
        <div>
          <p :style="{ fontSize: '14px', fontWeight: 700, color: 'var(--color-warning-dark)', marginBottom: '4px' }">
            타이머가 자동으로 시작돼요
          </p>
          <p :style="{ fontSize: '13px', color: 'var(--color-warning-dark)', lineHeight: 1.5, opacity: 0.85 }">
            시작 버튼을 누르면 실전과 동일하게 타이머가 작동합니다. 시간 종료 시 자동 제출됩니다.
          </p>
        </div>
      </div>
    </div>

    <!-- 하단 CTA -->
    <div :style="{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', backgroundColor: 'var(--color-surface)', display: 'flex', flexDirection: 'column', gap: '8px' }">
      <AppButton
        full-width variant="primary" size="lg"
        :aria-label="`${selectedRound}회 ${selectedLevel} 실전 시작`"
        :style="{ backgroundColor: 'var(--color-primary-dark)' }"
        @click="router.push(`/past-exam/exam-mode?round=${selectedRound}&level=${encodeURIComponent(selectedLevel)}`)"
      >
        실전 시작
      </AppButton>
      <AppButton
        full-width variant="ghost" size="md"
        aria-label="선택풀기로 전환"
        @click="router.push('/past-exam/select')"
      >
        선택풀기로 전환
      </AppButton>
    </div>

    <!-- 심플 버텀시트 -->
    <template v-if="showAllRounds">
      <div
        aria-hidden="true"
        :style="{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.35)', zIndex: 50 }"
        @click="handleOverlayClick"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="전체 회차 선택"
        :style="{
          position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: '375px', maxHeight: '50vh',
          backgroundColor: 'var(--color-surface)', borderRadius: '12px 12px 0 0',
          zIndex: 51, display: 'flex', flexDirection: 'column',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
        }"
      >
        <div :style="{ display: 'flex', justifyContent: 'center', padding: '10px 0 6px' }" aria-hidden="true">
          <div :style="{ width: '32px', height: '4px', borderRadius: '2px', backgroundColor: 'var(--color-border)' }" />
        </div>
        <div :style="{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 16px 12px', borderBottom: '1px solid var(--color-divider)' }">
          <span :style="{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-primary)' }">전체 회차</span>
          <button
            aria-label="닫기"
            :style="{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: 'var(--color-text-tertiary)', minWidth: '44px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'inherit', padding: 0 }"
            @click="showAllRounds = false"
          >
            ✕
          </button>
        </div>
        <div :style="{ flex: 1, overflowY: 'auto' }">
          <button
            v-for="round in ALL_ROUNDS"
            :key="round.id"
            :style="{
              width: '100%', padding: '0 16px', height: '48px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              backgroundColor: selectedRound === round.id ? 'var(--color-primary-light)' : 'transparent',
              border: 'none', borderBottom: '1px solid var(--color-divider)',
              cursor: 'pointer', fontFamily: 'inherit',
            }"
            @click="handleSelectRound(round.id)"
          >
            <span
              :style="{
                fontSize: '14px',
                fontWeight: selectedRound === round.id ? 700 : 400,
                color: selectedRound === round.id ? 'var(--color-primary)' : 'var(--color-text-primary)',
              }"
            >
              {{ round.label }}
            </span>
            <span
              v-if="selectedRound === round.id"
              :style="{ fontSize: '16px', color: 'var(--color-primary)', fontWeight: 700 }"
            >
              ✓
            </span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>
