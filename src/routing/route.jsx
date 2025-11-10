import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout'
import Addinfo from '../crudfiles/Addinfo'
import Editinfo from '../crudfiles/Editinfo'
import Notfound from '../crudfiles/Notfound'
import VideoData from '../crudfiles/VideoData'
import Video from '../videofiles/Video'
import AllVideos from '../searchfiles/AllVideos'
import Login from '../authentication/Login'
import Register from '../authentication/Register'
import PrivateRoute from '../authentication/PrivateRoute'



export let crudpath=createBrowserRouter([
    {
        path:'/',
        element:<Layout></Layout>,
        children:[
            {
                path:'/addinfo',
                element:<PrivateRoute><Addinfo></Addinfo></PrivateRoute>
            },
            {
                path:'/editinfo/:id',
                element:<Editinfo></Editinfo>
            },
            {
                path:'/videodata',
                element:<PrivateRoute><VideoData></VideoData></PrivateRoute>
            },
            {
                path:'/videos',
                element:<PrivateRoute><Video></Video></PrivateRoute>
            },
            {
                path : '/allvideos',
                element : <PrivateRoute><AllVideos/></PrivateRoute>
            },
            {
                path : '/register',
                element : <Register/>
            },
            {
                path : '/login',
                element : <Login/>
            },
            {
                path:'*',
                element:<Notfound></Notfound>
            }
        ]
    }
])

const route = () => {
    return (
        <div>
            
        </div>
    )
}

export default route
