import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <>
        <Navbar />
        <section className='min-h-[80vh] flex flex-col justify-center items-center'>
            <div className='flex   '>
                <h1 className='text-3xl text-blue-400 font-bold text-center'>
                    Manage Company Assets Without the Chaos
                </h1>
            </div>
            <div className='flex my-3 items-center justify-center'>
                <p className='text-sm text-gray-500 w-[70%]  text-center'>
                    Track, assign, and monitor all your hardware inventory in one centralized system—built for efficiency, transparency, and control.
                </p>
            </div>
            <div className='my-2'>
                <button className='text-white font-bold bg-blue-400 px-5 py-2 rounded-2xl hover:cursor-pointer'>
                    <Link to={'/register'}>Get Started</Link>
                </button>
            </div>
        </section>
    </>
  )
}

export default Home