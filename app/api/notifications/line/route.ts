import { NextRequest, NextResponse } from 'next/server'

// LINE通知の設定（実際の実装では環境変数から取得）
const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN
const LINE_USER_ID = process.env.LINE_USER_ID // 実際にはユーザーごとに管理

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json()

    if (!LINE_CHANNEL_ACCESS_TOKEN || !LINE_USER_ID) {
      console.log('LINE通知の設定が不完全です')
      return NextResponse.json({ message: 'LINE通知の設定が不完全です' })
    }

    let message = ''

    switch (type) {
      case 'weekly_summary':
        message = createWeeklySummaryMessage(data)
        break
      case 'post_reaction':
        message = createPostReactionMessage(data)
        break
      case 'game_reminder':
        message = createGameReminderMessage(data)
        break
      default:
        return NextResponse.json({ error: '無効な通知タイプです' }, { status: 400 })
    }

    // LINE APIに送信
    const response = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        to: LINE_USER_ID,
        messages: [
          {
            type: 'text',
            text: message,
          },
        ],
      }),
    })

    if (response.ok) {
      return NextResponse.json({ message: 'LINE通知を送信しました' })
    } else {
      console.error('LINE通知の送信に失敗しました')
      return NextResponse.json({ error: 'LINE通知の送信に失敗しました' }, { status: 500 })
    }
  } catch (error) {
    console.error('LINE通知エラー:', error)
    return NextResponse.json({ error: 'LINE通知の送信中にエラーが発生しました' }, { status: 500 })
  }
}

function createWeeklySummaryMessage(data: any): string {
  const { posts, games } = data
  let message = '📱 筑波大学女子ラクロス部 週間まとめ\n\n'
  
  if (posts && posts.length > 0) {
    message += `📸 新着投稿: ${posts.length}件\n`
    posts.slice(0, 3).forEach((post: any) => {
      message += `• ${post.author.name}: ${post.content.substring(0, 30)}...\n`
    })
    message += '\n'
  }
  
  if (games && games.length > 0) {
    message += `🏆 今週の試合予定:\n`
    games.forEach((game: any) => {
      const date = new Date(game.date).toLocaleDateString('ja-JP')
      message += `• ${date}: ${game.title}\n`
    })
  }
  
  message += '\nプラットフォームで詳細を確認: https://your-domain.com'
  return message
}

function createPostReactionMessage(data: any): string {
  const { post, reaction, user } = data
  return `💬 ${user.name}さんがあなたの投稿にリアクションしました！\n\n"${post.content.substring(0, 50)}..."\n\nリアクション: ${reaction.type}\n\nプラットフォームで確認: https://your-domain.com`
}

function createGameReminderMessage(data: any): string {
  const { game } = data
  const date = new Date(game.date).toLocaleDateString('ja-JP')
  return `🏆 試合リマインダー\n\n${game.title}\n日時: ${date}\n${game.location ? `場所: ${game.location}\n` : ''}${game.opponent ? `対戦相手: ${game.opponent}\n` : ''}\n頑張ってください！💪`
}
