import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from "../assets/Logo.svg"

const Nav = () => {
  return (
    <div className='bg-[#232536] p-[25px] pl-60  pr-60 flex justify-between text-white'>
        <div>
            <img src={logo} alt="" />
        </div>
        <div className='flex gap-14'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink>Service</NavLink>
        <NavLink>Career</NavLink>
        <NavLink>Blog</NavLink>
        <NavLink>Contact us</NavLink>
        <NavLink>Clone project</NavLink>
        </div>
    </div>
  )
}

export default Nav