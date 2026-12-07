import client from "../supabase.js";

export default async function Register(req,res){
    try{
    const{user_email,user_id,first_name,last_name,user_role,
        password}=req.body;
    
    if(!user_email||!user_id||!first_name||!last_name||!password){
        return res.status(409).json({message:"missing values"});
    }else{
        const{data:da,error:er}=await client.auth.admin.createUser({
            email:user_email,password:password,
            user_metadata:{user_role:user_role,user_id:user_id,first_name:first_name,last_name:last_name}
            ,email_confirm:true});
        if(user_role=="finder"){
            const{data,error}=await client.schema("mmust_homes").from("users").insert({
            user_id:user_id,first_name:first_name,last_name:last_name,user_role:user_role,user_email:String(user_email).toLowerCase()}).select();
            console.log(data);
            console.log(error);
        }else{
            const{data,error}=await client.schema("mmust_homes").from("owners").insert({
            user_id:user_id,first_name:first_name,last_name:last_name,user_role:user_role,user_email:user_email}).select();
            console.log(data);
            console.log(error);
        }
        
        return res.status(200).json({message:"User has been created"});
    }
    }catch(error){
        console.log("error");
        return res.status(500).json({message:"Error was encountered"});
    }
}