import React from 'react'
import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  return (
    <div>
        <WelcomeMenu></WelcomeMenu>
        <h1 className='text-4xl font-bold text-center mt-2 mb-2'>Welcome to Employee.com</h1>
         <img
        src="https://static.vecteezy.com/system/resources/thumbnails/026/536/837/small_2x/business-man-choosing-candidate-human-resource-search-new-employee-business-and-recuit-concept-photo.jpg"
        alt="Descriptive alt text"
        className="w-500 h-150 object-cover"></img>
        <Footer></Footer>
      
    </div>
  )
}

export default Welcome
