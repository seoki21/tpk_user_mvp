<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  selected?: boolean
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  clickable: false,
})

const emit = defineEmits<{
  click: []
}>()

const baseStyle = computed(() => ({
  backgroundColor: 'var(--color-surface)',
  borderRadius: 'var(--radius-card)',
  border: props.selected
    ? '1.5px solid var(--color-primary)'
    : '0.5px solid var(--color-border)',
  padding: '16px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  cursor: props.clickable ? 'pointer' : undefined,
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
}))

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && props.clickable) emit('click')
}
</script>

<template>
  <div
    :style="baseStyle"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @click="clickable && emit('click')"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
</template>
