import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Root redirect
    { path: '/', redirect: '/onboarding' },

    // Onboarding
    {
      path: '/onboarding',
      component: () => import('@/views/onboarding/SplashView.vue'),
    },
    {
      path: '/onboarding/intro',
      component: () => import('@/views/onboarding/IntroView.vue'),
    },
    {
      path: '/onboarding/language',
      component: () => import('@/views/onboarding/LanguageView.vue'),
    },
    {
      path: '/onboarding/level',
      component: () => import('@/views/onboarding/LevelView.vue'),
    },
    {
      path: '/onboarding/complete',
      component: () => import('@/views/onboarding/CompleteView.vue'),
    },

    // Auth
    {
      path: '/login',
      component: () => import('@/views/auth/LoginView.vue'),
    },
    {
      path: '/signup',
      redirect: '/login?tab=signup',
    },

    // Dashboard
    {
      path: '/dashboard',
      component: () => import('@/views/dashboard/DashboardView.vue'),
    },

    // Past Exam (기출문제)
    {
      path: '/past-exam',
      component: () => import('@/views/past-exam/PastExamView.vue'),
    },
    {
      path: '/past-exam/select',
      component: () => import('@/views/past-exam/SelectView.vue'),
    },
    {
      path: '/past-exam/exam-mode',
      component: () => import('@/views/past-exam/ExamModeView.vue'),
    },
    {
      path: '/past-exam/exam-mode/select',
      component: () => import('@/views/past-exam/ExamSelectView.vue'),
    },
    {
      path: '/past-exam/exam-mode/result',
      component: () => import('@/views/past-exam/ExamResultView.vue'),
    },

    // Practice (연습문제)
    {
      path: '/practice',
      component: () => import('@/views/practice/PracticeView.vue'),
    },
    {
      path: '/practice/select',
      component: () => import('@/views/practice/SelectView.vue'),
    },
    {
      path: '/practice/exam-mode',
      component: () => import('@/views/practice/ExamModeView.vue'),
    },
    {
      path: '/practice/exam-mode/result',
      component: () => import('@/views/practice/ExamResultView.vue'),
    },

    // Quiz (문제풀기)
    {
      path: '/quiz',
      component: () => import('@/views/quiz/QuizView.vue'),
    },
    {
      path: '/quiz/recommend',
      component: () => import('@/views/quiz/RecommendView.vue'),
    },
    {
      path: '/quiz/feedback',
      component: () => import('@/views/quiz/FeedbackView.vue'),
    },
    {
      path: '/quiz/result',
      component: () => import('@/views/quiz/ResultView.vue'),
    },
    {
      path: '/quiz/result/explain',
      component: () => import('@/views/quiz/ExplainView.vue'),
    },

    // My Page
    {
      path: '/mypage',
      component: () => import('@/views/mypage/MyPageView.vue'),
    },
  ],
})

export default router
