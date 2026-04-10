<script setup lang="ts">
import { ref, computed, useId } from 'vue'

interface Props {
  label: string
  modelValue?: string
  type?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const focused = ref(false)
const id = useId()
const isActive = computed(() => focused.value || props.modelValue !== '')

const inputStyle = computed(() => ({
  height: '52px',
  padding: '20px 14px 6px',
  borderRadius: '10px',
  border: focused.value
    ? '2px solid var(--color-primary)'
    : '1.5px solid var(--color-border)',
  backgroundColor: 'var(--color-background)',
  fontSize: '15px',
  color: 'var(--color-text-primary)',
  width: '100%',
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.2s ease',
}))

const labelStyle = computed(() => ({
  position: 'absolute' as const,
  left: '15px',
  top: isActive.value ? '8px' : '50%',
  transform: isActive.value ? 'none' : 'translateY(-50%)',
  fontSize: isActive.value ? '11px' : '15px',
  fontWeight: isActive.value ? '500' : '400',
  color: focused.value
    ? 'var(--color-primary)'
    : 'var(--color-text-tertiary)',
  pointerEvents: 'none' as const,
  transition: 'all 0.2s ease',
  lineHeight: '1',
}))
</script>

<template>
  <div style="position: relative">
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :aria-label="label"
      placeholder=" "
      :style="inputStyle"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @focus="focused = true"
      @blur="focused = false"
    />
    <label :for="id" :style="labelStyle">{{ label }}</label>
  </div>
</template>
