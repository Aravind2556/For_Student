import React, { useState } from 'react'
import Logo from '../assets/Logo.jpg'
export const Header = () => {
    const [isOpen, setISOpen] = useState(false)
    return (
        <div>
            <div className='bg-yellow-700 w-full mx-auto flex justify-between px-5 py-5 items-center text-white' >
                <div>
                    <img src={Logo} alt='log' className=' h-10 object-cover' />
                </div>
                <div className='hidden md:flex md:gap-5'>
                    <a href='/home' children={"Home"} />
                    <a href='/contact' >Content</a>
                    <a href='/about' children={"About"} />
                    <a href='/service' children={"Service"} />
                    <a href='/blog' children={"Blog"} />
                    <a href='/contact' children={"Contact"} />
                </div>
                <div className=' block md:hidden'>
                    {
                        !isOpen ? (
                            <div onClick={() => setISOpen(true)}>
                            Menu Icon
                        </div>) 
                        : 
                        (
                 <div onClick={() => setISOpen(false)}>
                           Close
                        </div>
                        )
                    }
                </div>
            </div>
            {
                isOpen && (
                    <div className='grid'>
                        <a href='home' children={"Home"} />
                        <a href='#' >Content</a>
                        <a href='#' children={"About"} />
                        <a href='#' children={"Service"} />
                        <a href='#' children={"Blog"} />
                        <a href='#' children={"Contact"} />
                    </div>
                )
            }
        </div>
    )
}
