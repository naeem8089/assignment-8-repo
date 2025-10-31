import React from 'react';
import { FaGithub } from "react-icons/fa";
import logoImage from '../../assets/logo.png'
import { Link } from 'react-router';
const Navbar = () => {
    const links = <>
    <Link to='/'><li className="m-2">Home</li></Link>
    <Link to='instal'><li className="m-2">Installation</li></Link>
    
    </>
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm lg:px-10">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
           {links}
      </ul>
            </div>
          <Link to='/'> <div className='flex '>
             <img className='w-10 h-10' src={logoImage} alt="" />
            <a  className=" btn-ghost text-md text-purple-800 font-semibold py-1.5">HERO.IO</a>
           </div></Link>
        </div>
        <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
           {links}
            </ul>
        </div>
        <div onClick={() => window.open("https://github.com/naeem8089/assignment-8-repo", "_blank")} className="navbar-end">
            <a className="btn btn-primary text-white"><span><FaGithub /></span>Contribute</a>
        </div>

        </div>
        </div>
    );
};

export default Navbar;