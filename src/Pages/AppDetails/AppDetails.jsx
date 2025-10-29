import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { BiLike } from "react-icons/bi";

const AppDetails = () => {
    const { appId } = useParams();
    const id = parseInt(appId, 10); 
    const data = useLoaderData();
    
    const singleApp = data.find(app => app.id === id);

    if (!singleApp) {
        return <p>App not found</p>;
    }

    const { image, appName, title, size, reviews, ratingAvg, downloads, description } = singleApp;


    const sentences = description.split('. ').filter(Boolean); 
    const partLength = Math.ceil(sentences.length / 3);

    const part1 = sentences.slice(0, partLength).join('. ') + (sentences[partLength - 1]?.endsWith('.') ? '' : '.');
    const part2 = sentences.slice(partLength, partLength * 2).join('. ') + (sentences[partLength * 2 - 1]?.endsWith('.') ? '' : '.');
    const part3 = sentences.slice(partLength * 2).join('. ') + (sentences[sentences.length - 1]?.endsWith('.') ? '' : '.');

    return (
        <div className="p-6 lg:p-16 w-full">
            <div className='lg:flex gap-10'>
                <div className='w-full lg:w-1/3'>
                    <img src={image} alt={title} className='rounded-lg shadow-lg' />
                </div>
                <div className='w-full lg:w-2/3'>
                    <h1 className='font-bold text-2xl mb-2'>{appName}: {title}</h1>
                    <p className='mb-4'>Developed by <span className='text-purple-600 font-semibold'>productive.io</span></p>

                    <div className='flex space-x-6 mb-6'>
                        <div className='space-y-1 text-center'>
                            <p className='text-green-600 font-bold text-4xl'><FiDownload /></p>
                            <p className='text-sm text-gray-700'>Downloads</p>
                            <p className='font-bold text-2xl'>{downloads}</p>
                        </div>
                        <div className='space-y-1 text-center'>
                            <p className='text-yellow-500 font-bold text-4xl'><FaStar /></p>
                            <p className='text-sm text-gray-700'>Average Ratings</p>
                            <p className='font-bold text-2xl'>{ratingAvg}</p>
                        </div>
                        <div className='space-y-1 text-center'>
                            <p className='text-purple-600 font-bold text-4xl'><BiLike /></p>
                            <p className='text-sm text-gray-700'>Total Reviews</p>
                            <p className='font-bold text-2xl'>{reviews}</p>
                        </div>
                    </div>

                    <button className='btn btn-success text-white mb-6'>
                        Install Now ({size}MB)
                    </button>
                </div>
            </div>

            {/* DESCRIPTION */}
            <div className='mt-10'>
                <h2 className='text-xl font-semibold mb-4'>DESCRIPTION</h2>
                <p className='mb-2'>{part1}</p>
                <p className='mb-2'>{part2}</p>
                <p>{part3}</p>
            </div>
        </div>
    );
};

export default AppDetails;
