import React from 'react';
import Navbar from '../../Components/Header/Navbar';
import { Outlet } from 'react-router';

import { Toaster } from 'react-hot-toast';
import Footer from '../../Components/footer/footer';

const Root = () => {
    return (
        <div className="min-h-screen flex flex-col bg-base-100">
           
            <Navbar />
            <main className="flex-grow">
             <Outlet></Outlet>
            </main>
            <Footer></Footer>
              <Toaster position="top-center" reverseOrder={false} />
        </div>
       
    );
};

export default Root;
