import { useNavigate } from 'react-router-dom'

export default function SignUpTask() {
  const navigate = useNavigate()

  // 1. Create state object for form data (name, email, password)

  // 2. Setup Mutation for registration

  const handleSubmit = (e) => {
    e.preventDefault()
    // 3. Trigger mutation
  }

  return (
    <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Sign Up (Task)
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <p className="text-gray-500 text-center">Implement Registration Form Here...</p>
          {/*
            4. Implement Form with Inputs: Name, Email, Password
            5. Connect to State and Submit Handler
          */}
        </div>
      </div>
    </div>
  )
}
