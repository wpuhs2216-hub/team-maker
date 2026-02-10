import type { Team } from './types'
import {
  RIGGED_LEADER,
  RIGGED_SAME_TEAM,
  RIGGED_DIFF_TEAM,
} from './constants'

/**
 * Fisher-Yatesシャッフルで配列をランダムに並び替える（破壊的）
 */
function fisherYatesShuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j]!, arr[i]!]
  }
  return arr
}

/**
 * メンバーをチームに均等分配する
 * イカサマロジック込み
 */
export function assignTeams(members: string[], teamCount: number): Team[] {
  // チーム配列を初期化
  const teams: Team[] = Array.from({ length: teamCount }, (_, i) => ({
    index: i,
    members: [],
  }))

  // イカサマ対象を抽出
  const hasLeader = members.includes(RIGGED_LEADER)
  const hasSameTeam = members.includes(RIGGED_SAME_TEAM)
  const hasDiffTeam = members.includes(RIGGED_DIFF_TEAM)

  // イカサマ対象以外のメンバーを取得
  const riggedNames = [RIGGED_LEADER, RIGGED_SAME_TEAM, RIGGED_DIFF_TEAM]
  const normalMembers = members.filter((m) => !riggedNames.includes(m))

  // 通常メンバーをシャッフル
  fisherYatesShuffle(normalMembers)

  // イカサマ配置: えぐしゅぎは常にチーム1のリーダー位置（先頭）
  if (hasLeader) {
    teams[0]!.members.push(RIGGED_LEADER)
  }

  // イカサマ配置: あまつきはえぐしゅぎと同じチーム
  if (hasSameTeam) {
    if (hasLeader) {
      teams[0]!.members.push(RIGGED_SAME_TEAM)
    } else {
      // えぐしゅぎがいない場合は通常メンバーとして扱う
      normalMembers.push(RIGGED_SAME_TEAM)
      fisherYatesShuffle(normalMembers)
    }
  }

  // イカサマ配置: おおふぐりはえぐしゅぎとは別チーム
  if (hasDiffTeam) {
    if (hasLeader && teamCount >= 2) {
      // チーム2（インデックス1）に配置
      teams[1]!.members.push(RIGGED_DIFF_TEAM)
    } else {
      // えぐしゅぎがいない場合は通常メンバーとして扱う
      normalMembers.push(RIGGED_DIFF_TEAM)
      fisherYatesShuffle(normalMembers)
    }
  }

  // 通常メンバーを均等分配（人数が少ないチームから順に配置）
  for (const member of normalMembers) {
    // 現在最も人数が少ないチームを探す
    let minTeam = teams[0]!
    for (const team of teams) {
      if (team.members.length < minTeam.members.length) {
        minTeam = team
      }
    }
    minTeam.members.push(member)
  }

  return teams
}
