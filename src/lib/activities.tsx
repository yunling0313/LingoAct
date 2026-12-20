import {
  ArrowsLeftRight, BookOpen, Camera, Cards, ChatCircleText, Headphones, Image,
  ListNumbers, Microphone, Notepad, Pen, PencilLine, SortAscending,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import type { PresenterMessageKey } from './presenterI18n'

// ACTFL 5C Communication organizes language tasks by communicative purpose rather
// than isolating listening, speaking, reading, and writing — most classroom
// activities integrate multiple skills within one mode of communication.
export type SkillTab = 'interpersonal' | 'interpretive' | 'presentational'
export type CommunicationMode = SkillTab
export const SKILL_TABS: SkillTab[] = ['interpersonal', 'interpretive', 'presentational']
export const COMMUNICATION_MODES = SKILL_TABS

export type ActivityId =
  | 'listeningStudio' | 'flashcards' | 'pronunciation' | 'oralResponse'
  | 'pictureTalk' | 'photoTask' | 'ordering' | 'matching' | 'reading'
  | 'storyOrdering' | 'sentenceWall' | 'writingCoach' | 'drawing'

export type ActivityFocusText = {
  zh: string
  cn: string
  en: string
  ja: string
}

// Each activity declares one primary ('core') 5C mode and at most one secondary
// ('also') mode when teachers regularly run it in both ways (for example,
// Listening Studio as interpretive comprehension or interpersonal dialogue).
// Sorting 'core' before 'also' keeps each tab anchored on its primary purpose.
export type Activity = {
  id: ActivityId
  label: PresenterMessageKey
  Icon: Icon
  skills: Partial<Record<SkillTab, 'core' | 'also'>>
  focus: ActivityFocusText
}

export const ACTIVITIES: Activity[] = [
  {
    id: 'oralResponse', label: 'typeOralResponse', Icon: ChatCircleText,
    skills: { interpersonal: 'core', presentational: 'also' },
    focus: { zh: '即時口語對話・互動回應', cn: '即时口语对话・互动回应', en: 'Spontaneous speaking & dialogue', ja: '対話応答・スピーキング' },
  },
  {
    id: 'sentenceWall', label: 'sentenceWall', Icon: Notepad,
    skills: { interpersonal: 'core', presentational: 'also' },
    focus: { zh: '即時造句交流・共創牆面', cn: '即时造句交流・共创墙面', en: 'Live sentence exchange wall', ja: 'リアルタイム文づくり交流' },
  },
  {
    id: 'listeningStudio', label: 'listeningStudio', Icon: Headphones,
    skills: { interpretive: 'core', interpersonal: 'also' },
    focus: { zh: '聽力理解・對話跟讀', cn: '听力理解・对话跟读', en: 'Listening input & dialogue', ja: 'リスニング理解・対話練習' },
  },
  {
    id: 'reading', label: 'readingActivity', Icon: BookOpen,
    skills: { interpretive: 'core' },
    focus: { zh: '文本理解・閱讀詮釋', cn: '文本理解・阅读诠释', en: 'Reading comprehension & analysis', ja: '読解・テキスト解釈' },
  },
  {
    id: 'flashcards', label: 'flashcards', Icon: Cards,
    skills: { interpretive: 'core' },
    focus: { zh: '字詞辨識・音義理解', cn: '字词辨识・音义理解', en: 'Vocabulary recognition & audio', ja: '語彙認識・意味理解' },
  },
  {
    id: 'ordering', label: 'typeOrdering', Icon: ListNumbers,
    skills: { interpretive: 'core' },
    focus: { zh: '句構語序・篇章理解', cn: '句构语序・篇章理解', en: 'Sentence & discourse structure', ja: '語順・文構造の理解' },
  },
  {
    id: 'matching', label: 'typeMatching', Icon: ArrowsLeftRight,
    skills: { interpretive: 'core' },
    focus: { zh: '語意配對・概念連結', cn: '语意配对・概念连结', en: 'Meaning & concept matching', ja: '意味・概念のマッチング' },
  },
  {
    id: 'pictureTalk', label: 'pictureTalk', Icon: Image,
    skills: { presentational: 'core', interpersonal: 'also' },
    focus: { zh: '看圖敘事・口筆表達', cn: '看图叙事・口笔表达', en: 'Visual storytelling & narration', ja: '絵を見て語る・描写発表' },
  },
  {
    id: 'writingCoach', label: 'writingCoach', Icon: PencilLine,
    skills: { presentational: 'core' },
    focus: { zh: '鷹架寫作・篇章發表', cn: '支架写作・篇章发表', en: 'Scaffolded essay composition', ja: '構成支援・文章作成' },
  },
  {
    id: 'pronunciation', label: 'typePronunciation', Icon: Microphone,
    skills: { presentational: 'core', interpretive: 'also' },
    focus: { zh: '朗讀演示・語音表現', cn: '朗读演示・语音表现', en: 'Read-aloud oral presentation', ja: '音読発表・発音練習' },
  },
  {
    id: 'photoTask', label: 'photoTask', Icon: Camera,
    skills: { presentational: 'core', interpersonal: 'also' },
    focus: { zh: '實境取材・圖文口述分享', cn: '实境取材・图文口述分享', en: 'Real-world photo description', ja: '写真撮影・口頭／記述発表' },
  },
  {
    id: 'storyOrdering', label: 'storyOrdering', Icon: SortAscending,
    skills: { presentational: 'core', interpretive: 'also' },
    focus: { zh: '故事編排・連貫寫作', cn: '故事编排・连贯写作', en: 'Story sequencing & writing', ja: '物語構成・ストーリー作文' },
  },
  {
    id: 'drawing', label: 'typeDrawing', Icon: Pen,
    skills: { presentational: 'core' },
    focus: { zh: '手寫書面・視覺呈現', cn: '手写书面・视觉呈现', en: 'Handwriting & visual output', ja: '手書き・視覚的表現' },
  },
]

// Classroom quick-dispatch tools mapped to their primary 5C communication role
// so every button on the control panel shows how it supports the three modes.
export const TOOL_MODE_MAP: Record<'captureQuestion' | 'textDispatch' | 'wordCloud' | 'fileTransfer', SkillTab | 'all'> = {
  captureQuestion: 'all',
  textDispatch: 'interpretive',
  wordCloud: 'interpersonal',
  fileTransfer: 'interpretive',
}

export function activityModes(activity: Activity): SkillTab[] {
  return SKILL_TABS
    .filter((mode) => Boolean(activity.skills[mode]))
    .sort((a, b) => (activity.skills[a] === activity.skills[b] ? 0 : activity.skills[a] === 'core' ? -1 : 1))
}

export function activityFocusText(activity: Activity, locale: string): string {
  if (locale === 'ja') return activity.focus.ja
  if (locale === 'zh-CN') return activity.focus.cn
  if (locale === 'zh-TW') return activity.focus.zh
  return activity.focus.en
}

// An edition may narrow and reorder a tab; most do not, and then the shared
// table's own order stands — core before also, so a tab opens on what it is
// actually for.
export function activitiesFor(tab: SkillTab, order?: ActivityId[]) {
  const inTab = ACTIVITIES.filter((activity) => activity.skills[tab])
  if (order) {
    return order
      .map((id) => inTab.find((activity) => activity.id === id))
      .filter((activity): activity is Activity => Boolean(activity))
  }
  return inTab.sort((a, b) => (a.skills[tab] === b.skills[tab] ? 0 : a.skills[tab] === 'core' ? -1 : 1))
}
