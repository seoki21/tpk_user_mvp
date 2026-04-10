<script setup lang="ts">
import { computed } from 'vue'

type TagVariant = 'default' | 'primary' | 'success' | 'error' | 'warning' | 'outline'

interface Props {
  variant?: TagVariant
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'sm',
})

const variantStyles: Record<TagVariant, Record<string, string>> = {
  default: { backgroundColor: 'var(--color-divider)', color: 'var(--color-text-secondary)', border: 'none' },
  primary: { backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', border: 'none' },
  success: { backgroundColor: 'var(--color-success-light)', color: 'var(--color-success-dark)', border: 'none' },
  error: { backgroundColor: 'var(--color-error-light)', color: 'var(--color-error-dark)', border: 'none' },
  warning: { backgroundColor: 'var(--color-warning-light)', color: 'var(--color-warning-dark)', border: 'none' },
  outline: { backgroundColor: 'transparent', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' },
}

const computedStyle = computed(() => ({
  ...variantStyles[props.variant],
  borderRadius: 'var(--radius-pill)',
  display: 'inline-flex',
  alignItems: 'center',
  fontWeight: '500',
  fontSize: props.size === 'sm' ? '11px' : '13px',
  padding: props.size === 'sm' ? '2px 8px' : '4px 12px',
  lineHeight: '1.4',
  whiteSpace: 'nowrap' as const,
}))
</script>

<template>
  <span :style="computedStyle">
    <slot />
  </span>
</template>
