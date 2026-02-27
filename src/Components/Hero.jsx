import React from 'react'
import ImageHero from '../assets/img/hero.png'

export default function Hero() {
    return (
        <div style={{ backgroundImage: `url(${ImageHero})` }}
            className=' w-full h-[80vh] mb-20 md:h-[100vh] lg:h-[110vh] bg-contain md:bg-cover bg-no-repeat relative flex justify-center items-center'
        >
            <div className='absolute top-[80px] left-0 md:left-5 lg:left-10 max-md:w-[50%] backdrop-blur-[1px] lg:backdrop-blur-0'>
                <div>
                    <h2 className='text-cream text-xl my-5 md:text-4xl md:my-10 lg:my-10 '>کافه دیاکو</h2>
                </div>
                <div>
                    <p className='text-sm my-5 md:font-xl text-gray-200 md:my-10'>
                        به کافه ما خوش آمدید<br></br>فراتر از یک کافه ، جایی برای آرامش و تجربه جدید</p>
                </div>
                <div>
                    <button className='hidden sm:block mx-2 px-5 py-2 bg-cream  rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >
                        ثبت سفارش 
                    </button>
                    <button className=' sm:hidden mx-1 text-sm bg-cream px-2 py-1 rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >ثبت نام</button>
                    <button className=' sm:hidden mx-3 text-gray-300 '>ورود</button>
                </div>
            </div>
        </div>
    )
}
