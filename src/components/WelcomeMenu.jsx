import React from 'react'

function WelcomeMenu() {
  return (
    <div>
      <nav class="bg-amber-600 border-b shadow-sm">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between h-16 items-center">
      <div class="flex-shrink-0">
        <a href="/" class="text-xl font-bold text-gray-800">
          Employee.com
        </a>
      </div>

      <div class="space-x-4">
        <a href="about" className="text-gray-600 hover:text-gray-900">
          About-Us  
        </a>
        <a href="/login" className="text-gray-600 hover:text-gray-900">
          Login
        </a>
        <a href="/register" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Register
        </a>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default WelcomeMenu
