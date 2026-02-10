import { motion } from 'framer-motion'
import { ArrowLeft, Shuffle, Settings } from 'lucide-react'
import { MIN_TEAMS, MAX_TEAMS } from '../constants'

interface Props {
  memberCount: number
  teamCount: number
  onTeamCountChange: (count: number) => void
  onShuffle: () => void
  onBack: () => void
}

/** チーム数設定画面 */
export default function TeamSettings({
  memberCount,
  teamCount,
  onTeamCountChange,
  onShuffle,
  onBack,
}: Props) {
  // メンバー数に応じたチーム数上限（メンバー数を超えるチーム数は不可）
  const maxTeams = Math.min(MAX_TEAMS, memberCount)

  return (
    <div className="flex flex-col gap-8 w-full max-w-md mx-auto px-4">
      {/* ヘッダー */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Settings className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold">チーム設定</h1>
        </div>
        <p style={{ color: 'var(--color-text-muted)' }} className="text-sm">
          {memberCount}人のメンバーを分けます
        </p>
      </div>

      {/* チーム数選択 */}
      <div className="flex flex-col gap-4">
        <p className="text-base font-semibold text-center">チーム数を選択</p>
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: MAX_TEAMS - MIN_TEAMS + 1 }, (_, i) => i + MIN_TEAMS).map(
            (num) => {
              const disabled = num > maxTeams
              const selected = num === teamCount
              return (
                <motion.button
                  key={num}
                  whileTap={disabled ? {} : { scale: 0.9 }}
                  onClick={() => !disabled && onTeamCountChange(num)}
                  disabled={disabled}
                  className="py-4 rounded-xl text-xl font-bold transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{
                    background: selected ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: selected ? '#fff' : 'var(--color-text)',
                    border: selected ? '2px solid var(--color-primary)' : '2px solid transparent',
                  }}
                >
                  {num}
                </motion.button>
              )
            },
          )}
        </div>
        <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          1チームあたり約{Math.floor(memberCount / teamCount)}〜{Math.ceil(memberCount / teamCount)}人
        </p>
      </div>

      {/* ボタン群 */}
      <div className="flex flex-col gap-3">
        <button
          onClick={onShuffle}
          className="w-full py-3 rounded-xl font-semibold text-base transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: 'var(--color-primary)', color: '#fff' }}
        >
          <Shuffle className="w-5 h-5" />
          シャッフル！
        </button>
        <button
          onClick={onBack}
          className="w-full py-3 rounded-xl font-semibold text-base transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: 'var(--color-surface)', color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft className="w-5 h-5" />
          戻る
        </button>
      </div>
    </div>
  )
}
