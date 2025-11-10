import { useState , useEffect} from "react"
import axios from '../modifiedaxios' //modified axios
import { useParams , useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const Editinfo = () => { 

     let [state , setState] = useState({
      title : "",
      thumbnailUrl : "",
      author : "",
      videoUrl : "",
      description : "",
      subscriber : ""
     })
     let {title , thumbnailUrl , author, videoUrl , description, subscriber} = state 
      
     let handleChange = (e)=>{
      let {name , value} = e.target 
      setState({...state , [name]:value})
     } 
      
     let parameter = useParams()
     console.log(parameter); // {id : '4'}
     let {id} = parameter
     
     useEffect(()=>{
       axios.get(`/videos/${id}`) 
       .then((response)=>{
          console.log(response.data); // {title : "..",..}
          setState(response.data)
       })
     },[])   

     let navigator = useNavigate()

     let handleSubmit = (e)=>{
      e.preventDefault()
      let payload = state  //Data to be updated 
      axios.put(`/videos/${id}` , payload)
      navigator("/videodata") 
      toast.success("Data updated successfully!")
     }


  return (
    <main className="content">
      <h1>Edit Videodata</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter title of video"
            name="title"
            value={title}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>ThumbnailUrl</label>
          <input
            type="text"
            placeholder="Enter thumbnailUrl of video"
            name="thumbnailUrl"
            value={thumbnailUrl}
          onChange={handleChange}
          />
        
        </div>

        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            placeholder="Enter author of video"
            name="author"
            value={author}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>VideoUrl</label>
          <input
            type="text"
            placeholder="Enter url of video"
            name="videoUrl"
            value={videoUrl}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows={5}
            cols={50}
            placeholder="Enter description of video"
            name="description"
            value={description}
          onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Subscriber</label>
          <input
            type="text"
            placeholder="Enter subscribers of video"
            name="subscriber"
            value={subscriber}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <button>Edit videodata</button>
        </div>
      </form>
    </main>
  )
}

export default Editinfo