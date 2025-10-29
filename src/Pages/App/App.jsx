import React from 'react';
import { MdStarRate } from "react-icons/md";
import { MdFileDownload } from "react-icons/md";
import { Link } from 'react-router';

const App = ({singleApp}) => {
    const {id, image, appName, ratingAvg, downloads} = singleApp
    
    return (

        <Link to={`appDetails/${id}`}>
           <div className="card bg-base-100 w-70 h-[360px] shadow-sm mx-auto transition-transform duration-300 hover:scale-105">
            <figure>
                <img className='p-4 w-full rounded-3xl'
                src={image}
                alt="Shoes" />
            </figure>
            <div className=" mb-3 mx-3">
                <h2 className="card-title mb-2">{appName}</h2>
                
                <div className="card-actions justify-between">
                    <p className='bg-green-100 px-3 py-2 rounded-lg flex text-green-600 font-semibold text-lg'><span className='mt-2 mx-1'><MdFileDownload /></span>{downloads}</p>
                    <p className=' bg-orange-100 px-3 py-2 rounded-lg flex text-orange-600 font-semibold text-lg'><span className='mt-1 mx-1'><MdStarRate /></span >{ratingAvg}</p>
                
                </div>
            </div>
            </div>
        
        </Link>
     
    );
};

export default App;