import React from 'react';
import bannerImage from '../../assets/hero.png'
import { FcGoogle } from "react-icons/fc";
import { PiAppStoreLogoThin } from "react-icons/pi";

const Banner = () => {
    return (
        <div className=' text-center'>
        <div className=' text-5xl font-bold mt-10'>
             <h1>We Build <br /><span className='text-purple-600'>Productive</span> Apps</h1>
            </div>
            <p className='text-gray-500 my-5 '>AtHERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br/>Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='space-x-8 my-3 '>
                <button onClick={() => window.open("https://www.google.com", "_blank")} className='btn'><span className='text-2xl'><FcGoogle /></span>Google Play </button>
                <button  onClick={() => window.open("https://apps.apple.com/", "_blank")} className='btn'><span className='text-2xl bg-blue-400 rounded-sm'><PiAppStoreLogoThin /></span>App Store</button>
            </div>
            <div>
                <img className='mx-auto mt-5 w-4/8' src={bannerImage} alt="" />
                
            </div>
            <div className=' w-full lg:h-64 space-y-8 bg-gradient-to-r from-purple-700 to-blue-600 '>
                <h1 className='pt-10 text-3xl font-semibold text-white'>
                    Trusted by Millions, Built for You
                </h1>
                <div className='space-y-8 lg:flex text-center justify-center lg:space-x-12'>
                <div>
                    <p className='text-white text-sm'>Total Downloads</p>
                    <h1 className='text-white text-4xl font-bold'>29.6M</h1>
                    <p className='text-white'>21% more than last month</p>
                </div>
                <div>
                    <p className='text-white text-sm'>Total Reviews</p>
                    <h1 className='text-white text-4xl font-bold'>906K</h1>
                    <p className='text-white'>46% more than last month</p>
                </div>
                <div>
                    <p className='text-white text-sm'>Active Apps</p>
                    <h1 className='text-white text-4xl font-bold'>132+</h1>
                    <p className='text-white'>31 more will Launch</p>
                </div>
                </div>
            </div>
                    </div>
    );
};

export default Banner;