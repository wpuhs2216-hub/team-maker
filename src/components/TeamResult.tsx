import { motion } from 'framer-motion'
import { RefreshCw, RotateCcw, Crown } from 'lucide-react'
import type { Team } from '../types'
import { TEAM_COLORS } from '../constants'

interface Props {
  teams: Team[]
  onReshuffle: () => void
  onReset: () => void
}

/** チーム分け結果画面 */
export default function TeamResult({ teams, onReshuffle, onReset }: Props) {
  return (
    <div className="flex flex-col gap-6 w-full max-w-lg mx-auto px-4">
      {/* ヘッダー */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-2xl font-bold mb-1">チーム分け結果</h1>
        <p style={{ color: 'var(--color-text-muted)' }} className="text-sm">
          {teams.length}チームに分かれました
        </p>
      </motion.div>

      {/* チームカード */}
      <div className="flex flex-col gap-4">
        {teams.map((team, teamIdx) => {
          const color = TEAM_COLORS[teamIdx % TEAM_COLORS.length]!
          return (
            <motion.div
              key={team.index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: teamIdx * 0.15, duration: 0.4 }}
              className={`rounded-2xl p-4 ${color.border} border`}
              style={{ background: 'var(--color-surface)' }}
            >
              {/* チーム名バッジ */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`${color.badge} px-3 py-1 rounded-full text-sm font-bold text-white`}
                >
                  チーム {team.index + 1}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {team.members.length}人
                </span>
              </div>

              {/* メンバー一覧 */}
              <div className="flex flex-wrap gap-2">
                {team.members.map((member, memberIdx) => (
                  <motion.div
                    key={member}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: teamIdx * 0.15 + memberIdx * 0.08,
                      duration: 0.3,
                    }}
                    className={`flex items-center gap-1.5 bg-gradient-to-r ${color.gradient} px-3 py-1.5 rounded-lg text-sm font-semibold text-white`}
                  >
                    {/* リーダー位置（先頭）にはクラウンアイコン */}
                    {memberIdx === 0 && <Crown className="w-3.5 h-3.5" />}
                    {member}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* ボタン群 */}
      <div className="flex flex-col gap-3 mt-2">
        <button
          onClick={onReshuffle}
          className="w-full py-3 rounded-xl font-semibold text-base transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: 'var(--color-primary)', color: '#fff' }}
        >
          <RefreshCw className="w-5 h-5" />
          もう一度シャッフル
        </button>
        <button
          onClick={onReset}
          className="w-full py-3 rounded-xl font-semibold text-base transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: 'var(--color-surface)', color: 'var(--color-text-muted)' }}
        >
          <RotateCcw className="w-5 h-5" />
          最初からやり直す
        </button>
      </div>
    </div>
  )
}
