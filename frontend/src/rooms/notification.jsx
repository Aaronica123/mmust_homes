import { useState } from "react"
import im1 from "./im1.png"
import { Radio, Select, Text, TextArea, TextField } from "@radix-ui/themes"
import { RadioGroup } from "radix-ui"
import { Edit, File, FileEdit } from "lucide-react"
export default function Create_Notification(){
  const[data,setdata]=useState({title:"",describe:"",category:"",house:""})
  
 
  const datachange=(e)=>{
    const{name,value}=e.target;
    console.log(name)
    console.log(value)
    setdata((data)=>({
      ...data,
      [name]:value
    }))
  }
  const check=()=>{
   
    console.log(data)
  }

    return(<>
    
    <div style={{width:"100%",height:"100%",display:'flex',flexDirection:"column"}}>
    <div
      style={{
        padding:"15px",
        
        width: "100%",
        height: "fit-content",
        display: "flex",
        flexDirection: "column",
        border:"none",
    
        // --- header background image design (the only change) ---
        backgroundColor: "#F8F3EE",
        backgroundImage: `
          linear-gradient(to right, #F8F3EE 30%, rgba(248,243,238,0) 90%),
          linear-gradient(to top,   #F8F3EE 0%,  rgba(248,243,238,0) 55%),
          linear-gradient(rgba(248,243,238,0.35), rgba(248,243,238,0.35)),
          url(${im1})
        `,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right top",
        backgroundSize: "100% 100%, 100% 100%, 100% 100%, 70% auto",
      }}
    >
           
                <Text size={"7"} weight={"regular"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
                            Welcome back
                        </Text>
                        <Text size={"2"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
                            Are you looking for a house or seeking to explore one. Worry no more, find your house today.
                        </Text>
                <div style={{display:"flex",flexDirection:"column",width:"100%",height:"fit-content",marginTop:"10px",gap:"5px"}}>
                
                </div>
                   
                </div>
                
                  <form style={{display:"flex",flexDirection:'column',width:"100%", padding:"15px"}}>
                    <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                    <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Create Title
            </Text>
                    <TextField.Root
                    onChange={datachange}
                    name="title"
                    value={data.title}
                    placeholder="Create the Title"
                    required
                      >
                        
                        
                      </TextField.Root> 
                      </div>   
                       <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                    <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
           Describe Notification
            </Text>
                    <TextArea size={"3"} style={{height:"200px"}}
                    onChange={datachange}
                    name="describe"
                    value={data.describe}
                    placeholder="Describe the notification"
                    required>

                    </TextArea>
                    </div>
                    <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                    <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose Notification Type
            </Text>
                    <div style={{width:'100%',justifyContent:"space-between",display:"flex",flexDirection:'row'}}>
                      <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="survey"} id="plan-premium" value="survey"/>
                    <label for="plan-premium">Premium</label>
                    </div>
                      <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="alert"} id="plan-basic" value="alert"/>
                    <label for="plan-basic">Alert</label>
                    </div>
                    <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="notify"} id="plan-standard" value="notify"/>
                    <label for="plan-standard">Notify</label>
                    </div>
                    
                    </div>
                    </div>
            <select name="house" onChange={datachange} style={{border:"solid 1px #D8D0C5",borderRadius:"5px",background:"#EAE4DA"}} >
            <option value={""}>Choose city</option>
            <option value={"Nairobi"}>Nairobi</option>
            <option value={"Mombasa"}>Mombasa</option>
            <option value={"Kakamega"}>Kakamega</option>
            <option value={"Nakuru"}>Nakuru</option>
            <option value={"Kisumu"}>Kisumu</option>
        </select>
                    <button onClick={check} type="button">Check</button>
                    
                  </form>

                
                
    </div>
    </>)
}