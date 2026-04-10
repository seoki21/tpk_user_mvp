<script setup lang="ts">
import { useId } from 'vue'

interface Props {
  code: string
  size?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 20,
})

const uid = useId()
const clipId = `flag-clip-${uid}-${props.code}`
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    :style="{ flexShrink: 0, display: 'inline-block' }"
  >
    <defs>
      <clipPath :id="clipId">
        <circle cx="20" cy="20" r="20" />
      </clipPath>
    </defs>
    <g :clip-path="`url(#${clipId})`">
      <!-- 한국 -->
      <template v-if="code === 'ko'">
        <rect width="40" height="40" fill="#fff" />
        <circle cx="20" cy="20" r="8" fill="#003478" />
        <path d="M12 20 A8 8 0 0 1 28 20 Z" fill="#CD2E3A" />
        <line x1="5" y1="9" x2="11" y2="9" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="12" x2="11" y2="12" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="15" x2="11" y2="15" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="9" x2="35" y2="9" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="12" x2="32" y2="12" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="33" y1="12" x2="35" y2="12" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="15" x2="35" y2="15" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="25" x2="11" y2="25" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="28" x2="8" y2="28" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="9" y1="28" x2="11" y2="28" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="5" y1="31" x2="11" y2="31" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="25" x2="32" y2="25" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="33" y1="25" x2="35" y2="25" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="28" x2="32" y2="28" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="33" y1="28" x2="35" y2="28" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="29" y1="31" x2="32" y2="31" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
        <line x1="33" y1="31" x2="35" y2="31" stroke="#000" stroke-width="2.2" stroke-linecap="round" />
      </template>

      <!-- 미국 -->
      <template v-else-if="code === 'en'">
        <rect v-for="i in 13" :key="i" x="0" :y="(40 / 13) * (i - 1)" width="40" :height="40 / 13" :fill="(i - 1) % 2 === 0 ? '#B22234' : '#fff'" />
        <rect x="0" y="0" width="17" height="21" fill="#3C3B6E" />
        <polygon points="8.5,5 9.8,9.2 14,9.2 10.7,11.7 11.9,16 8.5,13.4 5.1,16 6.4,11.7 3,9.2 7.2,9.2" fill="#fff" />
      </template>

      <!-- 중국 -->
      <template v-else-if="code === 'zh'">
        <rect width="40" height="40" fill="#DE2910" />
        <polygon points="10,7 11.8,13 17.5,13 12.8,16.7 14.6,22.7 10,19 5.4,22.7 7.2,16.7 2.5,13 8.2,13" fill="#FFDE00" />
        <polygon points="20,4 20.9,6.8 23.8,6.8 21.5,8.4 22.4,11.2 20,9.6 17.6,11.2 18.5,8.4 16.2,6.8 19.1,6.8" fill="#FFDE00" />
        <polygon points="24,9 24.9,11.8 27.8,11.8 25.5,13.4 26.4,16.2 24,14.6 21.6,16.2 22.5,13.4 20.2,11.8 23.1,11.8" fill="#FFDE00" />
        <polygon points="24,15 24.9,17.8 27.8,17.8 25.5,19.4 26.4,22.2 24,20.6 21.6,22.2 22.5,19.4 20.2,17.8 23.1,17.8" fill="#FFDE00" />
        <polygon points="20,20 20.9,22.8 23.8,22.8 21.5,24.4 22.4,27.2 20,25.6 17.6,27.2 18.5,24.4 16.2,22.8 19.1,22.8" fill="#FFDE00" />
      </template>

      <!-- 일본 -->
      <template v-else-if="code === 'ja'">
        <rect width="40" height="40" fill="#fff" />
        <circle cx="20" cy="20" r="10" fill="#BC002D" />
      </template>

      <!-- 베트남 -->
      <template v-else-if="code === 'vi'">
        <rect width="40" height="40" fill="#DA251D" />
        <polygon points="20,9 22.9,17.9 32.4,17.9 24.8,23.2 27.6,32.1 20,26.8 12.4,32.1 15.2,23.2 7.6,17.9 17.1,17.9" fill="#FFFF00" />
      </template>

      <!-- 태국 -->
      <template v-else-if="code === 'th'">
        <rect x="0" y="0" width="40" height="8" fill="#A51931" />
        <rect x="0" y="8" width="40" height="8" fill="#fff" />
        <rect x="0" y="16" width="40" height="8" fill="#2D2A4A" />
        <rect x="0" y="24" width="40" height="8" fill="#fff" />
        <rect x="0" y="32" width="40" height="8" fill="#A51931" />
      </template>

      <!-- 폴백 -->
      <template v-else>
        <rect width="40" height="40" fill="#D3D1C7" />
      </template>
    </g>
    <circle cx="20" cy="20" r="19.5" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1" />
  </svg>
</template>
