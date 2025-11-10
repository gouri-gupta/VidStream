import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'


const Login = () => {

    let [loginData,setLoginData]=useState({
        email:"",
        password:"",
        token:uuidv4()
    })

    let {email,password,token}=loginData

    let handleChange=(e)=>{
        let {name,value}=e.target
        setLoginData({...loginData,[name]:value})
    }

    let navigator=useNavigate()

    let handleSubmit=async (e)=>{
        e.preventDefault()
        let response=await axios.get("http://localhost:8000/registeredUsers")
        let {data}=response

        let filteredData=data.filter((user)=>{
            return (user.email===loginData.email && user.password===loginData.password)
        })

        //Data gets filtered out only when correct credentials
        //i.e when the given credentials match with data in server

        if(filteredData.length>0){ //user has successfully logged in
            navigator("/videodata")
            localStorage.setItem("TOKEN",token)
            toast.success("Logged in successfully")
        }
        else{
            navigator("/register")
            toast.error("Soemthing went wrong ...")
        }
    }

    return (
        <main className="content">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label >Email</label>
                    <input type="email" placeholder='Enter email' name='email' value={email} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label >Password</label>
                    <input type="password" placeholder='Enter password' name='password' value={password} onChange={handleChange} />
                </div>


                <div className="form-group">
                    <button>Login</button>
                </div>
            </form>
        </main>
    )
}

export default Login
