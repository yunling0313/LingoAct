import { usePresenterLocale } from './presenterI18n'
import { japaneseWorkspace } from './japaneseLocales'

const zh = {
  activities: '開始活動', current: '目前活動', history: '課堂紀錄',
  choose: '5C 溝通模式活動',
  interpersonal: '人際溝通', interpretive: '理解詮釋', presentational: '表達演示',
  interpersonalSub: 'Interpersonal', interpretiveSub: 'Interpretive', presentationalSub: 'Presentational',
  modeAll: '5C 三模式',
  tools: '課堂工具', wrap: '收尾與回顧',
  orDispatch: '或者：', fromImage: '用一張圖片', noBackdrop: '不用底圖',
  interpersonalHint: '雙向即時互動、對話交流與意義協商（5C Interpersonal）',
  interpretiveHint: '透過聽、讀、看理解語音、文本與脈絡（5C Interpretive）',
  presentationalHint: '以口頭、書面或視覺方式組織並向聽眾發表（5C Presentational）',
  currentEmpty: '還沒有活動。選一個 5C 溝通活動，讓學生開始。',
  historyEmpty: '完成的活動會留在這裡，方便回看學生的表達。',
  openControls: '開啟教學面板', hideControls: '收合教學面板',
  showJoin: '顯示加入 QR Code', next: '開始下一個活動',
  timing: '時間設定（選填）', source: '這份教材要怎麼練習？',
  responses: '查看回答', classroom: '教室',
} as const
const en: Record<keyof typeof zh, string> = {
  activities: 'Activities', current: 'Current', history: 'History',
  choose: '5C Communication modes',
  interpersonal: 'Interpersonal', interpretive: 'Interpretive', presentational: 'Presentational',
  interpersonalSub: 'Two-way', interpretiveSub: 'Listen · Read', presentationalSub: 'Speak · Write',
  modeAll: 'All 3 modes',
  tools: 'Class tools', wrap: 'Wrap-up',
  orDispatch: 'Or:', fromImage: 'Use an image', noBackdrop: 'Use a blank canvas',
  interpersonalHint: 'Spontaneous two-way exchange, dialogue, and negotiation of meaning',
  interpretiveHint: 'Understand and interpret spoken, written, and visual texts',
  presentationalHint: 'Create and present spoken, written, or visual messages to an audience',
  currentEmpty: 'Choose a 5C communication activity to get started.', historyEmpty: 'Earlier activities and student responses will appear here.',
  openControls: 'Open teaching panel', hideControls: 'Collapse teaching panel', showJoin: 'Show join QR code',
  next: 'Next activity', timing: 'Time limits (optional)', source: 'Choose an activity',
  responses: 'View responses', classroom: 'Classroom',
}
const cn: Record<keyof typeof zh, string> = {
  activities: '开始活动', current: '当前活动', history: '课堂记录',
  choose: '5C 沟通模式活动',
  interpersonal: '人际沟通', interpretive: '理解诠释', presentational: '表达演示',
  interpersonalSub: 'Interpersonal', interpretiveSub: 'Interpretive', presentationalSub: 'Presentational',
  modeAll: '5C 三模式',
  tools: '课堂工具', wrap: '总结与回顾', orDispatch: '或者：', fromImage: '使用图片', noBackdrop: '使用空白画布',
  interpersonalHint: '双向即时互动、对话交流与意义协商（5C Interpersonal）',
  interpretiveHint: '通过听、读、看理解语音、文本与语境（5C Interpretive）',
  presentationalHint: '以口头、书面或视觉方式组织并向听众发表（5C Presentational）',
  currentEmpty: '还没有活动。请选择一项 5C 沟通练习，让学生开始。', historyEmpty: '已完成的活动保存在这里，方便回顾学生的回答。',
  openControls: '打开教学面板', hideControls: '收起教学面板', showJoin: '显示加入课堂的二维码',
  next: '开始下一个活动', timing: '时间设置（选填）', source: '想用这份材料练习什么？', responses: '查看回答', classroom: '教室',
}

export function useWorkspaceText() {
  const locale = usePresenterLocale()
  return workspaceText(locale)
}

export function workspaceText(locale: string): Record<keyof typeof zh, string> { return locale === 'ja' ? japaneseWorkspace as Record<keyof typeof zh, string> : locale === 'zh-CN' ? cn : locale === 'zh-TW' ? zh : en }
