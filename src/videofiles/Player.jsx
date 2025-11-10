import {useRef, useState,useEffect} from 'react'
import style from './video.module.css'
import { GiPlayButton,GiPauseButton } from "react-icons/gi";

const Player = (props) => {
    console.log(props);
    let {video,title}=props

    let videoRef=useRef()
    console.log(videoRef); //{current:undefined}

    let [play,setPlay]=useState(false) // to play / pause the video
    let [muteVideo,setMuteVideo]=useState(true)

    let playOrPause=()=>{
        if(play==true){
            videoRef.current.play()
        }
        else{
            videoRef.current.pause()
        }
        setPlay(!play) //if the user clicks and the intial value of play was true then it will become false ELSE if the initial value of play was false then it will become true
    }
    
    useEffect(()=>{
        if(videoRef.current){ // checking whether videoRef.current is undefined or whether some value exists inside it or not
            videoRef.current.play()
        }
    },[video,title])

    let muteOrUnmute=()=>{
        videoRef.current.muted=muteVideo //initially true
        setMuteVideo(!muteVideo)
    }
    
    return (
        <main className={style.playerContainer}>
            <h2 className={style.heading}>Video Player</h2>
            <video src={video} className={style.leftVideo} ref={videoRef} onClick={playOrPause}></video>
            <h2 className={style.heading}> {title}</h2>
            {/*<button onClick={playOrPause} className={style.btn}>{play ?<GiPlayButton /> :<GiPauseButton /> }</button>*/}  {/*{play ?"Play" :"Pause" } */}
            <button onClick={playOrPause} className={style.btn}>{play ?"Play" :"Pause" }</button>
            <button onClick={muteOrUnmute} className={style.btn}>{muteVideo ?"Mute" :"Unmute" }</button>
        </main>
    )
}

export default Player
