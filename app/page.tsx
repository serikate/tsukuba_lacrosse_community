'use client'

import { useState, useEffect } from 'react'
import { 
  HomeIcon, 
  CalendarIcon, 
  UserIcon,
  PlusIcon,
  HeartIcon,
  HandThumbUpIcon,
  FireIcon,
  FaceSmileIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import toast from 'react-hot-toast'
import GamesTab from '@/components/GamesTab'
import ProfileTab from '@/components/ProfileTab'
import AlbumTab from '@/components/AlbumTab'

// 認証機能を一時的に無効化
const mockSession = {
  user: {
    id: '1',
    name: 'テストユーザー',
    email: 'test@example.com',
    generation: '1期',
    position: '現役',
    avatar: null
  }
}

interface Post {
  id: string
  content: string
  imageUrl?: string
  postType: string
  createdAt: string
  author: {
    id: string
    name: string
    generation: string
    position: string
    avatar?: string
  }
  reactions: Array<{
    id: string
    type: string
    user: {
      id: string
      name: string
    }
  }>
  comments: Array<{
    id: string
    content: string
    createdAt: string
    user: {
      id: string
      name: string
    }
  }>
}

export default function HomePage() {
  // 認証機能を一時的に無効化
  const session = mockSession
  const status = 'authenticated'
  const router = { push: (url: string) => console.log('Navigate to:', url) }
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('home')

  useEffect(() => {
    // 認証チェックを無効化
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts')
      if (response.ok) {
        const data = await response.json()
        setPosts(data)
      } else {
        // APIが失敗した場合はモックデータを使用
        const mockPosts: Post[] = [
          {
            id: '1',
            content: '今日の練習お疲れ様でした！みんなで頑張ったね！',
            imageUrl: 'https://via.placeholder.com/400x300?text=Practice+Photo',
            postType: 'practice',
            createdAt: new Date().toISOString(),
            author: {
              id: '1',
              name: 'テストユーザー',
              generation: '1期',
              position: '現役',
              avatar: null
            },
            reactions: [
              { id: 'r1', type: '👍', user: { id: '2', name: 'OG先輩' } },
              { id: 'r2', type: '❤️', user: { id: '3', name: '後輩A' } }
            ]
          },
          {
            id: '2',
            content: '素晴らしいシュート！この角度とタイミングが完璧でした',
            imageUrl: 'https://via.placeholder.com/400x300?text=Game+Photo',
            postType: 'game',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            author: {
              id: '2',
              name: 'OG先輩',
              generation: '10期',
              position: 'OG',
              avatar: null
            },
            reactions: [
              { id: 'r3', type: '🔥', user: { id: '1', name: 'テストユーザー' } }
            ]
          },
          {
            id: '3',
            content: '新入部員の紹介です！みんなで応援しましょう！',
            imageUrl: 'https://via.placeholder.com/400x300?text=Member+Photo',
            postType: 'member',
            createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
            author: {
              id: '3',
              name: '後輩A',
              generation: '2期',
              position: '現役',
              avatar: null
            },
            reactions: [
              { id: 'r4', type: '👏', user: { id: '1', name: 'テストユーザー' } },
              { id: 'r5', type: '❤️', user: { id: '2', name: 'OG先輩' } }
            ]
          }
        ]
        setPosts(mockPosts)
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error)
      // エラーの場合もモックデータを使用
      const mockPosts: Post[] = [
        {
          id: '1',
          content: '今日の練習お疲れ様でした！みんなで頑張ったね！',
          imageUrl: 'https://via.placeholder.com/400x300?text=Practice+Photo',
          postType: 'practice',
          createdAt: new Date().toISOString(),
          author: {
            id: '1',
            name: 'テストユーザー',
            generation: '1期',
            position: '現役',
            avatar: null
          },
          reactions: [
            { id: 'r1', type: '👍', user: { id: '2', name: 'OG先輩' } },
            { id: 'r2', type: '❤️', user: { id: '3', name: '後輩A' } }
          ]
        },
        {
          id: '2',
          content: '素晴らしいシュート！この角度とタイミングが完璧でした',
          imageUrl: 'https://via.placeholder.com/400x300?text=Game+Photo',
          postType: 'game',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          author: {
            id: '2',
            name: 'OG先輩',
            generation: '10期',
            position: 'OG',
            avatar: null
          },
          reactions: [
            { id: 'r3', type: '🔥', user: { id: '1', name: 'テストユーザー' } }
          ]
        },
        {
          id: '3',
          content: '新入部員の紹介です！みんなで応援しましょう！',
          imageUrl: 'https://via.placeholder.com/400x300?text=Member+Photo',
          postType: 'member',
          createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
          author: {
            id: '3',
            name: '後輩A',
            generation: '2期',
            position: '現役',
            avatar: null
          },
          reactions: [
            { id: 'r4', type: '👏', user: { id: '1', name: 'テストユーザー' } },
            { id: 'r5', type: '❤️', user: { id: '2', name: 'OG先輩' } }
          ]
        }
      ]
      setPosts(mockPosts)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReaction = async (postId: string, type: string) => {
    try {
      const response = await fetch('/api/posts/reactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          postId,
          type,
        }),
      })

      if (response.ok) {
        fetchPosts() // 投稿を再取得
        toast.success('リアクションしました')
      } else {
        toast.error('リアクションに失敗しました')
      }
    } catch (error) {
      toast.error('エラーが発生しました')
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'たった今'
    } else if (diffInHours < 24) {
      return `${diffInHours}時間前`
    } else {
      return date.toLocaleDateString('ja-JP', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }

  const getReactionIcon = (type: string) => {
    switch (type) {
      case '👍':
        return <HandThumbUpIcon className="w-5 h-5" />
      case '👏':
        return <HandThumbUpIcon className="w-5 h-5" />
      case '🔥':
        return <FireIcon className="w-5 h-5" />
      case '❤️':
        return <HeartSolidIcon className="w-5 h-5 text-red-500" />
      default:
        return <FaceSmileIcon className="w-5 h-5" />
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-500 to-accent-500 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
              <span className="text-2xl">🥍</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                筑波大学女子ラクロス部
              </h1>
              <p className="text-sm text-primary-100">OG専用のストーリー追い体験</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('home')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === 'home'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-primary-600 hover:border-primary-300'
              }`}
            >
              <span>🏠</span>
              <span>ストーリー</span>
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === 'games'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-primary-600 hover:border-primary-300'
              }`}
            >
              <span>🏆</span>
              <span>試合情報</span>
            </button>
            <button
              onClick={() => setActiveTab('album')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === 'album'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-primary-600 hover:border-primary-300'
              }`}
            >
              <span>📚</span>
              <span>アルバム</span>
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === 'profile'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-primary-600 hover:border-primary-300'
              }`}
            >
              <span>👤</span>
              <span>プロフィール</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <>
            {/* OG Message */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-6 mb-6 border border-primary-200">
              <div className="text-center">
                <div className="text-4xl mb-3">👩‍🎓</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">OGの皆さんへ</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  流し見で追える、自然とチームに愛着が戻る<br/>
                  <span className="text-primary-600 font-medium">「気軽に関われる」</span>ことを重視しています
                </p>
              </div>
            </div>
            <div className="mb-6">
              <button
                onClick={() => router.push('/posts/create')}
                className="w-full bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 text-white font-medium py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3 transform hover:scale-105"
              >
                <span className="text-xl">📸</span>
                <span className="text-lg">写真1枚でシェア</span>
                <span className="text-sm opacity-90">🥍</span>
              </button>
            </div>

            {/* Story Timeline */}
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">📖 チームのストーリー</h2>
                <p className="text-sm text-gray-600">毎週漫画を読むように筑波ラクロスを追える</p>
              </div>
              {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow duration-300 relative">
                  {/* Story Chapter Indicator */}
                  <div className="absolute -left-2 top-6 w-4 h-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full border-2 border-white shadow-md"></div>
                  {/* Post Header */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-primary-600 font-bold text-lg">
                        {post.author.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {post.author.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{post.author.generation}期</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>{post.author.position}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>🥍</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">
                      {formatDate(post.createdAt)}
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        post.postType === 'practice'
                          ? 'bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700'
                          : post.postType === 'game'
                          ? 'bg-gradient-to-r from-accent-100 to-primary-100 text-accent-700'
                          : 'bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700'
                      }`}>
                        {post.postType === 'practice' ? '🏃‍♀️ 練習・日常' : 
                         post.postType === 'game' ? '🏆 試合・結果' : 
                         '👩‍🎓 部員紹介'}
                      </span>
                    </div>
                    <p className="text-gray-900 mb-3 leading-relaxed">{post.content}</p>
                    {/* Lightness Indicator */}
                    <div className="text-xs text-gray-400 mb-3">
                      <span className="bg-gray-100 px-2 py-1 rounded-full">📸 写真1枚 + 一言で完結</span>
                    </div>
                    {post.imageUrl && (
                      <img
                        src={post.imageUrl}
                        alt="Post image"
                        className="w-full rounded-lg"
                      />
                    )}
                  </div>

                  {/* Reactions */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-2">
                      {['👍', '👏', '🔥', '❤️'].map((emoji) => {
                        const reactionCount = post.reactions.filter(r => r.type === emoji).length
                        const userReaction = post.reactions.find(r => r.type === emoji && r.user.id === session.user.id)
                        
                        return (
                          <button
                            key={emoji}
                            onClick={() => handleReaction(post.id, emoji)}
                            className={`flex items-center space-x-1 px-3 py-2 rounded-full text-sm transition-all duration-200 ${
                              userReaction
                                ? 'bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700 border border-primary-200'
                                : 'bg-gradient-to-r from-primary-50 to-accent-50 hover:from-primary-100 hover:to-accent-100 border border-primary-200 hover:border-primary-300'
                            }`}
                          >
                            <span className="text-lg">{emoji}</span>
                            {reactionCount > 0 && <span className="text-primary-700 font-medium">{reactionCount}</span>}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Comments */}
                  {post.comments.length > 0 && (
                    <div className="border-t pt-4">
                      <div className="space-y-2">
                        {post.comments.map((comment) => (
                          <div key={comment.id} className="flex items-start space-x-2">
                            <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-medium text-gray-600">
                                {comment.user.name.charAt(0)}
                              </span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900">{comment.content}</p>
                              <p className="text-xs text-gray-500">{formatDate(comment.createdAt)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'games' && <GamesTab />}

        {activeTab === 'album' && <AlbumTab />}

        {activeTab === 'profile' && <ProfileTab />}
      </main>
    </div>
  )
}
