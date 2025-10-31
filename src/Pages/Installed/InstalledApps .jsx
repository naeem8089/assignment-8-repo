import React, { useState } from 'react';
import { FiDownload } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { removeFromStored } from '../../utility/Installation';
import toast from 'react-hot-toast'; // 🔹 Add this import

const InstalledApps = ({ apps, setApps }) => {
    const [disabledIds, setDisabledIds] = useState([]);

    const handleUninstall = (appId) => {
        removeFromStored(appId); 
        setApps(prev => prev.filter(app => app.id !== appId)); 
        setDisabledIds(prev => [...prev, appId]); // button disable
        toast.success("❌ App uninstalled successfully!"); 
    };

    return (
        <div>
            {apps.map(app => (
                <div key={app.id} className='bg-base-200 rounded-2xl mx-4 my-3 p-4'>
                    <div className='flex justify-between items-center'>
                        <div className='flex space-x-4 items-center'>
                            <img className='w-20 h-20 rounded-lg' src={app.image} alt={app.title} />
                            <div>
                                <h2 className='font-semibold text-xl'>{app.appName}: {app.title}</h2>
                                <div className='flex space-x-6 mt-2'>
                                    <div className='flex items-center space-x-1 text-green-600 font-medium'>
                                        <FiDownload /> 
                                        <p>{app.downloads}</p>
                                    </div>
                                    <div className='flex items-center space-x-1 text-orange-500 font-medium'>
                                        <FaStar /> 
                                        <p>{app.ratingAvg}</p>
                                    </div>
                                    <div className='flex items-center space-x-1 text-gray-600 font-medium'>
                                        <p>{app.size} MB</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            className='btn btn-success btn-sm'
                            onClick={() => handleUninstall(app.id)}
                            disabled={disabledIds.includes(app.id)}
                        >
                            {disabledIds.includes(app.id) ? "Uninstalled" : "Uninstall"}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default InstalledApps;
