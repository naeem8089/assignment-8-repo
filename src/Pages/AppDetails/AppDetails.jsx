import React, { useState, useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { BiLike } from "react-icons/bi";
import { addToStored, getStoredApp } from '../../utility/Installation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AppDetails = () => {
    const { appId } = useParams();
    const id = parseInt(appId, 10);
    const data = useLoaderData();
    
    const singleApp = data.find(app => app.id === id);
    const [installed, setInstalled] = useState(false);

    // 🔹 Refresh-safe check
    useEffect(() => {
        const storedApps = getStoredApp(); 
        setInstalled(storedApps.includes(id));
    }, [id]);

    if (!singleApp) return <p>App not found</p>;

    const { image, appName, title, size, reviews, ratingAvg, downloads, description, ratings } = singleApp;
    const max = Math.max(...ratings.map((r) => r.count));

    const sentences = description.split('. ').filter(Boolean);
    const partLength = Math.ceil(sentences.length / 3);
    const part1 = sentences.slice(0, partLength).join('. ') + (sentences[partLength - 1]?.endsWith('.') ? '' : '.');
    const part2 = sentences.slice(partLength, partLength * 2).join('. ') + (sentences[partLength * 2 - 1]?.endsWith('.') ? '' : '.');
    const part3 = sentences.slice(partLength * 2).join('. ') + (sentences[sentences.length - 1]?.endsWith('.') ? '' : '.');

    // 🔹 Install handler with toast
    const handleInstallation = appId => {
        const success = addToStored(appId);
        if (success) {
            setInstalled(true);

            // ✅ Success Toast
            toast.success("✅ App installed successfully!", {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "colored"
            });
        } else {
            // ❌ Error Toast
            toast.error("⚠️ Already installed!", {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "colored"
            });
        }
    };

    return (
        <div className="p-6 lg:p-16 w-full">
            {/* 🔹 Toast container রাখো শুধু একবার */}
            <ToastContainer />

            <div className='lg:flex gap-10'>
                <div className='w-full lg:w-1/3'>
                    <img src={image} alt={title} className='rounded-lg shadow-lg' />
                </div>
                <div className='w-full lg:w-2/3'>
                    <h1 className='font-bold text-2xl mb-2'>{appName}: {title}</h1>
                    <p className='mb-4'>Developed by <span className='text-purple-600 font-semibold'>productive.io</span></p>
                    <div className="border-b border-gray-300 my-4"></div>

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

                    {/* 🔹 Install button */}
                    <button 
                        onClick={() => handleInstallation(id)} 
                        className='btn btn-success text-white mb-6'
                        disabled={installed}
                    >
                        {installed ? "Installed" : `Install Now (${size}MB)`} 
                    </button>
                </div>
            </div>

            <div className="border-b border-gray-300 my-4"></div>

            <div>
                <div className="p-4 rounded-xl">
                    <h3 className="font-semibold mb-4 text-lg">Ratings</h3>
                    {ratings.map((rating) => (
                        <div key={rating.name} className="flex items-center mb-2">
                            <span className="w-16 text-sm text-gray-600">{rating.name}</span>
                            <div className="flex-1 h-5 rounded-full mx-2">
                                <div
                                    className="bg-orange-400 h-5"
                                    style={{ width: `${(rating.count / max) * 100}%` }}
                                ></div>
                            </div>
                            <span className="text-sm">{rating.count.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-b border-gray-300 my-4"></div>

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
