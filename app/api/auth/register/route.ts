import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { userSchema } from '@/lib/validations'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, password } = body

    if (!token || !password) {
      return NextResponse.json(
        { error: 'トークンとパスワードが必要です' },
        { status: 400 }
      )
    }

    // 招待を検証
    const invitation = await prisma.invitation.findUnique({
      where: { token },
    })

    if (!invitation) {
      return NextResponse.json(
        { error: '無効な招待トークンです' },
        { status: 400 }
      )
    }

    if (invitation.used) {
      return NextResponse.json(
        { error: 'この招待は既に使用されています' },
        { status: 400 }
      )
    }

    if (invitation.expiresAt < new Date()) {
      return NextResponse.json(
        { error: '招待の有効期限が切れています' },
        { status: 400 }
      )
    }

    // パスワードをハッシュ化
    const hashedPassword = await bcrypt.hash(password, 12)

    // ユーザーを作成
    const user = await prisma.user.create({
      data: {
        email: invitation.email,
        password: hashedPassword,
        name: invitation.name,
        generation: invitation.generation,
        position: invitation.position,
      },
    })

    // 招待を使用済みにマーク
    await prisma.invitation.update({
      where: { id: invitation.id },
      data: { used: true },
    })

    return NextResponse.json({ 
      message: 'アカウントが作成されました',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        generation: user.generation,
        position: user.position,
      }
    })
  } catch (error) {
    console.error('User registration error:', error)
    return NextResponse.json(
      { error: 'アカウントの作成に失敗しました' },
      { status: 500 }
    )
  }
}
