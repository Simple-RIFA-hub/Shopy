import React from 'react'
import { IoCloseOutline } from "react-icons/io5"

const Popup = ({ OrderPopUp, SetOrderPopUp }) => {
    return (
        <>
            {OrderPopUp && (
                <div className="popup ">
                    <div className='h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm '>
                        <div className='fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 shadow-md dark:bg-slate-900 rounded-md duration-200 w-[300px]'>
                            {/* header */}
                            <div >
                                <div className='flex items-center justify-between dark:text-white'>
                                    <h1 className='font-noto font-semibold capitalize '>order now</h1>
                                    < IoCloseOutline className='text-2xl cursor-pointer' onClick={() => SetOrderPopUp(false)} />
                                </div>
                            </div>
                            {/* form section */}
                            <div className='mt-4'>
                                <input type="text" placeholder='Full Name' className='w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-slate-800 px-2 py-1 mb-4 focus:outline-none'/>
                                <input type="text" placeholder='E-mail' className='w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-slate-800 px-2 py-1 mb-4 focus:outline-none'/>
                                <input type="text" placeholder='Address' className='w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-slate-800 px-2 py-1 mb-4 focus:outline-none'/>
                                <div className='flex justify-center'>
                                 <button className='bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-2 rounded-full font-noto font-semibold capitalize'>order now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Popup