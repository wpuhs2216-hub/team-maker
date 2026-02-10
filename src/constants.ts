import type { TeamColor } from './types'

/** メンバー数の制限 */
export const MIN_MEMBERS = 2
export const MAX_MEMBERS = 30

/** 名前の最大文字数 */
export const MAX_NAME_LENGTH = 10

/** チーム数の範囲 */
export const MIN_TEAMS = 2
export const MAX_TEAMS = 6

/** シャッフルアニメーション時間（ミリ秒） */
export const SHUFFLE_DURATION = 1500

/** localStorageキー */
export const STORAGE_KEY = 'team-maker-members'

/** チームごとのカラー設定（紫、青、緑、オレンジ、ピンク、黄色） */
export const TEAM_COLORS: TeamColor[] = [
  { gradient: 'from-purple-600 to-purple-400', border: 'border-purple-500', badge: 'bg-purple-600' },
  { gradient: 'from-blue-600 to-blue-400', border: 'border-blue-500', badge: 'bg-blue-600' },
  { gradient: 'from-green-600 to-green-400', border: 'border-green-500', badge: 'bg-green-600' },
  { gradient: 'from-orange-600 to-orange-400', border: 'border-orange-500', badge: 'bg-orange-600' },
  { gradient: 'from-pink-600 to-pink-400', border: 'border-pink-500', badge: 'bg-pink-600' },
  { gradient: 'from-yellow-600 to-yellow-400', border: 'border-yellow-500', badge: 'bg-yellow-600' },
]

/** イカサマ対象の名前 */
export const RIGGED_LEADER = 'えぐしゅぎ'
export const RIGGED_SAME_TEAM = 'あまつき'
export const RIGGED_DIFF_TEAM = 'おおふぐり'
