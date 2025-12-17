import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

const mockRegister = async (data) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, user: data })
    }, 1500)
  })
}

export default function SignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const mutation = useMutation({
    mutationFn: mockRegister,
    onSuccess: () => {
      alert('Registration Successful!')
      navigate('/signin')
    },
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate(formData)
  }

  return (
    <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/signin" className="font-medium text-indigo-600 hover:text-indigo-500">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
             <Input
              id="name"
              name="name"
              type="text"
              required
              label="Full Name"
              value={formData.name}
              onChange={handleChange}
            />

            <Input
              id="email"
              name="email"
              type="email"
              required
              label="Email address"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              id="password"
              name="password"
              type="password"
              required
              label="Password"
              value={formData.password}
              onChange={handleChange}
            />

            <div>
              <Button
                type="submit"
                className="w-full"
                isLoading={mutation.isPending}
              >
                Register
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
