import {useEffect,useState} from 'react'
import Player from './Player'
import VideoItem from './VideoItem'
import style from './video.module.css'
import axios from 'axios'


const Video = () => {

    let [state,setState]=useState([])
    let [video,setVideo]=useState("http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4")
    let [title,setTitle]=useState("Big Buck Bunny")

    async function getData(){
        let response= await axios.get("http://localhost:4000/videos")
        console.log(response);
        console.log(response.data);
        setState(response.data)
    }

    useEffect(()=>{
        getData()
    },[])

    return (
       
        <main className={style.videoBlock}>
            <aside className={style.left}>
                <Player video={video} title={title}></Player>
            </aside>
            <aside className={style.right}>
                {
                    state.map((item)=>{
                        console.log(item);
                        return <VideoItem key={item.id} item={item} setVideo={setVideo} setTitle={setTitle}></VideoItem>
                    })
                }
            </aside>
        </main>
        
    )
}

export default Video
