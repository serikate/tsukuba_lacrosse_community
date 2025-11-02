'use client'

import { useState } from 'react'
import { UserIcon, PencilIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function ProfileTab() {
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
  
  const session = mockSession
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(session.user.name)
  const [generation, setGeneration] = useState(session.user.generation)
  const [position, setPosition] = useState(session.user.position)
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // モック保存処理
      setTimeout(() => {
        toast.success('プロフィールを更新しました')
        setIsEditing(false)
        setIsLoading(false)
      }, 1000)
    } catch (error) {
      toast.error('エラーが発生しました')
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    toast.success('ログアウトしました')
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="text-center">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          {session.user.avatar ? (
            <img
              src={session.user.avatar}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <UserIcon className="w-12 h-12 text-primary-600" />
          )}
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {session.user.name}
        </h2>
        <p className="text-gray-600">
          {session.user.generation}期 • {session.user.position}
        </p>
      </div>

      {/* Profile Information */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">プロフィール情報</h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <PencilIcon className="w-4 h-4" />
            <span className="text-sm">{isEditing ? 'キャンセル' : '編集'}</span>
          </button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                名前
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="名前を入力"
              />
            </div>
            <div>
              <label htmlFor="generation" className="block text-sm font-medium text-gray-700 mb-1">
                期
              </label>
              <input
                id="generation"
                type="text"
                value={generation}
                onChange={(e) => setGeneration(e.target.value)}
                className="input-field"
                placeholder="期を入力"
              />
            </div>
            <div>
              <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                立場
              </label>
              <select
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="input-field"
              >
                <option value="現役">現役</option>
                <option value="OG">OG</option>
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSave}
                disabled={isLoading}
                className="btn-primary disabled:opacity-50"
              >
                {isLoading ? '保存中...' : '保存'}
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="btn-secondary"
              >
                キャンセル
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">名前</span>
              <span className="font-medium">{session.user.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">期</span>
              <span className="font-medium">{session.user.generation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">立場</span>
              <span className="font-medium">{session.user.position}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">メールアドレス</span>
              <span className="font-medium">{session.user.email}</span>
            </div>
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">活動統計</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600">投稿数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">0</div>
            <div className="text-sm text-gray-600">リアクション数</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">アカウント</h3>
        <div className="space-y-3">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center space-x-2 text-red-600 hover:text-red-700 py-2 px-4 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
          >
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
            <span>ログアウト</span>
          </button>
        </div>
      </div>
    </div>
  )
}
