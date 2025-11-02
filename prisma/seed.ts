import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // テストユーザーを作成
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'テストユーザー',
      generation: '1期',
      position: '現役',
    },
  })

  // テスト投稿を作成
  const post1 = await prisma.post.upsert({
    where: { id: 'test-post-1' },
    update: {},
    create: {
      id: 'test-post-1',
      content: '今日の練習お疲れ様でした！みんなで頑張ったね！',
      postType: 'daily',
      authorId: user.id,
    },
  })

  const post2 = await prisma.post.upsert({
    where: { id: 'test-post-2' },
    update: {},
    create: {
      id: 'test-post-2',
      content: '素晴らしいシュート！この角度とタイミングが完璧でした',
      postType: 'niceplay',
      authorId: user.id,
    },
  })

  // テストリアクションを作成（既存のリアクションを削除してから作成）
  await prisma.reaction.deleteMany({
    where: {
      userId: user.id,
    },
  })

  // 異なるユーザーでリアクションを作成（複数のユーザーが必要）
  const user2 = await prisma.user.upsert({
    where: { email: 'test2@example.com' },
    update: {},
    create: {
      email: 'test2@example.com',
      name: 'OG先輩',
      generation: '10期',
      position: 'OG',
    },
  })

  await prisma.reaction.create({
    data: {
      id: 'test-reaction-1',
      type: '👍',
      userId: user.id,
      postId: post1.id,
    },
  })

  await prisma.reaction.create({
    data: {
      id: 'test-reaction-2',
      type: '❤️',
      userId: user2.id,
      postId: post1.id,
    },
  })

  await prisma.reaction.create({
    data: {
      id: 'test-reaction-3',
      type: '🔥',
      userId: user.id,
      postId: post2.id,
    },
  })

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
