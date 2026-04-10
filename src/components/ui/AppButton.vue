<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  disabled: false,
})

const variantStyles: Record<ButtonVariant, Record<string, string>> = {
  primary: {
    backgroundColor: 'var(--color-primary)',
    color: '#FFFFFF',
    border: 'none',
  },
  secondary: {
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-primary)',
    border: '1.5px solid var(--color-primary)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-secondary)',
    border: '1.5px solid var(--color-border)',
  },
  danger: {
    backgroundColor: 'var(--color-error)',
    color: '#FFFFFF',
    border: 'none',
  },
}

const sizeStyles: Record<ButtonSize, Record<string, string>> = {
  sm: { height: '32px', fontSize: '13px', padding: '0 12px' },
  md: { height: '38px', fontSize: '15px', padding: '0 16px' },
  lg: { height: '48px', fontSize: '16px', padding: '0 24px' },
}

const computedStyle = computed(() => ({
  ...variantStyles[props.variant],
  ...sizeStyles[props.size],
  borderRadius: 'var(--radius-btn)',
  fontWeight: '600',
  cursor: props.disabled ? 'not-allowed' : 'pointer',
  opacity: props.disabled ? '0.5' : '1',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  width: props.fullWidth ? '100%' : undefined,
  minHeight: '44px',
  transition: 'opacity 0.15s ease, background-color 0.15s ease',
  fontFamily: 'inherit',
}))

import { computed } from 'vue'
</script>

<template>
  <button :style="computedStyle" :disabled="disabled">
    <slot />
  </button>
</template>
