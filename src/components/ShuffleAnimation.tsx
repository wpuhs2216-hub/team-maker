import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { SHUFFLE_DURATION } from '../constants'

interface Props {
  members: string[]
  onComplete: () => void
}

/** シャッフルアニメーション画面 */
export default function ShuffleAnimation({ members, onComplete }: Props) {
  useEffect(() => {
    const timer = setTimeout(onComplete, SHUFFLE_DURATION)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="flex flex-col items-center justify-center gap-8 w-full max-w-md mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold"
        style={{ color: 'var(--color-primary)' }}
      >
        シャッフル中...
      </motion.h2>

      {/* カードがシャッフルされる演出 */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {members.slice(0, 8).map((member, i) => (
          <motion.div
            key={member}
            className="absolute px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: 'var(--color-surface)', border: '1px solid #333' }}
            initial={{
              x: 0,
              y: 0,
              rotate: 0,
              opacity: 0.8,
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 120, 0],
              y: [0, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 120, 0],
              rotate: [0, (Math.random() - 0.5) * 360, (Math.random() - 0.5) * 180, 0],
              opacity: [0.8, 1, 1, 0.5],
            }}
            transition={{
              duration: SHUFFLE_DURATION / 1000,
              ease: 'easeInOut',
              times: [0, 0.3, 0.7, 1],
              delay: i * 0.05,
            }}
          >
            {member}
          </motion.div>
        ))}
      </div>

      {/* ローディングバー */}
      <div className="w-full max-w-xs h-1.5 rounded-full overflow-hidden" style={{ background: '#333' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'var(--color-primary)' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: SHUFFLE_DURATION / 1000, ease: 'linear' }}
        />
      </div>
    </div>
  )
}
