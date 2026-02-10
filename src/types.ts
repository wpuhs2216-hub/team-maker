/** アプリの画面状態 */
export type Screen = 'input' | 'settings' | 'shuffling' | 'result'

/** チーム分け結果の1チーム分 */
export interface Team {
  index: number
  members: string[]
}

/** チームカラー定義 */
export interface TeamColor {
  gradient: string
  border: string
  badge: string
}
