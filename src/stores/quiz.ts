import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Choice {
  id: number
  text: string
}

export interface Question {
  id: number
  type: string
  area: string
  text: string
  question: string
  hasAudio: boolean
  choices: Choice[]
  correctIndex: number
}

// Mock questions for demo
export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    type: '어휘·문법',
    area: '읽기',
    text: '다음 ( )에 들어갈 가장 알맞은 것을 고르십시오.\n\n저는 매일 아침 7시에 ( ).',
    question: '( )에 들어갈 가장 알맞은 것은?',
    hasAudio: false,
    choices: [
      { id: 1, text: '일어납니다' },
      { id: 2, text: '먹습니다' },
      { id: 3, text: '갑니다' },
      { id: 4, text: '잡니다' },
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    type: '내용 이해',
    area: '읽기',
    text: '다음 글을 읽고 물음에 답하십시오.\n\n한국에서는 봄에 벚꽃이 핍니다. 많은 사람들이 공원에 가서 벚꽃을 봅니다. 가족이나 친구와 함께 음식을 먹으며 꽃구경을 합니다. 이것을 "꽃놀이"라고 합니다.',
    question: '"꽃놀이"는 무엇입니까?',
    hasAudio: false,
    choices: [
      { id: 1, text: '공원에서 운동하는 것' },
      { id: 2, text: '꽃을 보며 즐기는 것' },
      { id: 3, text: '음식을 만드는 것' },
      { id: 4, text: '친구를 만나는 것' },
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    type: '주제 파악',
    area: '읽기',
    text: '다음 글의 주제로 가장 알맞은 것을 고르십시오.\n\n요즘 많은 사람들이 건강을 위해 운동을 합니다. 그런데 너무 많이 운동하면 오히려 몸이 아플 수 있습니다. 자신의 몸 상태에 맞게 적당히 운동하는 것이 중요합니다.',
    question: '이 글의 주제로 가장 알맞은 것은?',
    hasAudio: false,
    choices: [
      { id: 1, text: '운동을 많이 해야 건강하다.' },
      { id: 2, text: '적당한 운동이 중요하다.' },
      { id: 3, text: '아프면 운동을 하지 말아야 한다.' },
      { id: 4, text: '건강한 사람은 운동이 필요 없다.' },
    ],
    correctIndex: 1,
  },
]

export type AnswerResult = 'correct' | 'wrong' | 'skipped'

export const useQuizStore = defineStore('quiz', () => {
  const questions = ref<Question[]>([...MOCK_QUESTIONS])
  const currentQuestion = ref(1)
  const totalQuestions = computed(() => questions.value.length)
  const answers = ref<Record<number, number | null>>({})
  const feedbackSeen = ref<Record<number, boolean>>({})

  const correctCount = computed(
    () =>
      Object.entries(answers.value).filter(([qIdx, choiceId]) => {
        if (choiceId === null) return false
        const q = questions.value[parseInt(qIdx) - 1]
        return q && choiceId === q.correctIndex + 1
      }).length,
  )

  const wrongCount = computed(
    () =>
      Object.entries(answers.value).filter(([qIdx, choiceId]) => {
        if (choiceId === null) return false
        const q = questions.value[parseInt(qIdx) - 1]
        return q && choiceId !== q.correctIndex + 1
      }).length,
  )

  const skippedCount = computed(
    () => totalQuestions.value - Object.keys(answers.value).length,
  )

  const accuracy = computed(() => {
    if (totalQuestions.value === 0) return 0
    return Math.round((correctCount.value / totalQuestions.value) * 100)
  })

  function getResult(questionNum: number): AnswerResult {
    const choiceId = answers.value[questionNum]
    if (choiceId == null) return 'skipped'
    const q = questions.value[questionNum - 1]
    if (!q) return 'skipped'
    return choiceId === q.correctIndex + 1 ? 'correct' : 'wrong'
  }

  function setAnswer(questionNum: number, choiceId: number) {
    answers.value[questionNum] = choiceId
  }

  function markFeedbackSeen(questionNum: number) {
    feedbackSeen.value[questionNum] = true
  }

  function reset() {
    currentQuestion.value = 1
    answers.value = {}
    feedbackSeen.value = {}
    questions.value = [...MOCK_QUESTIONS]
  }

  return {
    questions,
    currentQuestion,
    totalQuestions,
    answers,
    feedbackSeen,
    correctCount,
    wrongCount,
    skippedCount,
    accuracy,
    getResult,
    setAnswer,
    markFeedbackSeen,
    reset,
  }
})
