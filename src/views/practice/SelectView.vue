<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppTag from '@/components/ui/AppTag.vue'
import AppButton from '@/components/ui/AppButton.vue'

type Level = 'TOPIK I' | 'TOPIK II'
type Area = '듣기' | '읽기'
type Difficulty = '전체' | '쉬움' | '보통' | '어려움'

interface QuestionType { id: string; label: string; count: number }

const LISTENING_TYPES: QuestionType[] = [
  { id: 'listen-dialog', label: '대화 이해', count: 15 },
  { id: 'listen-detail', label: '세부 내용 파악', count: 12 },
  { id: 'listen-topic', label: '주제·요지 파악', count: 10 },
  { id: 'listen-intent', label: '화자 의도 파악', count: 8 },
  { id: 'listen-response', label: '적절한 응답 고르기', count: 10 },
]

const READING_TYPES: QuestionType[] = [
  { id: 'read-vocab', label: '어휘·문법', count: 20 },
  { id: 'read-topic', label: '글의 주제 파악', count: 12 },
  { id: 'read-order', label: '글의 순서 배열', count: 8 },
  { id: 'read-fill', label: '빈칸 채우기', count: 15 },
  { id: 'read-detail', label: '세부 내용 이해', count: 10 },
  { id: 'read-infer', label: '추론하기', count: 8 },
]

const ALL_TYPES: QuestionType[] = [
  { id: 'dialogue', label: '대화 유형', count: 28 },
  { id: 'description', label: '설명문 유형', count: 22 },
  { id: 'main-idea', label: '중심 내용 파악', count: 18 },
  { id: 'fill-blank', label: '빈칸 채우기', count: 24 },
  { id: 'order', label: '글의 순서', count: 14 },
  { id: 'topic', label: '글의 주제 파악', count: 16 },
]

function getTypesForArea(area: Area | null): QuestionType[] {
  if (area === '듣기') return LISTENING_TYPES
  if (area === '읽기') return READING_TYPES
  return ALL_TYPES
}

const DIFFICULTIES: Difficulty[] = ['전체', '쉬움', '보통', '어려움']

const router = useRouter()
const selectedLevel = ref<Level>('TOPIK I')
const selectedArea = ref<Area | null>(null)
const selectedTypes = ref<Set<string>>(new Set())
const selectedDifficulty = ref<Difficulty>('전체')

const questionTypes = computed(() => getTypesForArea(selectedArea.value))

const handleAreaChange = (area: Area) => {
  selectedArea.value = selectedArea.value === area ? null : area
  selectedTypes.value = new Set()
}

