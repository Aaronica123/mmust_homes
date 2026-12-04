import client from "../supabase.js";
import min_client from "../minio.js";
import Auth from "../auth/auth.js";
export default async function House(req,res){
    const {data}=await Auth(req);
    try{
    const{house_coordinates,house_location}=req.body;    
    if(house_coordinates.lat>90||house_coordinates.lat<-90||house_coordinates.long>180||house_coordinates.long<-180){
        return res.status(409).json({message:"check coordinates"});
    }else{
        const{house_available,house_name,house_type,services,rent}=req.body;
        const degrees={
            lat:house_coordinates.lat,
            long:house_coordinates.long
        };
       const se = {};

const f=Object.entries(services).forEach(([key, value]) => {
  if (value === true || value === 'true') {
    se[key] = key; 
    console.log(se)       
  }
});

        console.log(se)
       
        const{data:da,error}=await client.schema("mmust_homes").from("houses").insert({
            user_id:data.user_metadata.user_id,
            house_name:house_name,
            house_location:house_location,
            house_type:house_type,
            house_coordinates:degrees,
            house_available:Number(house_available),
            services:se,
            amount:rent
            
        }).select().then((da)=>{
            console.log(da);
            return res.status(200).json({message:"house added"})
        })
        

        console.log(da)
        console.log(error)
        
    }
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Error occured"});
    }
}
