import React from 'react'


export default function Header() {


  return (
    <header className='absolute top-0 left-0 w-full text-white z-10'>
      <nav className='px-10 py-5'>
        <div className='flex justify-between items-center'>

          <div className='flex'>
            <h1>کافه دیاکو</h1>
          </div>

          <div className='flex gap-6'>
            <ul className='text-sm flex gap-7 sm:gap-7 md:gap-10 lg:gap-14'>
              <li>خانه</li>
              <li>منو</li>
              <li>درباره ما</li>
              <li>ارتباط با ما</li>
            </ul>
          </div>

          <div className='flex'>
            <button className='hidden sm:block mx-2 text-sm bg-cream px-4 py-2 rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >ثبت نام</button>
            <button className=' hidden sm:block mx-2 '>ورود</button>
          </div>
        </div>
      </nav>
    </header>
  )
}
