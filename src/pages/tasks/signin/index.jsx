import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// Suggest importing generic UI components if they wish
// import { Button } from '../../components/ui/Button'
// import { Input } from '../../components/ui/Input'

export default function SignInTask() {
  const navigate = useNavigate()
  
  // 1. Create state for email and password
  
  // 2. Setup React Query mutation for login
  //    - Import useMutation from @tanstack/react-query
  //    - Define a mock login function (async) that resolves or rejects based on input
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // 3. Call the mutation function with email and password
  }

  return (
    <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Sign in (Task)
        </h2>
        
        {/* Add Link to SignUp task if desired */}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* 
               4. Create Email Input 
                  - Bind to state
                  - Handle onChange
            */}
            
            {/* 
               5. Create Password Input 
                  - Bind to state
                  - Handle onChange
            */}

            <div>
              {/* 
                 6. Add Submit Button
                    - Show loading state while mutation is pending
              */}
              <button 
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-400 cursor-not-allowed"
                disabled
              >
                Sign In (Implement me)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
