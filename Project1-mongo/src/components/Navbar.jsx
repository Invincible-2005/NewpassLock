import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-700 flex justify-between h-14 items-center'>
        <div className="font-bold text-white mx-4 text-2xl">
            <span className="text-green-500">&lt;</span>
            pass
            <span className="text-green-500">Lock/&gt;</span>
            </div>
        <button className='text-white bg-purple-700 my-5 mx-5 rounded-full flex  justify-between items-center ring-white ring-1'>
                    <img className='  w-10 p-1' src="/icons/github.png" alt="github logo" />
                    <span className='font-bold px-2'>GitHub</span>
                    </button>
    </nav>
  )
}

export default Navbar
