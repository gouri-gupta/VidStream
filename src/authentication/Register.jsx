import {useState} from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    let [registeredUsers,setRegisteredUsers]=useState({
        email:"",
        password:"",
        image:""
    })

    let {email,password,image}=registeredUsers

    let handleChange=(e)=>{
        let {name,value}=e.target
        setRegisteredUsers({...registeredUsers,[name]:value})
    }

    let navigate=useNavigate()

    let handleSubmit=(e)=>{
        e.preventDefault()
        let payload=registeredUsers
        axios.post("http://localhost:8000/registeredUsers",payload)
        navigate('/login')
        toast.success("Registered Successfully")
    }

    return (
        <main className="content">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label >Email</label>
                    <input type="email" placeholder='Enter email' name='email' value={email} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Password</label>
                    <input type="password" placeholder='Enter password' name='password' value={password} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Profile Pic</label>
                    <input type="text" placeholder='Enter url of the image' name='image' value={image} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <button>Register</button>
                </div>
            </form>
        </main>
    )
}

export default Register