const toggleType = (id: string) => {
  const next = new Set(selectedTypes.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  selectedTypes.value = next
}

const selectedCount = computed(() => selectedTypes.value.size)
const totalQuestions = computed(() =>
  questionTypes.value.filter((t) => selectedTypes.value.has(t.id)).reduce((acc, t) => acc + t.count, 0)
)
const canStart = computed(() => selectedCount.value > 0)
</script>

<template>
  <div :style="{ backgroundColor: 'var(--color-background)', minHeight: '100%', display: 'flex', flexDirection: 'column' }">
    <!-- 헤더 -->
    <div :style="{ padding: '12px 16px', backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-divider)', display: 'flex', alignItems: 'center', gap: '12px' }">
      <button
        aria-label="연습문제로 뒤로 가기"
        :style="{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', fontSize: '18px', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', minWidth: '44px', minHeight: '44px', justifyContent: 'center' }"
        @click="router.push('/practice')"
      >←</button>
      <div>
        <p :style="{ fontSize: '12px', color: 'var(--color-text-tertiary)', marginBottom: '1px' }">연습문제</p>
        <h1 :style="{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">유형 선택풀기</h1>
      </div>
    </div>

    <!-- 요약 칩 -->
    <div
      v-if="selectedArea || selectedCount > 0"
      :style="{ padding: '8px 16px', backgroundColor: 'var(--color-success-light)', borderBottom: '1px solid #A8DBC6', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }"
      aria-live="polite" aria-label="현재 선택 상태"
    >
      <AppTag variant="success" size="sm">{{ selectedLevel }}</AppTag>
      <AppTag v-if="selectedArea" variant="success" size="sm">{{ selectedArea }}</AppTag>
      <AppTag v-if="selectedCount > 0" variant="success" size="sm">유형 {{ selectedCount }}개</AppTag>
      <AppTag v-if="selectedDifficulty !== '전체'" variant="success" size="sm">{{ selectedDifficulty }}</AppTag>
      <span v-if="totalQuestions > 0" :style="{ fontSize: '11px', color: 'var(--color-success-dark)', fontWeight: 600 }">· 약 {{ totalQuestions }}문항</span>
    </div>

    <div :style="{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto' }">
      <!-- 등급 -->
      <section aria-labelledby="level-label">
        <p id="level-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">01 · 등급 선택</p>
        <div :style="{ display: 'flex', gap: '10px' }">
          <button v-for="level in (['TOPIK I', 'TOPIK II'] as Level[])" :key="level" :aria-pressed="selectedLevel === level"
            :style="{ flex: 1, height: '44px', borderRadius: 'var(--radius-pill)', border: selectedLevel === level ? '2px solid var(--color-success)' : '1.5px solid var(--color-border)', backgroundColor: selectedLevel === level ? 'var(--color-success)' : 'var(--color-surface)', color: selectedLevel === level ? '#fff' : 'var(--color-text-secondary)', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px' }"
            @click="selectedLevel = level">{{ level }}</button>
        </div>
      </section>

      <!-- 영역 -->
      <section aria-labelledby="area-label">
        <p id="area-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">02 · 영역 선택</p>
        <div :style="{ display: 'flex', gap: '10px' }">
          <button v-for="area in (['듣기', '읽기'] as Area[])" :key="area" :aria-pressed="selectedArea === area"
            :style="{ flex: 1, height: '64px', borderRadius: '12px', border: selectedArea === area ? '2px solid var(--color-success)' : '1.5px solid var(--color-border)', backgroundColor: selectedArea === area ? 'var(--color-success-light)' : 'var(--color-surface)', color: selectedArea === area ? 'var(--color-success-dark)' : 'var(--color-text-secondary)', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }"
            @click="handleAreaChange(area)">
            <span :style="{ fontSize: '20px' }">{{ area === '듣기' ? '🎧' : '📖' }}</span>
            {{ area }}
          </button>
        </div>
      </section>

      <!-- 유형 -->
      <section aria-labelledby="type-label">
        <p id="type-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">03 · 문항 유형 선택</p>
        <div :style="{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-card)', border: '0.5px solid var(--color-border)', overflow: 'hidden' }">
          <button v-for="(type, i) in questionTypes" :key="type.id" :aria-pressed="selectedTypes.has(type.id)" :aria-label="`${type.label} 유형 선택 (${type.count}문항)`"
            :style="{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderBottom: i < questionTypes.length - 1 ? '1px solid var(--color-divider)' : 'none', backgroundColor: selectedTypes.has(type.id) ? 'var(--color-success-light)' : 'transparent', cursor: 'pointer', border: 'none', fontFamily: 'inherit', minHeight: '44px', textAlign: 'left' }"
            @click="toggleType(type.id)">
            <div :style="{ width: '20px', height: '20px', borderRadius: '4px', border: selectedTypes.has(type.id) ? '2px solid var(--color-success)' : '2px solid var(--color-border)', backgroundColor: selectedTypes.has(type.id) ? 'var(--color-success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }" aria-hidden="true">
              <span v-if="selectedTypes.has(type.id)" :style="{ color: '#fff', fontSize: '12px', fontWeight: 700 }">✓</span>
            </div>
            <span :style="{ flex: 1, fontSize: '14px', fontWeight: selectedTypes.has(type.id) ? 600 : 400, color: selectedTypes.has(type.id) ? 'var(--color-success-dark)' : 'var(--color-text-primary)' }">{{ type.label }}</span>
            <span :style="{ fontSize: '12px', color: 'var(--color-text-tertiary)' }">{{ type.count }}문항</span>
          </button>
        </div>
      </section>

      <!-- 난이도 -->
      <section aria-labelledby="difficulty-label">
        <p id="difficulty-label" :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }">04 · 난이도 선택</p>
        <div :style="{ display: 'flex', gap: '8px' }">
          <button v-for="d in DIFFICULTIES" :key="d" :aria-pressed="selectedDifficulty === d"
            :style="{ flex: 1, height: '40px', borderRadius: '8px', border: selectedDifficulty === d ? '2px solid var(--color-success)' : '1.5px solid var(--color-border)', backgroundColor: selectedDifficulty === d ? 'var(--color-success-light)' : 'var(--color-surface)', color: selectedDifficulty === d ? 'var(--color-success-dark)' : 'var(--color-text-secondary)', fontSize: '13px', fontWeight: selectedDifficulty === d ? 700 : 400, cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px' }"
            @click="selectedDifficulty = d">{{ d }}</button>
        </div>
      </section>
    </div>

    <!-- 하단 -->
    <div :style="{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', backgroundColor: 'var(--color-surface)' }">
      <p v-if="canStart" :style="{ fontSize: '12px', color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '8px' }" aria-live="polite">
        선택된 유형 {{ selectedCount }}개 · 약 {{ totalQuestions }}문항{{ selectedDifficulty !== '전체' ? ` · ${selectedDifficulty}` : '' }}
      </p>
      <AppButton full-width variant="primary" size="lg" :disabled="!canStart" aria-label="풀기 시작"
        :style="{ backgroundColor: canStart ? 'var(--color-success)' : undefined }"
        @click="router.push('/quiz?q=1&total=3')">
        풀기 시작
      </AppButton>
    </div>
  </div>
</template>
