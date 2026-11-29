import Auth from "../auth/auth.js";
import { connectToMongoDB, disconnectFromMongoDB } from "../mongo.js"

export default async function KeyUpload(req,res){
    try {
        
    
    const{data:da}=await Auth(req);
    const{keys,house_name}=req.body;
    const cl=await connectToMongoDB();
    const db= cl.db("mmust_homes")
    const data=db.collection("mmust");
    const v=await data.insertOne({
        owner:da?.user_metadata?.user_id,
        keys:keys,
        name:house_name
    })
    console.log(v);
    await disconnectFromMongoDB();
    return res.status(200).json({message:"Keys uploaded"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"an error occured"})
    }

}