<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import FlagIcon from '@/components/ui/FlagIcon.vue'
import LottieAnimation from '@/components/ui/LottieAnimation.vue'
import successAnimation from '@/assets/lottie/success-check.json'
</script>

<template>
  <div :style="{ minHeight: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-surface)', padding: '40px 24px', gap: '0' }">
    <LottieAnimation
      :animation-data="successAnimation"
      :loop="false"
      :autoplay="true"
      width="140px"
      height="140px"
      :style="{ marginBottom: '16px' }"
    />

    <h1 :style="{ fontSize: '28px', fontWeight: 800, color: 'var(--color-text-primary)', margin: '0 0 10px 0', letterSpacing: '-0.3px', textAlign: 'center' }">
      준비 완료!
    </h1>
    <p :style="{ fontSize: '15px', color: 'var(--color-text-secondary)', margin: '0 0 32px 0', textAlign: 'center' }">
      맞춤 학습을 시작할게요.
    </p>

    <!-- 설정 요약 -->
    <div :style="{ width: '100%', backgroundColor: 'var(--color-background)', borderRadius: '12px', border: '1px solid var(--color-border)', padding: '16px', marginBottom: '32px' }">
      <p :style="{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-tertiary)', margin: '0 0 12px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }">
        설정 요약
      </p>
      <div :style="{ borderTop: '1px solid var(--color-divider)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }">
        <div :style="{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }">
          <span :style="{ fontSize: '13px', color: 'var(--color-text-secondary)' }">언어</span>
          <span :style="{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }">
            <FlagIcon code="vi" :size="16" /> Tiếng Việt
          </span>
        </div>
        <div :style="{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }">
          <span :style="{ fontSize: '13px', color: 'var(--color-text-secondary)' }">목표 레벨</span>
          <span :style="{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)' }">TOPIK I 2급</span>
        </div>
      </div>
    </div>

    <div :style="{ width: '100%', marginBottom: '16px' }">
      <RouterLink to="/dashboard" style="display: block">
        <AppButton variant="primary" full-width size="lg">대시보드로 이동</AppButton>
      </RouterLink>
    </div>

    <RouterLink
      to="/login"
      :style="{ fontSize: '14px', color: 'var(--color-text-secondary)', textDecoration: 'underline', textDecorationColor: 'var(--color-border)', textUnderlineOffset: '3px', padding: '8px', minHeight: '44px', display: 'flex', alignItems: 'center' }"
    >로그인 / 회원가입</RouterLink>
  </div>
</template>
