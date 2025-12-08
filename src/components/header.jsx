import React from 'react'
// import fontawsome 
// import {fontawsome} from " "
const Header = () => {
  return (
    <div className='relative'>
          <header className="flex justify-between items-center sticky top-0 ">
                <h1 className="text-3xl">My website</h1>
                  <nav className="flex justify-between gap-4 text-white text-2xl font-bold">
                    <a href="#">About</a>
                    <a href="#">Product</a>
                    <a href="#">Main</a>
                    <a href="#">Contact</a>
                  </nav>
            </header>
    </div>
  )
}

export default Header
