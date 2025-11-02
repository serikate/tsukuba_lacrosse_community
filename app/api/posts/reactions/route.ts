import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    // 認証機能を一時的に無効化（モックユーザーを使用）
    const { postId, type } = await request.json()

    if (!postId || !type) {
      return NextResponse.json(
        { error: '投稿IDとリアクションタイプが必要です' },
        { status: 400 }
      )
    }

    // モックユーザーID
    const userId = '1'

    // 既存のリアクションをチェック
    const existingReaction = await prisma.reaction.findUnique({
      where: {
        userId_postId: {
          userId: userId,
          postId: postId,
        },
      },
    })

    if (existingReaction) {
      if (existingReaction.type === type) {
        // 同じリアクションの場合は削除
        await prisma.reaction.delete({
          where: {
            id: existingReaction.id,
          },
        })
      } else {
        // 異なるリアクションの場合は更新
        await prisma.reaction.update({
          where: {
            id: existingReaction.id,
          },
          data: {
            type: type,
          },
        })
      }
    } else {
      // 新しいリアクションを作成
      await prisma.reaction.create({
        data: {
          type: type,
          userId: userId,
          postId: postId,
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to handle reaction:', error)
    return NextResponse.json(
      { error: 'リアクションの処理に失敗しました' },
      { status: 500 }
    )
  }
}
