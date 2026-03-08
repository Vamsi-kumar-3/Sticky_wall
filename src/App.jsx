import React from 'react'
import StickyWall from './components/StickyWall'
import Navbar from './components/Navbar'
const App = () => {
  return (
    <div className='bg-zinc-900 h-screen w-full text-white '>
      <Navbar/>
      <StickyWall/>
    </div>
  )
}

export default App
