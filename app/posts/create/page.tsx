'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeftIcon, PhotoIcon, VideoCameraIcon, PlayIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

export default function CreatePostPage() {
  const router = useRouter()
  const [content, setContent] = useState('')
  const [postType, setPostType] = useState<'practice' | 'game' | 'member'>('practice')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [videoPreview, setVideoPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      setVideoFile(null) // 画像を選択したら動画をクリア
      setVideoPreview(null)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setVideoFile(file)
      setImageFile(null) // 動画を選択したら画像をクリア
      setImagePreview(null)
      const reader = new FileReader()
      reader.onload = (e) => {
        setVideoPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append('content', content)
      formData.append('postType', postType)
      if (imageFile) {
        formData.append('image', imageFile)
      }
      if (videoFile) {
        formData.append('video', videoFile)
      }

      const response = await fetch('/api/posts', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const typeLabels = {
          practice: '練習・日常',
          game: '試合・結果',
          member: '部員紹介'
        }
        toast.success(`${typeLabels[postType]}を投稿しました！`)
        router.push('/')
      } else {
        const data = await response.json()
        toast.error(data.error || '投稿に失敗しました')
      }
    } catch (error) {
      toast.error('エラーが発生しました')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-500 to-accent-500 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-white/20 rounded-full text-white"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">
                {postType === 'practice' ? '🏃‍♀️ 練習・日常' : postType === 'game' ? '🏆 試合・結果' : '👩‍🎓 部員紹介'}
              </h1>
              <p className="text-sm text-primary-100">
                {postType === 'practice' ? '練習の様子や日常を共有' : postType === 'game' ? '試合の結果や様子を記録' : '部員の紹介や近況を共有'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Post Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              投稿タイプ
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPostType('practice')}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  postType === 'practice'
                    ? 'border-primary-500 bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">🏃‍♀️</span>
                  <span className="font-medium">練習・日常</span>
                  <span className="text-xs text-center">練習の様子や日常を共有</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPostType('game')}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  postType === 'game'
                    ? 'border-primary-500 bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">🏆</span>
                  <span className="font-medium">試合・結果</span>
                  <span className="text-xs text-center">試合の結果や様子を記録</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPostType('member')}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  postType === 'member'
                    ? 'border-primary-500 bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-2xl">👩‍🎓</span>
                  <span className="font-medium">部員紹介</span>
                  <span className="text-xs text-center">部員の紹介や近況を共有</span>
                </div>
              </button>
            </div>
          </div>

          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              {postType === 'practice' ? '投稿内容' : postType === 'game' ? '試合内容' : '紹介内容'}
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={
                postType === 'practice'
                  ? '今日の練習の様子や日常の出来事を投稿してみましょう...'
                  : postType === 'game'
                  ? '試合の結果や様子を記録してみましょう...'
                  : '部員の紹介や近況を共有してみましょう...'
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows={4}
              maxLength={100}
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              {content.length}/100文字
            </p>
          </div>

          {/* Media Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {postType === 'daily' ? '写真（任意）' : '動画または写真（必須）'}
            </label>
            
            {/* Upload Options */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Image Upload */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-400 transition-colors">
                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label htmlFor="image" className="cursor-pointer">
                  <PhotoIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 font-medium">写真</p>
                  <p className="text-xs text-gray-500">JPG, PNG</p>
                </label>
              </div>

              {/* Video Upload */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-400 transition-colors">
                <input
                  id="video"
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="hidden"
                />
                <label htmlFor="video" className="cursor-pointer">
                  <VideoCameraIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 font-medium">動画</p>
                  <p className="text-xs text-gray-500">MP4, MOV</p>
                </label>
              </div>
            </div>

            {/* Preview */}
            {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full rounded-lg shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null)
                    setImagePreview(null)
                  }}
                  className="mt-2 text-sm text-red-600 hover:text-red-700"
                >
                  写真を削除
                </button>
              </div>
            )}

            {videoPreview && (
              <div className="mt-4">
                <div className="relative">
                  <video
                    src={videoPreview}
                    className="w-full rounded-lg shadow-sm"
                    controls
                  />
                  <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    <PlayIcon className="w-4 h-4 inline mr-1" />
                    プレビュー
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVideoFile(null)
                    setVideoPreview(null)
                  }}
                  className="mt-2 text-sm text-red-600 hover:text-red-700"
                >
                  動画を削除
                </button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={isLoading || !content.trim() || (postType === 'niceplay' && !imageFile && !videoFile)}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  投稿中...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  {postType === 'practice' ? '🏃‍♀️' : postType === 'game' ? '🏆' : '👩‍🎓'}
                  <span className="ml-2">
                    {postType === 'practice' ? '練習・日常を投稿' : postType === 'game' ? '試合・結果を投稿' : '部員紹介を投稿'}
                  </span>
                </span>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
