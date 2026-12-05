import client from "../supabase.js";
import { connectToMongoDB, disconnectFromMongoDB } from "../mongo.js"
import min_client_external from "../minio.js";

export default async function Get_all(req,res){
    const {data,error}=await client.schema("mmust_homes").from("houses").select("*").limit(10).order("created",{ascending:true})
    const keys=[]
    console.log(data);
    const cl=await connectToMongoDB();
    const db= cl.db("mmust_homes");
    const ke=db.collection("mmust");
    for(var x=0;x<data.length;x++){
        console.log(data[x].user_id,data[x].house_name)
        const d=await ke.findOne({owner:String(data[x].user_id),name:data[x].house_name},{_id:0})
        console.log(Object.values(d))
        const v=Object.values(d)
        const p=(Object.values(v[2]))
        const fre=[]
        for(var t=0;t<p.length;t++){
            const res=await min_client_external.presignedGetObject('mmustimages',p[t],3600)
            console.log(res)
            fre.push(res)
        }
        keys.push(fre);
        console.log(fre)
        
    }
    console.log(keys);
    return res.status(200).json({message:"houses fetched",data:data,keys:keys})
    
}