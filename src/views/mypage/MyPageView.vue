<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import AppCard from '@/components/ui/AppCard.vue'

const router = useRouter()
const app = useAppStore()

const LANGUAGES = [
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
]

const LEVELS = [
  { id: 'topik1-1', label: 'TOPIK I 1급' },
  { id: 'topik1-2', label: 'TOPIK I 2급' },
  { id: 'topik2-34', label: 'TOPIK II 3~4급' },
  { id: 'topik2-56', label: 'TOPIK II 5~6급' },
]

const currentLang = LANGUAGES.find((l) => l.code === app.locale) ?? LANGUAGES[0]
const selectedLevel = ref('topik1-2')
const notificationsEnabled = ref(true)

const profileData = {
  name: '학습자',
  email: 'user@example.com',
  plan: 'Free',
}

function handleLogout() {
  router.push('/login')
}

// 설정 섹션들
interface SettingItem {
  label: string
  value?: string
  action?: () => void
  type: 'link' | 'toggle' | 'info'
}

const settingsGeneral: SettingItem[] = [
  { label: '언어', value: currentLang.label, type: 'link' },
  { label: '목표 레벨', value: LEVELS.find((l) => l.id === selectedLevel.value)?.label ?? '', type: 'link' },
  { label: '알림', type: 'toggle' },
]

const settingsAccount: SettingItem[] = [
  { label: '구독 관리', value: profileData.plan, type: 'link' },
  { label: '이용약관', type: 'link' },
  { label: '개인정보처리방침', type: 'link' },
  { label: '앱 버전', value: '1.0.0', type: 'info' },
]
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
    <!-- 페이지 헤더 -->
    <div
      :style="{
        padding: '20px 16px 16px',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-divider)',
      }"
    >
      <h1 :style="{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }">
        마이페이지
      </h1>
    </div>

    <div
      :style="{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }"
    >
      <!-- 프로필 카드 -->
      <AppCard :style="{ padding: '20px' }">
        <div :style="{ display: 'flex', alignItems: 'center', gap: '14px' }">
          <!-- 아바타 -->
          <div
            :style="{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              color: 'var(--color-primary)',
              fontWeight: 700,
              flexShrink: 0,
            }"
          >
            {{ profileData.name.charAt(0) }}
          </div>
          <div :style="{ flex: 1 }">
            <p :style="{ fontSize: '17px', fontWeight: 700, color: 'var(--color-text-primary)', margin: '0 0 2px' }">
              {{ profileData.name }}
            </p>
            <p :style="{ fontSize: '13px', color: 'var(--color-text-secondary)', margin: '0 0 6px' }">
              {{ profileData.email }}
            </p>
            <span
              :style="{
                fontSize: '11px',
                fontWeight: 600,
                color: profileData.plan === 'Pro' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                backgroundColor: profileData.plan === 'Pro' ? 'var(--color-primary-light)' : 'var(--color-divider)',
                padding: '2px 10px',
                borderRadius: 'var(--radius-pill)',
              }"
            >
              {{ profileData.plan }} 플랜
            </span>
          </div>
        </div>
      </AppCard>

      <!-- 일반 설정 -->
      <div>
        <p :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', margin: '0 0 8px', paddingLeft: '4px' }">
          일반
        </p>
        <AppCard :style="{ padding: '0', overflow: 'hidden' }">
          <div
            v-for="(item, idx) in settingsGeneral"
            :key="item.label"
            :style="{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              borderBottom: idx < settingsGeneral.length - 1 ? '1px solid var(--color-divider)' : 'none',
              cursor: item.type === 'link' ? 'pointer' : undefined,
              minHeight: '44px',
            }"
          >
            <span :style="{ fontSize: '14px', color: 'var(--color-text-primary)' }">
              {{ item.label }}
            </span>
            <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
              <span
                v-if="item.value"
                :style="{ fontSize: '13px', color: 'var(--color-text-tertiary)' }"
              >
                {{ item.value }}
              </span>
              <!-- 토글 -->
              <div
                v-if="item.type === 'toggle'"
                role="switch"
                :aria-checked="notificationsEnabled"
                :aria-label="item.label"
                :style="{
                  width: '44px',
                  height: '24px',
                  borderRadius: '12px',
                  backgroundColor: notificationsEnabled ? 'var(--color-primary)' : 'var(--color-border)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                }"
                @click="notificationsEnabled = !notificationsEnabled"
              >
                <div
                  :style="{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    position: 'absolute',
                    top: '2px',
                    left: notificationsEnabled ? '22px' : '2px',
                    transition: 'left 0.2s ease',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }"
                />
              </div>
              <!-- 링크 화살표 -->
              <span
                v-if="item.type === 'link'"
                :style="{ fontSize: '14px', color: 'var(--color-text-tertiary)' }"
              >
                ›
              </span>
            </div>
          </div>
        </AppCard>
      </div>

      <!-- 계정 설정 -->
      <div>
        <p :style="{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)', margin: '0 0 8px', paddingLeft: '4px' }">
          계정
        </p>
        <AppCard :style="{ padding: '0', overflow: 'hidden' }">
          <div
            v-for="(item, idx) in settingsAccount"
            :key="item.label"
            :style="{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 16px',
              borderBottom: idx < settingsAccount.length - 1 ? '1px solid var(--color-divider)' : 'none',
              cursor: item.type === 'link' ? 'pointer' : undefined,
              minHeight: '44px',
            }"
          >
            <span :style="{ fontSize: '14px', color: 'var(--color-text-primary)' }">
              {{ item.label }}
            </span>
            <div :style="{ display: 'flex', alignItems: 'center', gap: '8px' }">
              <span
                v-if="item.value"
                :style="{
                  fontSize: '13px',
                  color:
                    item.label === '구독 관리' && item.value === 'Pro'
                      ? 'var(--color-primary)'
                      : 'var(--color-text-tertiary)',
                }"
              >
                {{ item.value }}
              </span>
              <span
                v-if="item.type === 'link'"
                :style="{ fontSize: '14px', color: 'var(--color-text-tertiary)' }"
              >
                ›
              </span>
            </div>
          </div>
        </AppCard>
      </div>

      <!-- 로그아웃 -->
      <button
        :style="{
          width: '100%',
          padding: '14px',
          borderRadius: 'var(--radius-btn)',
          border: '1.5px solid var(--color-error)',
          backgroundColor: 'transparent',
          color: 'var(--color-error)',
          fontSize: '15px',
          fontWeight: 600,
          cursor: 'pointer',
          fontFamily: 'inherit',
          minHeight: '44px',
          marginTop: '4px',
        }"
        @click="handleLogout"
      >
        로그아웃
      </button>

      <!-- 하단 여백 -->
      <div :style="{ height: '20px' }" />
    </div>
  </div>
</template>
