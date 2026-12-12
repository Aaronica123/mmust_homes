import axios from "axios";

const axc=axios.create({
    withCredentials:true,
    baseURL:"http://localhost:5041/api"
})
export default axc;