'use client'

import { useState, useEffect } from 'react'
import { 
  CalendarIcon, 
  PhotoIcon, 
  VideoCameraIcon,
  StarIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'
import toast from 'react-hot-toast'

interface AlbumPost {
  id: string
  content: string
  imageUrl?: string
  videoUrl?: string
  postType: 'daily' | 'niceplay'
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
  isFavorite?: boolean
}

export default function AlbumTab() {
  const [posts, setPosts] = useState<AlbumPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'daily' | 'niceplay' | 'favorites'>('all')
  const [yearFilter, setYearFilter] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchAlbumPosts()
  }, [])

  const fetchAlbumPosts = async () => {
    try {
      // モックデータを使用
      const mockPosts: AlbumPost[] = [
        {
          id: '1',
          content: '今日の練習お疲れ様でした！みんなで頑張ったね！',
          imageUrl: 'https://via.placeholder.com/400x300?text=Practice+Photo',
          postType: 'daily',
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
          ],
          isFavorite: true
        },
        {
          id: '2',
          content: '素晴らしいシュート！この角度とタイミングが完璧でした',
          videoUrl: 'https://via.placeholder.com/400x300?text=Nice+Play+Video',
          postType: 'niceplay',
          createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          author: {
            id: '2',
            name: 'OG先輩',
            generation: '10期',
            position: 'OG',
            avatar: null
          },
          reactions: [
            { id: 'r3', type: '🔥', user: { id: '1', name: 'テストユーザー' } }
          ],
          isFavorite: false
        },
        {
          id: '3',
          content: 'チーム集合写真！みんなの笑顔が素敵です',
          imageUrl: 'https://via.placeholder.com/400x300?text=Team+Photo',
          postType: 'daily',
          createdAt: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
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
          ],
          isFavorite: true
        }
      ]
      setPosts(mockPosts)
    } catch (error) {
      console.error('Failed to fetch album posts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('ja-JP', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const toggleFavorite = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isFavorite: !post.isFavorite }
        : post
    ))
    toast.success('お気に入りを更新しました')
  }

  const filteredPosts = posts.filter(post => {
    // フィルター条件
    if (filter === 'daily' && post.postType !== 'daily') return false
    if (filter === 'niceplay' && post.postType !== 'niceplay') return false
    if (filter === 'favorites' && !post.isFavorite) return false

    // 年フィルター
    if (yearFilter !== 'all') {
      const postYear = new Date(post.createdAt).getFullYear().toString()
      if (postYear !== yearFilter) return false
    }

    // 検索条件
    if (searchTerm && !post.content.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    return true
  })

  const getAvailableYears = () => {
    const years = [...new Set(posts.map(post => 
      new Date(post.createdAt).getFullYear().toString()
    ))].sort((a, b) => b.localeCompare(a))
    return years
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">📚 思い出アルバム</h2>
        <p className="text-gray-600">チームの大切な思い出を振り返ろう</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <FunnelIcon className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">フィルター</h3>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">カテゴリ</label>
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'すべて', icon: '📚' },
              { key: 'daily', label: '日常', icon: '📸' },
              { key: 'niceplay', label: 'ナイスプレー', icon: '🏆' },
              { key: 'favorites', label: 'お気に入り', icon: '⭐' }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === key
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-1">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Year Filter */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">年度</label>
          <div className="flex space-x-2">
            <button
              onClick={() => setYearFilter('all')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                yearFilter === 'all'
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              すべて
            </button>
            {getAvailableYears().map(year => (
              <button
                key={year}
                onClick={() => setYearFilter(year)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  yearFilter === year
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {year}年
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">検索</label>
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="投稿内容を検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">思い出が見つかりません</h3>
            <p className="text-gray-600">フィルターを変更して再度お試しください</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Post Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-bold text-sm">
                        {post.author.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{post.author.name}</h4>
                      <p className="text-xs text-gray-500">{post.author.generation}期</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFavorite(post.id)}
                    className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    {post.isFavorite ? (
                      <StarSolidIcon className="w-5 h-5 text-yellow-500" />
                    ) : (
                      <StarIcon className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <CalendarIcon className="w-3 h-3" />
                  <span>{formatDate(post.createdAt)}</span>
                  <span>{formatTime(post.createdAt)}</span>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-4">
                <p className="text-gray-900 text-sm mb-3 line-clamp-3">{post.content}</p>
                
                {/* Media */}
                {post.imageUrl && (
                  <div className="mb-3">
                    <img
                      src={post.imageUrl}
                      alt="Post image"
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                )}
                
                {post.videoUrl && (
                  <div className="mb-3">
                    <div className="relative w-full h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                      <VideoCameraIcon className="w-8 h-8 text-gray-400" />
                      <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        🎥 動画
                      </div>
                    </div>
                  </div>
                )}

                {/* Post Type Badge */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    post.postType === 'daily'
                      ? 'bg-gradient-to-r from-primary-100 to-accent-100 text-primary-700'
                      : 'bg-gradient-to-r from-accent-100 to-primary-100 text-accent-700'
                  }`}>
                    {post.postType === 'daily' ? '📸 日常' : '🏆 ナイスプレー'}
                  </span>
                  
                  {/* Reactions Count */}
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <span>👍 {post.reactions.filter(r => r.type === '👍').length}</span>
                    <span>❤️ {post.reactions.filter(r => r.type === '❤️').length}</span>
                    <span>🔥 {post.reactions.filter(r => r.type === '🔥').length}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
