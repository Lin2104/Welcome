'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminSettingsPage() {
  const router = useRouter()
  const [youtubeLiveUrl, setYoutubeLiveUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const authUserStr = localStorage.getItem('authUser')
    if (!authUserStr) {
      router.push('/auth/login')
      return
    }
    const authUser = JSON.parse(authUserStr)
    if (authUser.role !== 'admin') {
      router.push('/auth/login')
      return
    }
    loadSettings()
  }, [router])

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/settings?key=youtube_live_url')
      const data = await res.json()
      if (data) {
        setYoutubeLiveUrl(data)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'youtube_live_url', value: youtubeLiveUrl }),
      })
      alert('Settings saved!')
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-6 text-white">Loading...</div>
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-8">Settings</h1>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h2 className="text-xl font-bold text-gold mb-4">YouTube Live</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              YouTube Live URL
            </label>
            <input
              type="text"
              value={youtubeLiveUrl}
              onChange={(e) => setYoutubeLiveUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="bg-gold hover:bg-yellow-300 text-royal-blue font-bold py-3 px-6 rounded-xl disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  )
}
