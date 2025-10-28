import React from 'react';
import errorPage from '../../assets/error-404.png'

const ErrorPage = () => {
    return (
        <div className='text-center space-y-5'>
           <div>
            <img className='mx-auto mt-20' src={errorPage} alt="" />
           </div>
           <div className='space-y-3'>
            <h1 className='font-bold text-4xl'>Oops, page not found!</h1>
            <p className='text-gray-500'>The page you are looking for is not available.</p>
            <button className='btn btn-primary'>Go Back!</button>
           </div>
        </div>
    );
};

export default ErrorPage;