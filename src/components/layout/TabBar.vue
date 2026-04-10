<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'

interface TabItem {
  href: string
  label: string
  icon: string
}

const TABS: TabItem[] = [
  { href: '/dashboard', label: '대시보드', icon: '⊞' },
  { href: '/past-exam', label: '기출문제', icon: '📋' },
  { href: '/practice', label: '연습문제', icon: '✏️' },
  { href: '/mypage', label: '마이페이지', icon: '👤' },
]

const route = useRoute()

function isActive(href: string) {
  const path = route.path
  if (href === '/dashboard') return path === '/' || path === '/dashboard'
  return path.startsWith(href)
}
</script>

<template>
  <nav
    aria-label="메인 탭 네비게이션"
    :style="{
      borderTop: '1px solid var(--color-border)',
      backgroundColor: 'var(--color-surface)',
      paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    }"
  >
    <div class="flex items-stretch">
      <RouterLink
        v-for="tab in TABS"
        :key="tab.href"
        :to="tab.href"
        :aria-label="tab.label"
        :aria-current="isActive(tab.href) ? 'page' : undefined"
        class="flex flex-col items-center justify-center flex-1 py-2 gap-1 transition-colors"
        :style="{
          color: isActive(tab.href) ? 'var(--color-primary)' : 'var(--color-text-tertiary)',
          textDecoration: 'none',
          minHeight: '56px',
          position: 'relative',
        }"
      >
        <span :style="{ fontSize: '20px', lineHeight: 1 }" aria-hidden="true">
          {{ tab.icon }}
        </span>
        <span
          :style="{
            fontSize: '10px',
            fontWeight: isActive(tab.href) ? 600 : 400,
            lineHeight: 1,
          }"
        >
          {{ tab.label }}
        </span>
        <span
          v-if="isActive(tab.href)"
          :style="{
            position: 'absolute',
            bottom: 0,
            width: '24px',
            height: '2px',
            backgroundColor: 'var(--color-primary)',
            borderRadius: '1px 1px 0 0',
          }"
          aria-hidden="true"
        />
      </RouterLink>
    </div>
  </nav>
</template>
