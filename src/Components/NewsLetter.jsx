import React from 'react'
import banner from '../assets/img/news-banner.png'
import wing1 from '../assets/img/wing1.png'
import wing2 from '../assets/img/wing2.png'



export default function NewsLetter() {
    return (
        <div

            className='mt-[120px] relative w-full h-[200px] sm:h-[35vh]  md:h-[55vh] lg:h-[65vh] text-white flex justify-center items-center'
            alt='بنر قهوه'
            style={{ backgroundImage: `url(${banner})` }} >

            <div className='text-center px-4 sm:px-10'>
                <h3 className='text-xl sm:text-2xl lg:text-3xl text-white my-4'>برای به روز بودن ما را دنبال کنید</h3>
                <p className='text-gray-300 text-sm my-2'>ما را دنبال کنید تا آخرین اخبار،بروزرسانی ها و پیشنهاد های ویژه را از دست ندهید</p>
                <div className='flex flex-col justify-center items-center sm:flex-row my-2'>
                    <input placeholder='ایمیل خود را وارد کنید' type='email'
                        className='w-full sm:w-[60%] lg:w-[70%] h-[41px] px-3 rounded-sm ' />
                    <button className='w-[130px] h-[35px] mt-3 px-3 py-2 sm:w-[130px] sm:h-[40px] sm:mt-0 sm:mr-2 bg-cream  rounded-sm text-gray-950 shadow-sm shadow-cream border-none' >
                        دنبال کردن
                    </button>
                </div>
            </div>
            <div>
                <img src={wing1} alt='فنجان قهوه'
                    className='absolute bottom-[-35px] sm:bottom-[-40px] md:bottom-[-55px] lg:bottom[-60px] left-0
                w-[90px] sm:w-[120px] md:w-[190px] lg:w-[220px]'></img>

                <img src={wing2} alt='فنجان قهوه'
                    className='absolute top-[-70px] sm:top-[-100px] right-0
                w-[90px] sm:w-[120px] md:w-[190px] lg:w-[220px]'></img>
            </div>

        </div>
    )
}
