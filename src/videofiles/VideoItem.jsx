import React from 'react'
import style from './video.module.css'

const VideoItem = (props) => {
    console.log(props);
    let {item,setVideo,setTitle}=props
    console.log(item);

    let {thumbnailUrl,subscriber,title,videoUrl}=item
    
    let changeVideo=()=>{
        setVideo(videoUrl)
        setTitle(title)
    }
    
    return (
        <main>
            <div>
                <img src={thumbnailUrl} alt="" className={style.rightimg} onClick={changeVideo}/>
                <h2>{title}</h2>
                <p>{subscriber}</p>
            </div>
        </main>
    )
}

export default VideoItem
