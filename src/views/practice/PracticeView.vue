<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppTag from '@/components/ui/AppTag.vue'

type Mode = 'select' | 'exam'
type Level = 'TOPIK I' | 'TOPIK II'
type Difficulty = '쉬움' | '보통' | '어려움' | '랜덤'
type QuestionVolume = '미니' | '일반'

const selectedMode = ref<Mode>('select')
const selectedLevel = ref<Level>('TOPIK I')
const selectedDifficulty = ref<Difficulty>('보통')
const selectedVolume = ref<QuestionVolume>('일반')
const router = useRouter()

const handleStart = () => {
  if (selectedMode.value === 'select') {
    router.push('/practice/select')
  } else {
    router.push('/practice/exam-mode')
  }
}

function getVolumeInfo(v: QuestionVolume) {
  return v === '미니' ? { count: 20, time: '25분' } : { count: 50, time: '60분' }
}
</script>

<template>
  <div :style="{ backgroundColor: 'var(--color-background)', minHeight: '100%', display: 'flex', flexDirection: 'column' }">
    <!-- 페이지 헤더 -->
    <div :style="{ padding: '20px 16px 16px', backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-divider)' }">
      <h1 :style="{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">연습문제</h1>
      <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '4px' }">풀기 방식을 선택하세요</p>
    </div>

    <div :style="{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }">
      <!-- 유형 선택풀기 -->
      <AppCard :selected="selectedMode === 'select'" clickable aria-label="유형 선택풀기 방식 선택" :style="{ padding: '20px' }" @click="selectedMode = 'select'">
        <div class="flex items-start gap-3">
          <div :style="{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: selectedMode === 'select' ? 'var(--color-success-light)' : 'var(--color-divider)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }" aria-hidden="true">✏️</div>
          <div :style="{ flex: 1 }">
            <div class="flex items-center gap-2" :style="{ marginBottom: '4px' }">
              <p :style="{ fontSize: '16px', fontWeight: 700, color: 'var(--color-text-primary)' }">유형 선택풀기</p>
              <AppTag v-if="selectedMode === 'select'" variant="success" size="sm">선택됨</AppTag>
            </div>
            <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }">등급, 영역, 유형, 난이도를 선택해서 맞춤 연습</p>
            <div class="flex flex-wrap gap-1" :style="{ marginTop: '10px' }">
              <span v-for="(step, i) in ['등급', '영역', '유형', '난이도']" :key="step" class="flex items-center gap-1">
                <span :style="{ fontSize: '11px', color: 'var(--color-success-dark)', backgroundColor: 'var(--color-success-light)', padding: '2px 8px', borderRadius: '10px', fontWeight: 500 }">{{ step }}</span>
                <span v-if="i < 3" :style="{ fontSize: '10px', color: 'var(--color-text-tertiary)' }">→</span>
              </span>
            </div>
          </div>
        </div>
      </AppCard>

      <!-- 실전 모의고사 -->
      <AppCard :selected="selectedMode === 'exam'" clickable aria-label="실전 모의고사 방식 선택" :style="{ padding: '20px' }" @click="selectedMode = 'exam'">
        <div class="flex items-start gap-3">
          <div :style="{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: selectedMode === 'exam' ? 'var(--color-primary-dark)' : 'var(--color-divider)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }" aria-hidden="true">⚡</div>
          <div :style="{ flex: 1 }">
            <div class="flex items-center gap-2" :style="{ marginBottom: '4px' }">
              <p :style="{ fontSize: '16px', fontWeight: 700, color: 'var(--color-text-primary)' }">실전 모의고사</p>
              <AppTag v-if="selectedMode === 'exam'" variant="primary" size="sm">선택됨</AppTag>
            </div>
            <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }">등급, 난이도, 문항 수를 설정해서 타이머와 함께 실전 연습</p>
          </div>
        </div>

        <!-- 세부 설정 -->
        <div v-if="selectedMode === 'exam'" :style="{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--color-divider)' }">
          <p :style="{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '8px' }">등급</p>
          <div class="flex gap-2" :style="{ marginBottom: '16px' }">
            <button
              v-for="level in (['TOPIK I', 'TOPIK II'] as Level[])"
              :key="level"
              :aria-pressed="selectedLevel === level"
              :style="{
                flex: 1, height: '40px', borderRadius: '8px',
                border: selectedLevel === level ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                backgroundColor: selectedLevel === level ? 'var(--color-primary-light)' : 'transparent',
                color: selectedLevel === level ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: '13px', fontWeight: selectedLevel === level ? 600 : 400,
                cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px',
              }"
              @click.stop="selectedLevel = level"
            >
              {{ level }}
            </button>
          </div>

          <p :style="{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '8px' }">난이도</p>
          <div class="flex gap-2" :style="{ marginBottom: '16px' }">
            <button
              v-for="d in (['쉬움', '보통', '어려움', '랜덤'] as Difficulty[])"
              :key="d"
              :aria-pressed="selectedDifficulty === d"
              :style="{
                flex: 1, height: '40px', borderRadius: '8px',
                border: selectedDifficulty === d ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                backgroundColor: selectedDifficulty === d ? 'var(--color-primary-light)' : 'transparent',
                color: selectedDifficulty === d ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: '13px', fontWeight: selectedDifficulty === d ? 600 : 400,
                cursor: 'pointer', fontFamily: 'inherit', minHeight: '44px',
              }"
              @click.stop="selectedDifficulty = d"
            >
              {{ d }}
            </button>
          </div>

          <p :style="{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '8px' }">문항 수</p>
          <div class="flex gap-2">
            <button
              v-for="v in (['미니', '일반'] as QuestionVolume[])"
              :key="v"
              :aria-pressed="selectedVolume === v"
              :style="{
                flex: 1, height: '56px', borderRadius: '8px',
                border: selectedVolume === v ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                backgroundColor: selectedVolume === v ? 'var(--color-primary-light)' : 'transparent',
                color: selectedVolume === v ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: '2px', minHeight: '44px',
              }"
              @click.stop="selectedVolume = v"
            >
              <span :style="{ fontSize: '14px', fontWeight: selectedVolume === v ? 700 : 500 }">{{ v }}</span>
              <span :style="{ fontSize: '11px', opacity: 0.7 }">{{ getVolumeInfo(v).count }}문항 · {{ getVolumeInfo(v).time }}</span>
            </button>
          </div>
        </div>
      </AppCard>
    </div>

    <!-- 하단 CTA -->
    <div :style="{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', backgroundColor: 'var(--color-surface)' }">
      <AppButton
        full-width variant="primary" size="lg"
        :aria-label="selectedMode === 'select' ? '유형 선택풀기 시작' : `실전 모의고사 시작 (${selectedLevel} · ${selectedDifficulty} · ${selectedVolume})`"
        :style="{ backgroundColor: selectedMode === 'exam' ? 'var(--color-primary-dark)' : 'var(--color-success)' }"
        @click="handleStart"
      >
        {{ selectedMode === 'select' ? '유형 선택풀기 시작' : `실전 모의고사 시작 · ${selectedVolume === '미니' ? 20 : 50}문항` }}
      </AppButton>
    </div>
  </div>
</template>
