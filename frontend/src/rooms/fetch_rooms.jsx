import { useState } from "react";
import axios_client from "../axios/axios";
import { useEffect } from "react";
import { Card,Badge,Text,TextField } from "@radix-ui/themes";
import { DollarSign, Dot, FileBadge, MapPin, Search, SearchCheck, SearchCode, Settings, ShieldUser, ShoppingCart, Wifi } from "lucide-react";
import "./dotglow.css"
import im1 from "./im1.png"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
export default function Fetch_Rooms(){
    const[data,setdata]=useState([])
    const [keys,setkeys]=useState([])
   const[location,setlocation]=useState([])
   const [images,setimages]=useState([]);
    const fetch=async()=>{
        const da=await axios_client.post("/api/get_data");
        console.log(da.data.data)
        console.log(da.data.keys)
        const fetched=da.data.data.map((val)=>Object.values(val))
        setkeys(da.data.keys)
        
        setdata(fetched);
        console.log(fetched);
        
        const loc=[]
        for(var x=0;x<fetched.length;x++){
            const v=Object.values(JSON.parse(fetched[x][3]))
            loc.push(v)
           console.log(v)          
        }
        console.log(loc)
        setlocation(loc);
        const f_images=[]
        for(var l=0;l<keys.length;l++){
            console.log("loop")
            const v=[]
            for(var t=0;t<keys[l].length;t++){
                const da=await downloadWithProgress(keys[l][t])
                console.log(da)
                console.log(URL.createObjectURL(da).split("blob:")[1]);
                v.push(URL.createObjectURL(da))

            }
            f_images.push(v);
        }
        setimages(f_images);
        console.log(f_images)
        

    }
    useEffect(() => {
    return () => {
        images.flat().forEach((url) => URL.revokeObjectURL(url))
    }
}, [images])
useEffect(()=>{
  fetch()
},[])
 const downloadWithProgress = (getUrl) => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()

        xhr.addEventListener('progress', (e) => {   // xhr, not xhr.upload
            if (e.lengthComputable) {
                const percent = (e.loaded / e.total) * 100
                console.log(percent)
            }
        })
        xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response)
            else reject(new Error(`Download failed: ${xhr.status}`))
        })
        xhr.addEventListener('error', () => reject(new Error('Network error')))

        xhr.open('GET', getUrl)                     // GET
        xhr.responseType = 'blob'                   // binary
        xhr.send()                                  // no body
    })
}
    return(<>
    {/* <button onClick={fetch}>Fetch</button> */}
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
                <div style={{padding:"5px",display:"flex",flexDirection:"row",gap:"5px",justifyContent:"center",alignItems:"center"}}>

                  <TextField.Root
                        id="last_name"
                        style={{width:"100%",padding:"5px",color:"#2B3437",background:"#EAE4DA"}}
                        size="2"
                       
                        type="text"
                        autoComplete="family-name"
                        required
                        // value={item.name} name="name"
                        // onChange={item_change}
                        placeholder="Search houses by name, location, city"
                      >
                        <TextField.Slot>
                        <Search size={"12px"}></Search>
                        </TextField.Slot>
                      </TextField.Root> 
                      <button style={{padding:"5px",border:"solid 1px #C86A4B",borderRadius:"5px"}}><Search></Search></button>
                </div>
    {/* {data.map((v,index)=>( */}
        <div style={{padding:"5px"}}>
        <Carousel style={{ width: '100%' }} opts={{ align: 'start' }}>
          <CarouselContent className="ml-0">
            {/* {data.map((val,d_index)=>( */}
            <CarouselItem   className="pl-0 basis-full">
                 <Card
            size={2}
            style={{
              width: '100%',   // fill the slide, don't set its own width
              height: 'fit-content',
              display: 'flex',
              flexDirection: 'column',
              padding: 0,
              overflow: 'hidden',
              background: '#FFFFFF',
            }}
          > <div style={{width:"100%",overflowX:"auto",overflowY:"hidden",display:"flex",flexDirection:'row',gap:"10px"}}>
           <img
              
              src={im1}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '300px' }}
            />
            
            {/* {images.map((d,index)=>(
              index==d_index?
              d.map((vd)=>(
                 <img
              
              src={vd}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '300px' }}
            />
            
              ))
              :""
              
            ))} */}
            </div>
            
             
            <div style={{ width: '100%', minWidth: 0, padding: '5px', boxSizing: 'border-box' }}>
              <div style={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '10px', alignItems: 'center' }}>
                <div style={{ gap: '3px', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                  {/* {val.map((v,ind)=>(
                    ind==2?
                    <Text size="7" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437',letterSpacing:"0.2px" }}>
                    {v}
                  </Text>:""
                  ))}
                  {location.map((da,index)=>(
                    index==d_index?
                    <Text key={index} size="2" weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px',alignItems:'center',letterSpacing:"0.5px" }}>
                    <MapPin size={"20px"}></MapPin>
                    <div style={{display:"flex",flexDirection:"row"}}>
                      {da.map((v,ind)=>(
                        ind==0?
                        <div style={{marginRight:"8px"}}>{v}</div>:v

                      ))}
                    </div>
                  </Text>
                  :""
                  ))} */}
                  
                  <Text size="7" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437',letterSpacing:"0.2px" }}>
                    Jumeirah Housing 
                  </Text>
                  <Text size="2" weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px',alignItems:'center',letterSpacing:"0.5px" }}>
                    <MapPin size={"20px"}></MapPin>
                    Kakamega, Lurambi
                  </Text>
                </div>
                <Badge color="green" style={{ borderRadius: '5px', flexShrink: 0 }}>
                    <div className="glow-circle" style={{ "--glow-color":"#0ece37",background:"#0ece37" }}>
      <Dot color={"#0ece37"} size="5px" fill="#0ece37"/>
    </div>
                  <Text size="3" weight="regular" style={{ fontFamily: 'Plus Jakarta Sans' }}>Available</Text>
                </Badge>
              </div>
              <div style={{width:'100%',display:"flex",marginTop:"5px"}}>
                 <Text size="4" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>
                    Ksh 5000
                 </Text>
           
              </div>
              <div
                style={{
                  marginTop: '10px', borderRadius: '10px', padding: '5px',
                  background: '#F7F5F0', width: '100%', boxSizing: 'border-box',
                  display: 'flex', flexDirection: 'row',
                  justifyContent: 'space-evenly', alignItems: 'center', gap: '10px',
                }}
              >
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Wifi color="#C86A4B"></Wifi>
                  <Text size="3" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans',letterSpacing:"1px" }}>Wifi</Text>
                </div>
                <Dot color="#C86A4B" />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <DollarSign color="#C86A4B"></DollarSign>
                  <Text size="3" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' ,letterSpacing:"1px"}}>Discount</Text>
                </div>
                <Dot color="#C86A4B" />
                <div style={{ display: 'flex', gap: '10px' }}>
                  <ShieldUser color="#C86A4B" />
                  
                  <Text size="3" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans',letterSpacing:"0.5px" }}>Secure</Text>
                </div>
              </div>
              <div style={{display:"flex",flexDirection:'row',width:"100%",gap:"10px",marginTop:"10px",marginBottom:"5px"}}>
                <button style={{width:"100%",background:'#2B3437',borderRadius:"5px",padding:"3px"}}>
                    <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF",letterSpacing:"1px"}}>
                  View Location
                  </Text> 

                </button>
                <button style={{width:"100%",border:"1px solid #C4775D",padding:"3px",borderRadius:"5px"}}>
                    
                     <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#C4775D",display:"flex",flexDirection:"row",
                      justifyContent:"center",alignItems:"center",gap:"10px",
                      letterSpacing:"1px"}}>
                  Add To Cart
                  <ShoppingCart size={"20px"} color="#C4775D"></ShoppingCart>
                  </Text> 
                </button>
              </div>
            </div>
        
       
                 
              
                </Card>
                </CarouselItem>
                {/* ))} */}
                </CarouselContent>
           <CarouselPrevious className="left-2" />
    <CarouselNext className="right-2" />
        </Carousel>
        
                
                
                </div>
        
    {/* ))} */}
    </div>
    </>)
}