import { useState, useEffect } from 'react'

export default function CoreDemoTask() {
  // 1. Create state variables
  // - user (initially null)
  // - loading (initially true)
  // - status (initially 'online')

  // 2. Use useEffect to simulate fetching data
  // - Use setTimeout to simulate a 1-second delay
  // - Set the user data and set loading to false after delay
  // - Remember to cleanup the timer

  const mockUser = {
    id: 1,
    name: 'Jane Doe',
    role: 'Student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
  }

  // 3. Create a function to toggle status
  // - It should switch between 'online' and 'offline'

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-4 border border-gray-200">
      <div className="p-8">
        <h1 className="block mt-1 text-lg leading-tight font-medium text-black">User Profile (Task)</h1>
        
        {/* 
          4. Conditionally render content based on 'loading' state 
             - If loading, show "Loading..."
             - If loaded, show user details
        */}

        <div className="mt-4">
          <p className="text-gray-500">Implement the profile view here...</p>
          
          {/* Display User Name, Role, Avatar */}

          {/* Display Status Indicator (Green for online, Gray for offline) */}
          
          {/* Add Button to Toggle Status */}
        </div>

      </div>
    </div>
  )
}
