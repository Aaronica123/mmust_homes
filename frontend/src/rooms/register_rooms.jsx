import { useState } from "react"
import axios_client from "../axios/axios";
import {Card, Checkbox, CheckboxCards,Separator,TextField} from "@radix-ui/themes"
import profile from "../forms/images/profile.png"
import { Bed, DollarSign, Eye, EyeClosed, Home, House, IdCard, ImageUp, Lock, Mail, MapPin, MoveLeft, Plane, User } from "lucide-react";
import { Avatar,Text } from "@radix-ui/themes";
import { useRef } from "react";
import im1 from "./im1.png";
export default function Register(){
    const[file,setfile]=useState(null);
    const[keys,setkeys]=useState({})
    const fileInputRef = useRef(null)
    const [prj,setprj]=useState([])
    const [percent,setp]=useState({im1:0,im2:0,im3:0})
    const [services,setservices]=useState({wifi:false,security:false,discount:false,accessibility:false});
    const[item,setitem]=useState({name:"",type:"",available:"",rent:0})
    const[location,setlocation]=useState({city:"",town:""})
    const[coordinates,setcoordinates]=useState({lat:"",long:""})
    const[track,settrack]=useState({current:1,back:false,next:true})
    const Kakamega=["Sichirai","Lurambi","Koromatangi","Jua Kali"]
    const Nairobi=["Ruaraka","Juja","Westlands"]
    const Nakuru=["flamingo","Town"]

    const check_track=(id)=>{
        const v=track.current;
        if(id==1){
            if(track.current>1){
                settrack((data)=>({
                    ...data,
                    current:v-1,
                    back:true
                }))
            }else{
                settrack((data)=>({
                    ...data,
                    current:1,
                    back:false
                }))
            }
            return;
        }else if(id==2) {
            if(track.current<3){
                settrack((data)=>({
                    ...data,
                    current:v+1,
                    next:true
                }))
            }else{
                settrack((data)=>({
                    ...data,
                    current:3,
                    next:false
                }))
            }
        }
    }
    const nav=()=>{
        const options = {
  enableHighAccuracy: true, // Try for GPS-level accuracy
  timeout: 5000,            // Wait max 5 seconds
  maximumAge: 0             // Do not use a cached position
};

navigator.geolocation.getCurrentPosition((val)=>{setcoordinates({lat:val.coords.latitude,long:val.coords.longitude});alert("Location captured")}, (error)=>{
    console.log(error);
    alert("Sorry could not fetch your current location")
}, options);
    }
    const item_change=(e)=>{
        const {name,value}=e.target
        setitem((data)=>({
            ...data,
            [name]:value
        }))
        console.log(item)
    }
    const location_change=(e)=>{
        const{name,value}=e.target;
        setlocation((data)=>({
            ...data,
            [name]:value
        }))
    }
    const services_change=(e)=>{
        const{name,checked}=e.target;
        setservices((data)=>({
            ...data,
            [name]:checked
        }))
        console.log(services)
    }
    const change=(e)=>{
        
        const value=e.target.files;
        setfile(value)
        const ay=[]
        for(var val=0;val<value.length;val++){
            ay.push(URL.createObjectURL(value[val]));

        }
        setprj(ay);
    }
    const upload=async()=>{
        const f=new FormData();
        for(var x=0; x<file?.length;x++){
            f.append("mmustimages",file[x])
        }
        console.log(file)
        const data=await axios_client.post('/api/upload_house',f);
        setkeys(data.data.keys)
        for(var x1=0;x1<data.data.path.length;x1++){
            await uploadWithProgress(data.data.path[x1],file[x1],setp,x1).then(()=>{
                if(x1==0){
                     setp((data)=>({...data,im1:0}))
                }else if(x1==1){
                     setp((data)=>({...data,im2:0}))
                }else if(x1==2){
                     setp((data)=>({...data,im3:0}))
                }
                prj.forEach((v)=>{
                    URL.revokeObjectURL(v);
                })
            })
        }
        if(data.status==200){
            
            console.log(data.data);
            setprj([]);
            setfile(null);
            fileInputRef.current.value=''
            return;
        }else{
            alert("an error occured");
            console.log(data.data);
            return;
        }
    }
    const uploadWithProgress = (uploadUrl, file, setp,index) => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()

       
        xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
                const percent = (e.loaded / e.total) * 100
                if(index==0){
                    setp((data)=>({...data,im1:percent}))}
                else if(index==1){

                    setp((data)=>({...data,im2:percent}))}
                else if(index==2){
                    setp((data)=>({...data,im3:percent}))}
            }
        })
        xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response)
            else reject(new Error(`Upload failed: ${xhr.status}`))
        })
        xhr.addEventListener('error', () => reject(new Error('Network error')))

        xhr.open('PUT', uploadUrl)
        xhr.setRequestHeader('Content-Type', file.type)
        xhr.send(file)
    })
}
const create=async()=>{
    console.log(coordinates)
    console.log(location)
    console.log(services)
    console.log(item)
    const data=await axios_client.post('/api/register_house',{
        house_coordinates:coordinates,
        house_location:location,
        house_available:item.available,
        house_name:item.name,
        house_type:item.type,
        services:services,
        rent:item.rent
    })
    console.log(data.data)
    if(data.status==200){
        const da=await axios_client.post('/api/keys_upload',{
            house_name:item.name,
            keys:keys
            
        })
        if(da.status==200){
            alert("House was created successfully");
            setkeys({})
            setitem({name:"",type:"",available:"",rent:0})
            setservices({accessibility:false,wifi:false,security:false,discount:false})
            setlocation({city:"",town:""})
            setcoordinates({lat:"",long:""})
        }else{
            console.log(da)
            alert("an error occured")
        }
        
    }
}
    return(
        <>
        <div style={{width:"100%",display:"flex",flexDirection:"column",height:"100%",background:"#F7F5F0"}}>
        
        <div
  style={{
    padding:"15px",
    marginBottom:"-10px",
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
                        Provide your house details and register your house now
                    </Text>
            <div style={{display:"flex",flexDirection:"column",width:"100%",height:"fit-content",marginTop:"10px",gap:"5px"}}>
            <Text size={"4"} weight={"regular"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
                       Application Tracker
            </Text>        
            <div style={{display:"flex",flexDirection:"row",width:"100%",height:"fit-content",alignItems:"center"}}>
            <div style={{
    borderRadius: "50%",         
    background: "#2B3437",
    width: "200px", 
    height:"50px",           
    display: "flex",             
    justifyContent: "center",    
    alignItems: "center",        
  }}>  
            <Text size={"4"} weight={"regular"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF",}}>
                        1
                    </Text>
                    </div>  
                    <Separator color="brown" style={{width:"100%",margin:"5px",padding:"1px"}}></Separator> 
                    
            <div style={{borderRadius: "50%",         
    
    width: "200px", 
    height:"50px",           
    display: "flex",             
    justifyContent: "center",    
    alignItems: "center", 
    border:"dashed #2B3437 2px ",background:track.current>=2?"#2B3437":"#FFFFFF"   }}>  
            <Text size={"4"} weight={"regular"} style={{fontFamily:"Plus Jakarta Sans",color:track.current>=2?"#FFFFFF":"#2B3437",}}>
                        2
                    </Text>
                    </div>  
                    <Separator color="brown" style={{width:"100%",margin:"5px",padding:"1px"}}></Separator> 
             <div style={{
                borderRadius: "50%",
                width: "200px", 
    height:"50px",           
    display: "flex",             
    justifyContent: "center",    
    alignItems: "center", 
    border:"dashed #2B3437 2px ",background:track.current>=3?"#2B3437":"#FFFFFF" 

             }}>  
            <Text size={"3"} weight={"regular"} style={{fontFamily:"Plus Jakarta Sans",color:track.current==3?"#FFFFFF":"#2B3437",}}>
                        3
                    </Text>
                    </div>               
            </div>
            </div>
               
            </div>
    <form style={{width:"100%",borderRadius:"10px",height:"100%",padding:"15px",marginTop:"5px",background:"#F7F5F0"}}>
       
       {track.current==1?
       <div style={{marginTop:"10px",width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"5px"}}>
        <div style={{padding:"5px",background:"#EAE4DA",width:"fit-content",borderRadius:"10px",border:"1px solid #D8D0C5"}}><MoveLeft color="#434749" onClick={()=>check_track(1)}></MoveLeft>
        </div>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column"}}>

           <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749",display:"flex",flexDirection:"row",alignItems:"center",gap:"3px"}}>
            <Separator  style={{padding:"3px",background:"#79270F",borderRadius:"2px"}} orientation={"vertical"}></Separator>House Details
            </Text>
            <Text size={"2"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Enter the name of the house, rooms available and the type of house below
            </Text>
        

                </div>
        <div style={{marginTop:"5px",width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"8px",justifyContent:"space-evenly"}}>
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}>
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            House Name
            </Text>
        <TextField.Root
                        id="last_name"
                        style={{width:"100%",padding:"5px",color:"#2B3437",background:"#EAE4DA"}}
                        size="3"
                       
                        type="text"
                        autoComplete="family-name"
                        required
                        value={item.name} name="name"
                        onChange={item_change}
                        placeholder="Enter house name"
                      >
                        <TextField.Slot>
                        <House></House>
                        </TextField.Slot>
                      </TextField.Root>    
      </div>
       <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}>
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Rent
            </Text>
        <TextField.Root
                        id="last_name"
                        style={{width:"100%",padding:"5px",color:"#2B3437",background:"#EAE4DA"}}
                        size="3"
                       
                        type="number"
                        autoComplete="family-name"
                        required
                        value={item.rent} name="rent"
                        onChange={item_change}
                        placeholder="Enter charged monthly rate"
                      >
                        <TextField.Slot>
                        <DollarSign></DollarSign>
                        </TextField.Slot>
                      </TextField.Root>    
      </div>
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}>
      
        <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Available Rooms
            </Text>
        <TextField.Root
                        id="last_name"
                        style={{width:"100%",padding:"5px",color:"#2B3437",background:"#EAE4DA"}}
                        size="3"
                       
                        type="number"
                        autoComplete="family-name"
                        required
                        value={item.available} 
                        name="available"
                        onChange={item_change}
                        placeholder="Enter rooms available"
                      >
                        <TextField.Slot>
                        <Bed></Bed>
                        </TextField.Slot>
                      </TextField.Root>  
        {/* <input type="number" onChange={item_change} value={item.available} placeholder="Enter rooms available" name="available" required/> */}
        </div>
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}>
      
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose House type
            </Text>
        <select name="type" style={{border:"solid 1px #D8D0C5",borderRadius:"5px",background:"#EAE4DA",color:"#2B3437"}} onChange={item_change}>
            <option value={""}>Choose type of house</option>
            <option value={"single"}>Single</option>
            <option value={"bedsitter"}>Bedsitter</option>
            <option value={"1Bedroom"}>1 Bedroom</option>
            <option value={"2Bedroom"}>2 Bedroom</option>
            <option value={"apartment"}>Apartment</option>
        </select>
        </div>
        </div>
        <button style={{background:"#2B3437",display:"flex",position:"relative",width:"100%",bottom:"-15px",justifyContent:"center",padding:"5px",border:"solid 1px #434749",borderRadius:"5px"}} onClick={()=>check_track(2)}>
         <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF"}}>
                  Confirm
                  </Text> 
        </button>

            </div>
       :track.current==2?
    <div style={{marginTop:"10px",width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"5px"}}>
        <div style={{padding:"5px",background:"#EAE4DA",width:"fit-content",borderRadius:"10px",border:"1px solid #D8D0C5"}}><MoveLeft color="#434749" onClick={()=>check_track(1)}></MoveLeft>
        </div>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column"}}>

            <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749",display:"flex",flexDirection:"row",alignItems:"center",gap:"3px"}}>
            <Separator  style={{padding:"3px",background:"#79270F",borderRadius:"2px"}} orientation={"vertical"}></Separator>House Location
            </Text>
            <Text size={"2"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Enter the name of the city, location and the services below
            </Text>
        

                </div>
         <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}>    
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose City
            </Text>
        <select name="city" style={{border:"solid 1px #D8D0C5",borderRadius:"5px",background:"#EAE4DA"}} onChange={location_change}>
            <option value={""}>Choose city</option>
            <option value={"Nairobi"}>Nairobi</option>
            <option value={"Mombasa"}>Mombasa</option>
            <option value={"Kakamega"}>Kakamega</option>
            <option value={"Nakuru"}>Nakuru</option>
            <option value={"Kisumu"}>Kisumu</option>
        </select>
</div>   
<div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}> 
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose Town
            </Text>
        <select name="town" style={{border:"solid 1px #D8D0C5",borderRadius:"5px",background:"#EAE4DA"}} onChange={location_change}>
            
             {location.city=="Kakamega"?
        Kakamega.map((values,key)=>(
            <option key={key} value={values}>{values}</option>
        )):
        location.city=="Nairobi"?
         Nairobi.map((values,key)=>(
            <option key={key} value={values}>{values}</option>
        )): 
        location.city==""?
        <option value={""}>Choose type of house</option>:
        <option value={""}>No houses for selected city</option>
        }
            
        </select>
        </div>
        <button  type="button"
        style={{marginTop:"5px",display:"flex",position:"relative",width:"100%",background:"#EAE4DA"
            ,justifyContent:"center",alignItems:"center",padding:"2px",border:"solid 1px #C4775D",borderRadius:"5px",gap:"5px"}} 
        onClick={nav}>
            <MapPin size={"20px"} color="#C4775D"></MapPin>
            <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#C4775D"}}>
                  Use Current Location
                  </Text> 
            </button>
       

        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:"2px"}}> 
         <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Choose services
            </Text>    
        <div style={{width:"100%",display:"flex",flexDirection:"row",gap:"5px"}}>
        <input type="checkbox" name="wifi" onChange={services_change} checked={services.wifi}/>
       <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
           available wifi
            </Text>
       
        </div>
        

        <div style={{width:"100%",display:"flex",flexDirection:"row",gap:"5px"}}>
        
        <input type="checkbox" name="security" onChange={services_change} checked={services.security}/>
         <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
            assured security
            </Text>
        </div>
        <div style={{width:"100%",display:"flex",flexDirection:"row",gap:"5px"}}>
        
        <input type="checkbox" name="accessibility" onChange={services_change} checked={services.accessibility}/>
       <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
            ease accessibility
            </Text>
        </div>
       <div style={{width:"100%",display:"flex",flexDirection:"row",gap:"5px"}}>
        
        <input type="checkbox" name="discount" onChange={services_change} checked={services.discount}/>
         <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
            rent discount
            </Text>
        </div>
        </div>
        <button type="button" style={{background:"#2B3437",display:"flex",position:"relative",width:"100%",bottom:"-5px",justifyContent:"center",padding:"5px",border:"solid 1px #EAE4DA",borderRadius:"5px"}} onClick={()=>check_track(2)}>
         <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF"}}>
                  Confirm
                  </Text> 
        </button>
        

        
        </div>
        :
        
        <div style={{marginTop:"10px",width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"5px"}}>
         <div style={{padding:"5px",background:"#EAE4DA",width:"fit-content",borderRadius:"10px",border:"1px solid #D8D0C5"}}><MoveLeft color="#434749" onClick={()=>check_track(1)}></MoveLeft>
        </div>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column"}}>

            <Text size={"4"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749",display:"flex",flexDirection:"row",alignItems:"center",gap:"3px"}}>
            <Separator  style={{padding:"3px",background:"#79270F",borderRadius:"2px"}} orientation={"vertical"}></Separator>House Images
            </Text>
            <Text size={"2"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Enter the name of the city, location and the services below
            </Text>
        

                </div>
       <div style={{display:"flex",flexDirection:"column"}}>
        <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
          Choose Images
            </Text>        
        <input
         ref={fileInputRef}
        style={{border:"1px solid black",borderRadius:"5px",padding:"3px"}} placeholder="Upload images" onChange={change} type="file" required multiple/>
        </div>
        
        <div style={{
    width: "100%",
    minWidth: 0,              // stops the container growing with its content
    overflowX: "auto",
    overflowY: "hidden",
    display: "flex",
    flexDirection: "row",
    marginTop:"5px",
    
    gap: "10px",
  }}>{prj.map((m,index)=>(
           <div
        key={index}
        style={{
          flex: "0 0 80%",    // don't shrink, fixed at 70% of the container
          
        }}
      >  <img style={{borderRadius:"10px",objectFit:"cover",width:"100%",height:"200px"}} src={m}/>
            
            <p>{index==0?percent.im1:index==1?percent.im2:percent.im3}%</p>
            </div>
        ))}
        </div>
        <button style={{width:"fit-content",justifyContent:"center",padding:"5px",marginTop:"5px",gap:"5px",border:"solid 1px black",borderRadius:"5px",display:"flex",flexDirection:"row"}} onClick={upload} type="button">
            <ImageUp color="#434749"></ImageUp>
            
            <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
                  Save Images
                  </Text> 
            </button>
        <button type="button" style={{background:"#2B3437",display:"flex",position:"relative",width:"100%",bottom:"-5px",justifyContent:"center",padding:"5px",border:"solid 1px #434749",borderRadius:"5px"}} onClick={create}>
         <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF"}}>
                  Confirm
                  </Text> 
        </button>
        </div>
        }
        
        </form>    
        </div>
        
        </>
    )
}
