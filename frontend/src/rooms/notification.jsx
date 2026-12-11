import { useState } from "react"
import im1 from "./im1.png"
import { Progress, Radio, Select, Text, TextArea, TextField } from "@radix-ui/themes"
import { RadioGroup } from "radix-ui"
import { Edit, File, FileEdit } from "lucide-react"
export default function Create_Notification(){
  const[data,setdata]=useState({title:"",describe:"",category:"",house:""})
  const [tr,settr]=useState(0);
 
  const datachange=(e)=>{
    const{name,value}=e.target;
    console.log(name)
    console.log(value)
    setdata((data)=>({
      ...data,
      [name]:value
    }))
    tra();

  }
  const tra=()=>{
    const p=Object.values(data);
    var count=0;
    console.log("values")
    console.log(p);
    for(var y=0;y<p.length;y++){
      if(p[y].length>0){
        count+=1;
      }
    }
    console.log(count)
    if(count==1){
       settr(25);
    }else if(count==2){
      settr(50)
    }else if(count==3){
      settr(75)
    }else if(count==4){
      settr(100)
    }else{
      settr(0)
    }
   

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
                          Create your notification and convery your message now
                        </Text>
                <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",marginTop:"10px"}}>
                    
                    <div style={{width:tr==0?"0%":tr<=25?"25%":tr<=50?"50%":tr<=75?"75%":"100%",justifyContent:'right',alignItems:"flex-end",display:'flex'}}>
                      <Text style={{marginRight:tr<=75?"-20px":"-10px"}}>{`${tr}%`}</Text>
                    </div>
                    <Progress value={tr} size={"2"}
                    color={tr<=25?"red":tr<=50?"orange":tr<=75?"yellow":"green"}></Progress>
                    </div>
                   
                </div>
                
                  <form action={check} style={{display:"flex",flexDirection:'column',width:"100%", padding:"15px",height:"100%"}}>
                     <Text size={"5"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
           Notification Form
            </Text>
                    <div style={{display:"flex",flexDirection:"column",height:"100%",gap:"15px",marginTop:"5px"}}>
                    <div style={{width:"100%",display:"flex",flexDirection:"column",gap:'3px'}}>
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
                       <div style={{width:"100%",display:"flex",flexDirection:"column",gap:'3px'}}>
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
                    <div style={{width:"100%",display:"flex",flexDirection:"column",gap:'3px'}}>
                    <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose Notification Type
            </Text>
                    <div style={{width:'100%',justifyContent:"space-between",display:"flex",flexDirection:'row'}}>
                      <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="survey"} id="plan-premium" value="survey"/>
                    <label>Premium</label>
                    </div>
                      <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="alert"} id="plan-basic" value="alert"/>
                    <label>Alert</label>
                    </div>
                    <div style={{display:'flex',flexDirection:"row"}}>
                    <input type="radio" onChange={datachange} name="category" checked={data.category=="notify"} id="plan-standard" value="notify"/>
                    <label>Notify</label>
                    </div>
                    
                    </div>
                    </div>
             <div style={{width:"100%",display:"flex",flexDirection:"column",gap:'3px'}}>
                    <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose Notification Type
            </Text>        
            <select name="house" onChange={datachange} style={{border:"solid 1px #D8D0C5",borderRadius:"5px",background:"#EAE4DA"}} >
            <option value={""}>Choose city</option>
            <option value={"Nairobi"}>Nairobi</option>
            <option value={"Mombasa"}>Mombasa</option>
            <option value={"Kakamega"}>Kakamega</option>
            <option value={"Nakuru"}>Nakuru</option>
            <option value={"Kisumu"}>Kisumu</option>
        </select>
        </div>
        </div>
                    {/* <button  style={{width:"100%",height:"fit-content",background:"blue",padding:"5px",borderRadius:"5px"}} type="button">Check</button> */}
                    <button type="submit" style={{background:"#2B3437",display:"flex",position:"relative",width:"100%",bottom:"-5px",justifyContent:"center",padding:"5px",border:"solid 1px #EAE4DA",borderRadius:"5px"}} 
                    >
         <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF",letterSpacing:"1px"}}>
                  Confirm
                  </Text> 
        </button>
                  </form>

                
                
    </div>
    </>)
}