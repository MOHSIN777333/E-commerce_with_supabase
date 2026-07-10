
import React from 'react'
import { Heart, Menu, Search } from 'lucide-react'
import { MdOutlineShoppingBag } from "react-icons/md";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="
            flex justify-between items-center
            fixed
            top-4 left-1/2 -translate-x-1/2
            w-[95%] max-w-7xl
            p-4
            rounded-full
            border border-white/10
            bg-black/20
            backdrop-blur-xl
            shadow-lg
            transition-all duration-300
            z-50
            md:top-0
            md:left-0
            md:translate-x-0
            md:w-full
            md:max-w-none
            md:rounded-none
            md:border-0
            
">
            <div className="flex text-center gap-5">
                <Menu className='cursor-pointer md:hidden' />
                <h2 className='cursor-pointer font-medium md:text-[oklch(48.8%_0.243_264.376)]' > YourChoise</h2 >
                <nav className=' hidden md:flex md:text-center md:gap-2'>
                    <Link className=' text-[oklch(48.8%_0.243_264.376)]  cursor-pointer'>Home</Link>
                    <Link className=' cursor-pointer hover:text-[oklch(48.8%_0.243_264.376)] '>Collections</Link>
                    <Link className=' cursor-pointer hover:text-[oklch(48.8%_0.243_264.376)] '
                    >Sustainability</Link>
                    <Link className=' cursor-pointer hover:text-[oklch(48.8%_0.243_264.376)] '
                    >Atetier</Link>
                </nav>

            </div>
            <div className="hidden md:flex md:justify-center md:items-center md:gap-5">
                <div className=" 
                    flex
                    top-4 left-1/2 
                    p-2 rounded-full
                    border border-white/10
                    bg-black/20
                    backdrop-blur-xl
                    shadow-lg
                    ">
                    <Search />
                    <input type="text" placeholder='search collection...' className='outline-0' />
                </div>
                <Heart className='cursor-pointer' />
                <MdOutlineShoppingBag className='font-bold text-2xl cursor-pointer' />
            </div>
            <MdOutlineShoppingBag className='font-bold text-2xl cursor-pointer md:hidden' />


        </header >
    )
}

export default Navbar