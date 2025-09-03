import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div
            className='flex justify-start items-end px-5 py-10 font-[Rubik] bg-[#F7F8F9] h-[50.75rem] w-[23.4375rem]'>
            <div>
                <h1 className='text-[#1D2226] text-3xl font-semibold'>Welcome to PopX</h1>
                <p className='opacity-60 mt-2.5'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                </p>

                <Link to="/createaccount">
                    <button
                        className='py-3.5 rounded-md cursor-pointer w-full mt-8 text-white bg-[#6C25FF]'>
                        Create Account
                    </button>
                </Link>

                <Link to="/login">
                    <button
                        className='font-semibold py-3.5 rounded-md cursor-pointer w-full mt-2.5 text-[#1D2226] bg-[#6C25FF4B]'>
                        Already Registered? Login
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default Home
