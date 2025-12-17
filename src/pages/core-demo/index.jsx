import { useState, useEffect } from 'react'
import clsx from 'clsx'

const MOCK_USER = {
  id: 1,
  name: 'Alex Johnson',
  role: 'Developer',
  bio: 'Loves building things with React.',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
}

export default function CoreDemo() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('online')

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setUser(MOCK_USER)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const toggleStatus = () => {
    setStatus((prev) => (prev === 'online' ? 'offline' : 'online'))
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-4 border border-gray-200">
      <div className="p-8">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Core Principles Demo</div>
        <h1 className="block mt-1 text-lg leading-tight font-medium text-black">User Profile</h1>
        
        {loading ? (
          <div className="mt-4 animate-pulse flex space-x-4">
            <div className="rounded-full bg-slate-200 h-10 w-10"></div>
            <div className="flex-1 space-y-6 py-1">
              <div className="h-2 bg-slate-200 rounded"></div>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-2 bg-slate-200 rounded col-span-2"></div>
                  <div className="h-2 bg-slate-200 rounded col-span-1"></div>
                </div>
                <div className="h-2 bg-slate-200 rounded"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex items-center">
            <img className="h-16 w-16 rounded-full border-2 border-indigo-100" src={user.avatar} alt={user.name} />
            <div className="ml-4">
              <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-500">{user.role}</p>
              <div className="mt-2 flex items-center">
                <span className={clsx(
                  "inline-block h-3 w-3 rounded-full mr-2",
                  status === 'online' ? "bg-green-500" : "bg-gray-400"
                )}></span>
                <span className="text-sm text-gray-600 capitalize">{status}</span>
              </div>
              <button 
                onClick={toggleStatus}
                className="mt-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Toggle Status
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
