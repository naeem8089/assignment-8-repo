import React from 'react';
import {
    createBrowserRouter,
//   RouterProvider,
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
// import AppPage from '../Pages/AppPage/AppPage';
import AppDetails from '../Pages/AppDetails/AppDetails';
import Instal from '../Pages/Instal/Instal';
// import About from '../Pages/About/About';

export const router = createBrowserRouter ([
  {
    path : "/",
    Component: Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index : true,
            loader:()=>fetch('/appsData.json'),
            path:"/",
            Component: Home
        },
        {
          path:'instal',
          loader:()=>fetch('/appsData.json'),
          Component:Instal
        },  {
          path:'/appDetails/:appId',
          loader:()=>fetch('/appsData.json'),
          Component: AppDetails
          
        },

    ]
  },
]);
