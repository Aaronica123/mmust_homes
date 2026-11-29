import axios from "axios";
import { client } from "./supabase";
const axios_client=axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL,
    withCredentials:true,
    
});
export default axios_client;
axios_client.interceptors.request.use(async(value)=>{
    const data=await client?.auth?.getSession();
    value.headers.Authorization=data?.data?.session?.access_token
    value.withCredentials=true;
    return value;
})