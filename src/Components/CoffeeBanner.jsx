import React from 'react'
import img1 from '../assets/img/coffee_bean.png'
import img2 from '../assets/img/cup.png'
import img3 from '../assets/img/why-banner.png'



export default function CoffeeBanner() {
    return (
        <div
            className='relative w-full overflow- h-[300px] sm:h-[45vh] md:h-[55vh] lg:h-[65vh] text-white flex justify-center items-center'
            alt='بنر قهوه'
            style={{ backgroundImage: `url(${img3})` }} >

            <div className='absolute left-30 sm:left-20 top-1/2 text-center transform -translate-y-1/2 sm:w-[50%] md:w-[50%] lg:w-[40%] p-4 sm:text-right'>
                <h4 className='text-xl  sm:text-xl md:text-2xl lg:text-3xl sm:mb-2 text-white md:font-bold sm:font-normal md:mb-4'>صبح را شگفت انگیز شروع کنید</h4>
                <p className='text-sm sm:text-thin md:text-base text-gray-200 mb-6'>با هر جرعه، طعم زندگی را بچشید،<br></br> قهوه ای با عطر بینظیر و انرژی بخش  از اولین تا آخرین قطره <br />روزتان را با قهوه ما خاص کنید</p>
                <button
                    className=' mx-2 px-5 py-2 bg-cream  rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >
                    ثبت سفارش
                </button>
            </div>
            <img src={img1} alt='دانه های قهوه'
                className=' hidden sm:block absolute right-0 bottom-0 sm:h-[45vh] sm:w-[45vh] md:w-[60vh] md:h-[58vh]' />

            <img src={img2} alt='دانه های قهوه'
                className=' hidden sm:block absolute right-[80px] bottom-3 sm:h-[37vh] sm:w-[27vh] md:w-[35vh] md:h-[45vh] lg:w-[40vh] lg:h-[55vh]' />
        </div>
    )
}
