import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Screen, Team } from './types'
import { MIN_TEAMS } from './constants'
import { useMembers } from './useMembers'
import { assignTeams } from './shuffle'
import MemberInput from './components/MemberInput'
import TeamSettings from './components/TeamSettings'
import ShuffleAnimation from './components/ShuffleAnimation'
import TeamResult from './components/TeamResult'

/** 画面遷移アニメーションのバリアント */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export default function App() {
  const { members, addMember, removeMember, clearMembers } = useMembers()
  const [screen, setScreen] = useState<Screen>('input')
  const [teamCount, setTeamCount] = useState(MIN_TEAMS)
  const [teams, setTeams] = useState<Team[]>([])

  /** シャッフル実行 */
  const handleShuffle = useCallback(() => {
    setScreen('shuffling')
  }, [])

  /** シャッフルアニメーション完了後にチーム分け実行 */
  const handleShuffleComplete = useCallback(() => {
    const result = assignTeams(members, teamCount)
    setTeams(result)
    setScreen('result')
  }, [members, teamCount])

  /** もう一度シャッフル（メンバーはそのまま） */
  const handleReshuffle = useCallback(() => {
    setScreen('shuffling')
  }, [])

  /** 最初からやり直す */
  const handleReset = useCallback(() => {
    clearMembers()
    setTeamCount(MIN_TEAMS)
    setTeams([])
    setScreen('input')
  }, [clearMembers])

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center py-8">
      <AnimatePresence mode="wait">
        {screen === 'input' && (
          <motion.div
            key="input"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <MemberInput
              members={members}
              onAdd={addMember}
              onRemove={removeMember}
              onNext={() => setScreen('settings')}
            />
          </motion.div>
        )}

        {screen === 'settings' && (
          <motion.div
            key="settings"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <TeamSettings
              memberCount={members.length}
              teamCount={teamCount}
              onTeamCountChange={setTeamCount}
              onShuffle={handleShuffle}
              onBack={() => setScreen('input')}
            />
          </motion.div>
        )}

        {screen === 'shuffling' && (
          <motion.div
            key="shuffling"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <ShuffleAnimation members={members} onComplete={handleShuffleComplete} />
          </motion.div>
        )}

        {screen === 'result' && (
          <motion.div
            key="result"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <TeamResult teams={teams} onReshuffle={handleReshuffle} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
