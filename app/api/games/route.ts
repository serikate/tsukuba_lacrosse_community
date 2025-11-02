import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions'
import { prisma } from '@/lib/prisma'
import { gameSchema } from '@/lib/validations'

export async function GET() {
  try {
    const games = await prisma.game.findMany({
      orderBy: {
        date: 'asc',
      },
    })

    return NextResponse.json(games)
  } catch (error) {
    console.error('Failed to fetch games:', error)
    return NextResponse.json(
      { error: '試合情報の取得に失敗しました' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: '認証が必要です' },
        { status: 401 }
      )
    }

    // TODO: 管理者権限のチェックを追加
    const body = await request.json()
    const validation = gameSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 }
      )
    }

    const game = await prisma.game.create({
      data: validation.data,
    })

    return NextResponse.json(game)
  } catch (error) {
    console.error('Failed to create game:', error)
    return NextResponse.json(
      { error: '試合情報の作成に失敗しました' },
      { status: 500 }
    )
  }
}
