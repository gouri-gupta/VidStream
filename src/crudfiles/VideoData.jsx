import React, { useEffect, useState } from 'react'
import API from '../modifiedaxios'
import { MdModeEdit,MdDelete  } from "react-icons/md";
import { Link } from 'react-router-dom';

const VideoData = () => {

    let [videoInfo,setVideoInfo]=useState([])

    function getData(){
        API.get("/videos")
        .then((response)=>{
            console.log(response.data);
            setVideoInfo(response.data)
        })
    }

    useEffect(()=>{
        getData()
    },[])

    return (
        <section className="videoDataBlock">
            <h1>Video Data</h1>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Description</th>
                        <th>Subscriber</th>
                        <th>Update</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        videoInfo.map((value)=>{
                            return(
                                <tr key={value.id}>
                                    <td>{value.title}</td>
                                    <td>{value.author}</td>
                                    <td>{value.description}</td>
                                    <td>{value.subscriber}</td>
                                    <td className='icon'><Link to={`/editinfo/${value.id}`}><MdModeEdit/></Link></td>
                                    <td className='icon'><MdDelete /></td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </section>
    )
}

export default VideoData
