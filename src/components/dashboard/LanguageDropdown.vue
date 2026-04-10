<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import FlagIcon from '@/components/ui/FlagIcon.vue'

interface Language {
  code: string
  name: string
}

const LANGUAGES: Language[] = [
  { code: 'ko', name: '한국어' },
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'vi', name: 'Tiếng Việt' },
]

const selected = ref('vi')
const isOpen = ref(false)
const containerRef = ref<HTMLDivElement | null>(null)

const current = () => LANGUAGES.find((l) => l.code === selected.value) ?? LANGUAGES[4]

function handleClickOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('mousedown', handleClickOutside))
onUnmounted(() => document.removeEventListener('mousedown', handleClickOutside))

function select(code: string) {
  selected.value = code
  isOpen.value = false
}
</script>

<template>
  <div ref="containerRef" style="position: relative">
    <button
      :aria-label="`현재 언어: ${current().name}. 언어 변경 메뉴 열기`"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :style="{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 10px',
        borderRadius: '8px',
        border: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-background)',
        cursor: 'pointer',
        fontSize: '13px',
        color: 'var(--color-text-primary)',
        fontFamily: 'inherit',
        minHeight: '44px',
        minWidth: '44px',
        transition: 'background-color 0.15s ease',
      }"
      @click="isOpen = !isOpen"
    >
      <FlagIcon :code="current().code" :size="20" />
      <span
        :style="{
          fontSize: '10px',
          color: 'var(--color-text-tertiary)',
          lineHeight: 1,
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.2s ease',
          display: 'inline-block',
        }"
        aria-hidden="true"
      >▾</span>
    </button>

    <div
      v-if="isOpen"
      role="listbox"
      aria-label="언어 선택"
      :style="{
        position: 'absolute',
        top: 'calc(100% + 6px)',
        right: 0,
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        minWidth: '160px',
        zIndex: 50,
        overflow: 'hidden',
        padding: '4px',
      }"
    >
      <button
        v-for="lang in LANGUAGES"
        :key="lang.code"
        role="option"
        :aria-selected="selected === lang.code"
        :aria-label="`${lang.name} 선택`"
        :style="{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 12px',
          width: '100%',
          border: 'none',
          backgroundColor: selected === lang.code ? 'var(--color-primary-light)' : 'transparent',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '13px',
          fontFamily: 'inherit',
          transition: 'background-color 0.1s ease',
        }"
        @click="select(lang.code)"
      >
        <FlagIcon :code="lang.code" :size="20" />
        <span
          :style="{
            fontSize: '13px',
            color: selected === lang.code ? 'var(--color-primary)' : 'var(--color-text-primary)',
            fontWeight: selected === lang.code ? 600 : 400,
            flex: 1,
            textAlign: 'left',
          }"
        >{{ lang.name }}</span>
        <span
          v-if="selected === lang.code"
          :style="{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: 700 }"
          aria-hidden="true"
        >✓</span>
      </button>
    </div>
  </div>
</template>
