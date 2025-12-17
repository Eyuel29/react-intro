import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function Home() {
  const modules = [
    {
      title: 'Core Principles',
      description: 'States, Effects, Hooks',
      links: [
        { label: 'Completed Demo', to: '/core-demo' },
        { label: 'Task (Start Here)', to: '/tasks/core-demo' },
      ],
    },
    {
      title: 'Forms & Data',
      description: 'Routing, React Query, Forms',
      links: [
        { label: 'Sign In (Completed)', to: '/signin' },
        { label: 'Sign In (Task)', to: '/tasks/signin' },
        { label: 'Sign Up (Completed)', to: '/signup' },
        { label: 'Sign Up (Task)', to: '/tasks/signup' },
      ],
    },
    {
      title: 'Global State',
      description: 'Redux & Zustand',
      links: [
        { label: 'Redux Theme (Completed)', to: '/theme/redux' },
        { label: 'Redux Theme (Task)', to: '/tasks/theme/redux' },
        { label: 'Zustand Theme (Completed)', to: '/theme/zustand' },
        { label: 'Zustand Theme (Task)', to: '/tasks/theme/zustand' },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">React Course Modules</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div key={module.title} className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{module.description}</p>
              </div>
              <div className="px-4 py-4 sm:px-6">
                <ul className="space-y-3">
                  {module.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-indigo-600 hover:text-indigo-900 hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
