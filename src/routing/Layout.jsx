import React from 'react'
import Navbar from '../crudfiles/Navbar'
import { NavLink, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
    return (
        <>
            <Navbar></Navbar>
            <Toaster></Toaster>
            <main className='layout'>
                <section className='sidebar'>
                    <ul>
                        <li><NavLink to='/addinfo' style={({ isActive }) => {
                            return {
                                color: isActive ? "#5585b5" : "#ffffff",
                                backgroundColor: isActive ? "#ffffff" : "#5585b5",
                                border: isActive ? "1px solid #5585b5" : ""
                            }
                        }}>Add Info</NavLink></li>
                        <li><NavLink to='/videodata' style={({ isActive }) => {
                            return {
                                color: isActive ? "#5585b5" : "#ffffff",
                                backgroundColor: isActive ? "#ffffff" : "#5585b5",
                                border: isActive ? "1px solid #5585b5" : ""
                            }
                        }}>Video Data</NavLink></li>
                        <li><NavLink to='/videos' style={({ isActive }) => {
                            return {
                                color: isActive ? "#5585b5" : "#ffffff",
                                backgroundColor: isActive ? "#ffffff" : "#5585b5",
                                border: isActive ? "1px solid #5585b5" : ""
                            }
                        }}>Videos</NavLink></li>
                        <li>
                            <NavLink to='/allvideos' style={({ isActive }) => {
                                return {
                                    color: isActive ? "#5585b5" : "#ffffff",
                                    backgroundColor: isActive ? "#ffffff" : "#5585b5",
                                    border: isActive ? "1px solid #5585b5" : ""
                                }
                            }}>AllVideos</NavLink>
                        </li>
                    </ul>
                </section>
                <Outlet />
            </main>
        </>
    )
}

export default Layout
