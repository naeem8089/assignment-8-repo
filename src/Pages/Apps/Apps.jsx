import React, { Suspense,  useState } from 'react';
import App from '../App/App';

const Apps = ({data}) => {
    const [allApps, setAllApps] = useState([]);
    
    return (
        <div>
           <h1 className='mt-10 text-center font-bold text-4xl py-1 '>Trending Apps</h1>
           <p className='my-2 text-center font-s text-sm py-1 text-gray-400'>Explore All Trending Apps on the Market developed by us</p>
           <Suspense fallback={<span>loading ...</span>
           }>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p7-3 space-y-7'>            {
                data.map((singleApp)=>
                <App 
                key={singleApp.id}
                singleApp={singleApp}
                ></App>)
            }</div>

           </Suspense>
          <div className='w-full text-center p-4'>
             <button className='btn btn-primary'>Show All</button>
          </div>
           
        </div>
    );
};

export default Apps;