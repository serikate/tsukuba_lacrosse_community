import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { postSchema } from '@/lib/validations'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            name: true,
            generation: true,
            position: true,
            avatar: true,
          },
        },
        reactions: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(posts)
  } catch (error) {
    console.error('Failed to fetch posts:', error)
    return NextResponse.json(
      { error: '投稿の取得に失敗しました' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const content = formData.get('content') as string
    const postType = formData.get('postType') as string || 'daily'
    const imageFile = formData.get('image') as File | null
    const videoFile = formData.get('video') as File | null

    // バリデーション
    const validation = postSchema.safeParse({
      content,
      postType,
    })

    if (!validation.success) {
      return NextResponse.json(
        { error: '入力内容が正しくありません' },
        { status: 400 }
      )
    }

    // ファイルアップロード処理
    let imageUrl: string | null = null
    let videoUrl: string | null = null

    if (imageFile) {
      imageUrl = await saveFile(imageFile, 'images')
    }

    if (videoFile) {
      videoUrl = await saveFile(videoFile, 'videos')
    }

    // ナイスプレーの場合は画像または動画が必須
    if (postType === 'niceplay' && !imageUrl && !videoUrl) {
      return NextResponse.json(
        { error: 'ナイスプレー投稿には画像または動画が必要です' },
        { status: 400 }
      )
    }

    // データベースに保存
    const post = await prisma.post.create({
      data: {
        content,
        postType,
        imageUrl,
        videoUrl,
        authorId: '1', // モックユーザーID
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            generation: true,
            position: true,
            avatar: true,
          },
        },
        reactions: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    })

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Failed to create post:', error)
    return NextResponse.json(
      { error: '投稿の作成に失敗しました' },
      { status: 500 }
    )
  }
}

async function saveFile(file: File, folder: string): Promise<string> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // ファイル名を生成
  const timestamp = Date.now()
  const extension = file.name.split('.').pop()
  const filename = `${timestamp}-${Math.random().toString(36).substring(2)}.${extension}`

  // ディレクトリを作成
  const uploadDir = join(process.cwd(), 'public', 'uploads', folder)
  await mkdir(uploadDir, { recursive: true })

  // ファイルを保存
  const filepath = join(uploadDir, filename)
  await writeFile(filepath, buffer)

  // URLを返す
  return `/uploads/${folder}/${filename}`
}
