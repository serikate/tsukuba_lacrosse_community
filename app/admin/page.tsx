'use client'

import { useState } from 'react'
import { PlusIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function AdminPage() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [generation, setGeneration] = useState('')
  const [position, setPosition] = useState('現役')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/invitations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name,
          generation,
          position,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('招待を送信しました')
        setEmail('')
        setName('')
        setGeneration('')
        setPosition('現役')
      } else {
        toast.error(data.error || '招待の送信に失敗しました')
      }
    } catch (error) {
      toast.error('エラーが発生しました')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <EnvelopeIcon className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">メンバー招待</h1>
              <p className="text-sm text-gray-600">新しいメンバーを招待します</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="example@example.com"
                required
              />
            </div>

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
                placeholder="山田 太郎"
                required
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
                placeholder="1期"
                required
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
                required
              >
                <option value="現役">現役</option>
                <option value="OG">OG</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <PlusIcon className="w-5 h-5" />
              <span>{isLoading ? '送信中...' : '招待を送信'}</span>
            </button>
          </form>
        </div>

        <div className="mt-8 card">
          <h2 className="text-lg font-medium text-gray-900 mb-4">招待について</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p>• 招待されたメンバーにはメールで招待トークンが送信されます</p>
            <p>• 招待トークンは7日間有効です</p>
            <p>• 招待されたメンバーは招待トークンを使用してアカウントを作成できます</p>
            <p>• 招待は一度に一人ずつ送信してください</p>
          </div>
        </div>
      </div>
    </div>
  )
}
