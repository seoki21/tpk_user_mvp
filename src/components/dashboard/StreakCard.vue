<script setup lang="ts">
import AppCard from '@/components/ui/AppCard.vue'
import AppTag from '@/components/ui/AppTag.vue'

interface Props {
  streakCount: number
  streakDays: string[]
  streakDone: boolean[]
}

defineProps<Props>()
</script>

<template>
  <AppCard>
    <div class="flex items-center justify-between" style="margin-bottom: 10px">
      <p :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)' }">
        연속 학습
      </p>
      <AppTag variant="warning">🔥 {{ streakCount }}일 연속</AppTag>
    </div>
    <div class="flex items-center justify-between">
      <div
        v-for="(day, i) in streakDays"
        :key="day"
        class="flex flex-col items-center gap-1"
      >
        <div
          :style="{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: streakDone[i] ? 'var(--color-primary-muted)' : 'var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
          :aria-label="`${day}요일 ${streakDone[i] ? '학습 완료' : '미완료'}`"
        >
          <span v-if="streakDone[i]" :style="{ color: '#fff', fontSize: '11px', fontWeight: 600 }">✓</span>
        </div>
        <span
          :style="{
            fontSize: '10px',
            color: streakDone[i] ? 'var(--color-primary-muted)' : 'var(--color-text-tertiary)',
            fontWeight: streakDone[i] ? 500 : 400,
          }"
        >{{ day }}</span>
      </div>
    </div>
  </AppCard>
</template>
