import React from 'react'
import coffeeMenu from '../data'

export default function Menu() {
    return (
        <div className='text-center my-20 p-5 max-w-6xl mx-auto'>
            {/*title section */}
            <div className=' mb-10 md:mt-30'>
                <h4 className='text-2xl font-bold text-amber-900 ئف-5'>
                    با یک ترکیب نوین و دل انگیز از قهوه لذت ببرید
                </h4>
                <p className='text-gray-600'>
                    !!همه طعم های قهوه را با ما کشف کنید
                    همیشه فنجانی جدید برای تجربه کردن وجود دارد
                </p>

            </div>

            {/*card section */}
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6'>
                {coffeeMenu.map((item) =>(
                    <div key={item.id} className='bg-white rounded-lg shadow-lg relative pb-8'>
                        <img src={item.image} alt={item.name}
                        className='w-full object-contain h-48'/>

                        <div className='text-center p-4'>
                            <h3 className='text-xl font-semibold text-amber-800'>{item.name}</h3>
                            <p className='text-gray-900 mb-2 text-sm'>{item.ingredients.join(' + ')}</p>
                            <p>{item.price.toLocaleString()} تومان</p>
                        </div>

                        <button className='absolute w-[100px] h-[30px] bottom-[-30px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-950
                        text-white px-6 rounded-full hover:bg-amber-700 transition-colors'>
                        سفارش
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}
