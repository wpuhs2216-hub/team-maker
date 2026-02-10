import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserPlus, X, Users, ArrowRight } from 'lucide-react'
import { MAX_NAME_LENGTH, MIN_MEMBERS } from '../constants'

interface Props {
  members: string[]
  onAdd: (name: string) => string | null
  onRemove: (name: string) => void
  onNext: () => void
}

/** メンバー入力画面 */
export default function MemberInput({ members, onAdd, onRemove, onNext }: Props) {
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleAdd = () => {
    const err = onAdd(name)
    if (err) {
      setError(err)
    } else {
      setName('')
      setError(null)
    }
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  const canProceed = members.length >= MIN_MEMBERS

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto px-4">
      {/* ヘッダー */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Users className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
          <h1 className="text-2xl font-bold">チーム分け</h1>
        </div>
        <p style={{ color: 'var(--color-text-muted)' }} className="text-sm">
          メンバーの名前を追加してください
        </p>
      </div>

      {/* 入力フォーム */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            setError(null)
          }}
          onKeyDown={handleKeyDown}
          maxLength={MAX_NAME_LENGTH}
          placeholder="名前を入力..."
          className="flex-1 px-4 py-3 rounded-xl text-base outline-none transition-all"
          style={{
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            border: '1px solid #333',
          }}
          autoFocus
        />
        <button
          onClick={handleAdd}
          className="px-4 py-3 rounded-xl font-semibold transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
          style={{ background: 'var(--color-primary)', color: '#fff' }}
        >
          <UserPlus className="w-5 h-5" />
        </button>
      </div>

      {/* エラーメッセージ */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-sm"
            style={{ color: 'var(--color-danger)' }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* メンバーリスト */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>
          メンバー ({members.length}人)
        </p>
        <div className="flex flex-col gap-2 max-h-[40vh] overflow-y-auto">
          <AnimatePresence>
            {members.map((member) => (
              <motion.div
                key={member}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center justify-between px-4 py-3 rounded-xl"
                style={{ background: 'var(--color-surface)' }}
              >
                <span className="text-base">{member}</span>
                <button
                  onClick={() => onRemove(member)}
                  className="p-1 rounded-lg transition-all hover:opacity-80 active:scale-90 cursor-pointer"
                  style={{ color: 'var(--color-danger)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* 次へボタン */}
      <button
        onClick={onNext}
        disabled={!canProceed}
        className="w-full py-3 rounded-xl font-semibold text-base transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        style={{ background: canProceed ? 'var(--color-primary)' : '#333', color: '#fff' }}
      >
        チーム設定へ
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}
