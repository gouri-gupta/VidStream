import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    let navigator=useNavigate()

    let token=localStorage.getItem("TOKEN")
    console.log(token);

    let handleLogout=()=>{
        localStorage.removeItem("TOKEN")
        navigator('/login')
    }
    

    return (
        <nav>
            <div>
                <span>Users app</span>
            </div>

            {
                token ?
                <div className="regilogin">
                    <button onClick={handleLogout}>Logout</button>
                </div>:
                <div className='regilogin'>
                    <Link to="/register">Register</Link>
                    <Link to="/login">Login</Link>
                </div>
            }
            
        </nav>
    )
}

export default Navbar
