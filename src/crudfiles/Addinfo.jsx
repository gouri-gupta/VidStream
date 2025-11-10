import React, { useState } from 'react'
import modifiedaxios from '../modifiedaxios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Addinfo = () => {

    let [state,setState]=useState({
        title:"",
        thumbnailUrl:"",
        author:"",
        videoUrl:"",
        description:"",
        subscriber:""
    })

    let {title,thumbnailUrl,author,videoUrl,description,subscriber}=state

    let handleChange=(e)=>{
        let {name,value}=e.target
        setState({...state,[name]:value})
    }

    let navigator=useNavigate()

    let handleSubmit=(e)=>{
        e.preventDefault()
        let payload=state //Data to be sent ot the server
        modifiedaxios.post("/videos",payload)
        navigator('/videodata')
        toast.success("Videodata added successfully")
    }

    return (
        <main className="content">
            <h1>Add video data</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label >Title</label>
                    <input type="text" placeholder='Enter title of the video' name='title' value={title} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >ThumbnailURL</label>
                    <input type="text" placeholder='Enter thumbnailurl of the video' name='thumbnailUrl' value={thumbnailUrl} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Author</label>
                    <input type="text" placeholder='Enter author of the video' name='author' value={author} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Video URL</label>
                    <input type="text" placeholder='Enter url of the video' name='videoUrl' value={videoUrl} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Description</label>
                    <textarea type="text" placeholder='Enter description of the video' name='description' value={description} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <label >Subscriber</label>
                    <input type="text" placeholder='Enter subscribers of the video' name='subscriber' value={subscriber} onChange={handleChange}/>
                </div>

                <div className="form-group">
                    <button>Add videodata</button>
                </div>
            </form>
        </main>
    )
}

export default Addinfo
