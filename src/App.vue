<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TabBar from '@/components/layout/TabBar.vue'

const route = useRoute()

const showTabBar = computed(() => {
  const path = route.path
  const noTabBarPaths = ['/onboarding', '/login', '/signup', '/quiz']
  return !noTabBarPaths.some((p) => path.startsWith(p))
})
</script>

<template>
  <div class="app-shell">
    <main class="app-content">
      <RouterView />
    </main>
    <TabBar v-if="showTabBar" />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  max-width: 375px;
  margin: 0 auto;
  background-color: var(--color-background);
}

@media (min-width: 768px) {
  .app-shell {
    max-width: 780px;
  }
}

.app-content {
  flex: 1;
  overflow-y: auto;
}
</style>
