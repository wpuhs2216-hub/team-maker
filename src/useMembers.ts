import { useState, useEffect, useCallback } from 'react'
import { STORAGE_KEY, MAX_MEMBERS, MAX_NAME_LENGTH } from './constants'

/**
 * メンバーリストの管理フック
 * localStorageとの同期を含む
 */
export function useMembers() {
  const [members, setMembers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.every((v) => typeof v === 'string')) {
          return parsed as string[]
        }
      }
    } catch {
      // パースエラー時は空配列
    }
    return []
  })

  // localStorageに保存
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members))
  }, [members])

  /** メンバーを追加（バリデーション付き） */
  const addMember = useCallback(
    (name: string): string | null => {
      const trimmed = name.trim()
      if (!trimmed) return '名前を入力してください'
      if (trimmed.length > MAX_NAME_LENGTH) return `名前は${MAX_NAME_LENGTH}文字以内で入力してください`
      if (members.includes(trimmed)) return 'この名前は既に追加されています'
      if (members.length >= MAX_MEMBERS) return `メンバーは最大${MAX_MEMBERS}人までです`

      setMembers((prev) => [...prev, trimmed])
      return null
    },
    [members],
  )

  /** メンバーを削除 */
  const removeMember = useCallback((name: string) => {
    setMembers((prev) => prev.filter((m) => m !== name))
  }, [])

  /** 全メンバーをクリア */
  const clearMembers = useCallback(() => {
    setMembers([])
  }, [])

  return { members, addMember, removeMember, clearMembers }
}
