import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { invitationSchema } from '@/lib/validations'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, generation, position } = invitationSchema.parse(body)

    // 招待トークンを生成
    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7日間有効

    // 招待を作成
    const invitation = await prisma.invitation.create({
      data: {
        email,
        name,
        generation,
        position,
        token,
        expiresAt,
      },
    })

    // TODO: ここでメール送信機能を実装
    // 招待メールを送信（実装は後で）

    return NextResponse.json({ 
      message: '招待を送信しました',
      invitationId: invitation.id 
    })
  } catch (error) {
    console.error('Invitation creation error:', error)
    return NextResponse.json(
      { error: '招待の作成に失敗しました' },
      { status: 500 }
    )
  }
}
