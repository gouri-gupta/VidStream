import { useEffect, useState } from "react"
import Search from "./Search"
import axios from '../modifiedaxios'
import Displaydata from "./Displaydata"

const AllVideos = () => { 
    
    let [state , setState] = useState([])
    let [searchTerm , setSearchTerm] = useState("") 

    let handleSearch = (term)=>{ //term => the term that user is searching for
           setSearchTerm(term)  
    } 

    let fetchData =async ()=>{
        let response =await axios.get("/videos")
        console.log(response.data); // [{..},{..},{..}]
        setState(response.data)
    } 

    useEffect(()=>{
         fetchData()
    },[])  

    let filteredData=state.filter((value)=>{
        if(searchTerm==""){
            return value
        }
        else if(value.title.toLowerCase().includes(searchTerm.toLowerCase())){
            return value
        }
    }).map((video)=>{
        return <Displaydata video={video} key={video.id}></Displaydata>
    })

  return (
    <>
        <Search handleSearch={handleSearch}/>
        {state==[] ? "No video data" :filteredData}
    </>
  )

}

export default AllVideos