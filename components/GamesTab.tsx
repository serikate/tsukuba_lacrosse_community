'use client'

import { useState, useEffect } from 'react'
import { CalendarIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface Game {
  id: string
  title: string
  date: string
  opponent?: string
  location?: string
  result?: string
  isHome: boolean
}

export default function GamesTab() {
  // 認証機能を一時的に無効化
  const [games, setGames] = useState<Game[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      // モックデータを使用
      const mockGames = [
        {
          id: '1',
          title: '春季大会',
          date: '2024-03-15T14:00:00Z',
          opponent: '早稲田大学',
          location: '筑波大学グラウンド',
          isHome: true
        },
        {
          id: '2',
          title: '関東大会',
          date: '2024-04-20T10:00:00Z',
          opponent: '慶應義塾大学',
          location: '味の素スタジアム',
          isHome: false
        }
      ]
      setGames(mockGames)
    } catch (error) {
      console.error('Failed to fetch games:', error)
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

  const getUpcomingGames = () => {
    const now = new Date()
    return games.filter(game => new Date(game.date) >= now)
  }

  const getPastGames = () => {
    const now = new Date()
    return games.filter(game => new Date(game.date) < now)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const upcomingGames = getUpcomingGames()
  const pastGames = getPastGames()

  return (
    <div className="space-y-6">
      {/* Upcoming Games */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">今後の試合</h2>
        {upcomingGames.length > 0 ? (
          <div className="space-y-4">
            {upcomingGames.map((game) => (
              <div key={game.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-2">{game.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{formatDate(game.date)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ClockIcon className="w-4 h-4" />
                        <span>{formatTime(game.date)}</span>
                      </div>
                      {game.location && (
                        <div className="flex items-center space-x-2">
                          <MapPinIcon className="w-4 h-4" />
                          <span>{game.location}</span>
                        </div>
                      )}
                      {game.opponent && (
                        <div className="text-sm">
                          <span className="font-medium">対戦相手: </span>
                          <span>{game.opponent}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      game.isHome 
                        ? 'bg-primary-100 text-primary-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {game.isHome ? 'ホーム' : 'アウェイ'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <p>今後の試合予定はありません</p>
          </div>
        )}
      </div>

      {/* Past Games */}
      {pastGames.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">試合結果</h2>
          <div className="space-y-4">
            {pastGames.map((game) => (
              <div key={game.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-2">{game.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{formatDate(game.date)}</span>
                      </div>
                      {game.opponent && (
                        <div className="text-sm">
                          <span className="font-medium">対戦相手: </span>
                          <span>{game.opponent}</span>
                        </div>
                      )}
                      {game.result && (
                        <div className="text-sm">
                          <span className="font-medium">結果: </span>
                          <span className="font-semibold text-primary-600">{game.result}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      game.isHome 
                        ? 'bg-primary-100 text-primary-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {game.isHome ? 'ホーム' : 'アウェイ'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* This Week's Games */}
      {upcomingGames.length > 0 && (
        <div className="bg-primary-50 rounded-lg p-4">
          <h3 className="font-medium text-primary-900 mb-2">今週の試合</h3>
          <div className="space-y-2">
            {upcomingGames.slice(0, 3).map((game) => (
              <div key={game.id} className="text-sm text-primary-700">
                <span className="font-medium">{formatDate(game.date)}</span>
                <span className="mx-2">•</span>
                <span>{game.title}</span>
                {game.opponent && (
                  <>
                    <span className="mx-2">•</span>
                    <span>vs {game.opponent}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
