import axios from "axios";

const API=axios.create(
    {
        baseURL:"http://localhost:4000"
    }
)

export default API

//axios.create -> modify the axios
//it is creating another axios instance
