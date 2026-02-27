import React from 'react'
import whyImg1 from '../assets/img/why-1.png'
import whyImg2 from '../assets/img/why-2.png'
import whyImg4 from '../assets/img/why-4.png'
import whyImg3 from '../assets/img/why-3.png'
import coffeBlast from '../assets/img/coffee_blast-2.png'



export default function WhyUs() {
    return (
        <div className='relative'>
            <div>
                <img src={coffeBlast} alt='coffeeBlast' className='absolute top-[-90px] w-[40vh] md:w-[50vh] lg:w-[55vh]' />
            </div>

            <div className='my-20 p-5 max-w-6xl mx-auto'>

                <div>
                    <h2 className='text-4xl text-amber-950 text-center p-4'>چرا کافه دیاکو ؟</h2>
                    <p className='text-sm text-gray-600 text-center'>با دیاکو روزت رو بساز</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 '>
                    <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-lg'>
                        <img src={whyImg1} alt='whyImg' />
                        <h4 className='text-2xl text-amber-900 my-2'>قهوه های سلطنتی</h4>
                        <p className='text-gray-700 text-sm my-4'>با دانه های طلایی</p>
                    </div>
                    <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-lg'>
                        <img src={whyImg2} alt='whyImg' />
                        <h4 className='text-2xl text-amber-900 my-2'>کیفیت عالی</h4>
                        <p className='text-gray-700 text-sm my-4'>ما بهترین کیفیت را فراهم میکنیم</p>
                    </div>
                    <div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-lg'>
                        <img src={whyImg3} alt='whyImg' />
                        <h4 className='text-2xl text-amber-900 my-2'>فوق العاده</h4>
                        <p className='text-gray-700 text-sm my-4'>قهوه ای شگفت انگیز تجربه کنید</p>
                    </div><div className='bg-[#FFF9F1] flex flex-col justify-center items-center px-2 py-4 mx-2 my-4 rounded-lg '>
                        <img src={whyImg4} alt='whyImg' />
                        <h4 className='text-2xl text-amber-900 my-2'>قیمت مناسب</h4>
                        <p className='text-gray-700 text-sm my-4'>بهترین قهوه با مناسبترین قیمت</p>
                    </div>
                </div>

                <div className='text-center p-4 my-8'>
                    <p className='text-gray-700 text-sm my-2'> بهترین ایده ها با بهترین قهوه ها ساخته میشوند</p>
                    <h4 className='text-3xl text-amber-950 my-2'>همین امروز شروع کن</h4>
                    <button className='mx-2 my-8 bg-cream px-4 py-2 rounded-3xl text-gray-950 shadow-sm shadow-cream border-none' >
                        به ما بپیوندید
                    </button>
                </div>


            </div>
        </div>
    )
}
