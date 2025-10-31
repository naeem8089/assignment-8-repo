import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredApp } from '../../utility/Installation';
import InstalledApps from '../Installed/InstalledApps ';

const Instal = () => {
    const data = useLoaderData();
    const [appInstal, setAppInstal] = useState([]);
    const [sortOption, setSortOption] = useState('');

    const loadInstalledApps = () => {
        const storedData = getStoredApp();
        const myInstal = data.filter(app => storedData.includes(app.id));
        setAppInstal(myInstal);
    };

    useEffect(() => {
        loadInstalledApps();
    }, [data]);

    const sortedApps = [...appInstal].sort((a, b) => {
        if (sortOption === 'size-asc') return a.size - b.size;
        if (sortOption === 'size-desc') return b.size - a.size;
        return 0;
    });

    return (
        <div>
            <div className='text-center mt-8'>
                <h1 className='text-3xl font-bold'>Your Installed Apps</h1>
                <p className='text-sm text-gray-600'>
                    Explore All Trending Apps on the Market developed by us
                </p>
            </div>

            <div className='mt-6 mx-5 flex justify-between items-center'>
                <h1 className='text-xl font-semibold'>
                    {appInstal.length} Apps Found
                </h1>

                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn m-1">Sort Apps</div>
                    <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><button onClick={() => setSortOption('size-asc')}>Smallest Size</button></li>
                        <li><button onClick={() => setSortOption('size-desc')}>Largest Size</button></li>
                    </ul>
                </div>
            </div>

            <InstalledApps apps={sortedApps} setApps={setAppInstal}></InstalledApps>
        </div>
    );
};

export default Instal;
