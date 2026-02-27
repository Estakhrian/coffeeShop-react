import React from 'react'
import coffeeImg from '../assets/img/banner.png'
import coffeeBlast from '../assets/img/coffee_blast.png'


export default function Baner() {
    return (
        <div className='relative mt-[-160px] sm:mt-[-90px] md:mt-0 flex items-center flex-col md:flex-row'>
            {/*Img Section*/}
            <div className=' flex justify-center md:w-1/2'>
                <img
                    className='w-[60%] h-[auto] object-contain'
                    src={coffeeImg}
                    alt='کافه دیاکو'>
                </img>
            </div>

            {/*Content Section*/}
            <div className='text-center  mb-10 ml-5 md:text-right p-4 md:w-1/2'>
                <h2 className='text-2xl md:text-3xl lg:text-4xl text-amber-950 mb-5'>به دنبال بهترین قهوه باشید</h2>
                <br />
                <p className='text-sm md:text-base ml-20px lg:text-lg text-gray-600 mb-6'>قهوه یکی از بهترین نوشیدنی های جهان است که
                    این نوشیدنی با عطر و طعم بینظیر خود،<br /> قرن هاست بخش جدایی ناپذیری
                    .از زندگی روزمره مردم در سراسر جهان است<br />
                    قهوه علاوه بر اثر انرژی بخشی سرشار از آنتی اکسیدان هاست<br />
                    که میتواند فوایدی برای قلب و مغز داشته باشد.
                </p>
                <button className='mx-2 bg-cream px-4 py-2 rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >
                    اطلاعات بیشتر
                </button>
            </div>

            {/*Blast Section*/}
            <div className='absolute left-0 bottom-[-60px]  md:bottom-[-100] lg:bottom-[-70px]'>
                <img 
                className='w-[50vh] md:w-[50vh] lg:w-[55vh]' 
                src={coffeeBlast}
                alt='کافه دیاکو'>
                </img>
            </div>
        </div>
    )
}
