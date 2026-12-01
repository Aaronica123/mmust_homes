import { useState } from "react";
import axios_client from "../axios/axios";
import { useEffect } from "react";
import { Card,Badge,Text,TextField, Theme } from "@radix-ui/themes";
import { DollarSign, Dot, FileBadge, House, MapPin, Search, SearchCheck, SearchCode, Settings, ShieldUser, ShoppingCart, Wifi } from "lucide-react";
import "./dotglow.css"
import { Heart, Tag, Camera, CalendarDays } from "lucide-react";
import im1 from "./im1.png"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  
} from "@/components/ui/carousel"
import { Select } from "@radix-ui/themes";
export default function Fetch_Rooms(){
  const [value, setValue] = useState(0);
    const[data,setdata]=useState([])
    const [keys,setkeys]=useState([])
   const[location,setlocation]=useState([])
   const [images,setimages]=useState([]);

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
        console.log("loops")
        const f_images=[]
        console.log("loop")
        for(var l=0;l<da.data.keys.length;l++){
            console.log("loop")
            const v=[]
            for(var t=0;t<da.data.keys[l].length;t++){
                const da1=await downloadWithProgress(da.data.keys[l][t])
                console.log(da1)
                console.log(URL.createObjectURL(da1).split("blob:")[1]);
                v.push(URL.createObjectURL(da1))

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
// useEffect(()=>{
//   fetch()
// },[])
const [api, setApi] = useState(null);
const [current, setCurrent] = useState(0);
const [count, setCount] = useState(0);

useEffect(() => {
  if (!api) return;

  const update = () => {
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
  };

  update();
  api.on("select", update);
  api.on("reInit", update);

  return () => {
    api.off("select", update);
    api.off("reInit", update);
  };
}, [api]);
 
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
        <div style={{marginBottom:"5px"}}>
         <Select.Root value={value} onValueChange={setValue} >
        
        <Select.Trigger variant="surface" color="crimson" style={{borderRadius:"30px",background:"#2B3437",color:"#FFFFFF"}}>
          <div style={{display:"flex",flexDirection:"row",gap:"5px",alignItems:"center"}}>
            <House size={16} />
            {value === 0 ? "All Houses" :value === 1? "Single Rooms":
            value === 2 ?"Bedsitter": value === 3? "Bedroom":"Apartment"
            }
          </div>
        </Select.Trigger>
        
        <Select.Content style={{display:"flex",height:"fit-content"}}>
          <Select.Item value={0} >
             All Houses
        
          </Select.Item>
          <Select.Item value={1}>Single Rooms</Select.Item>
           <Select.Item value={2}>Bedsitter</Select.Item>
            <Select.Item value={3}>Bedroom</Select.Item>
             <Select.Item value={4}>Apartment</Select.Item>
        </Select.Content>
        
      </Select.Root>
      </div>
{/*         
        <div style={{marginBottom:"5px"}}>
           <div style={{border:"dashed 1px black",width:"fit-content",borderRadius:"10px",background:"#2B3437",padding:"5px"}}>
                        <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF"}}>All Houses</Text>
                    </div>
          </div>   */}
        <>
<>
<Carousel
  setApi={setApi}
  style={{ width: '100%' }}
  opts={{ align: 'start', loop: false, dragFree: false }}
>
  <CarouselContent className="ml-0">
    {/* {data.map((val,d_index)=>( */}
    
    <CarouselItem  className="pl-0 basis-full">
      <Card
        size={2}
        className="my-card"
        style={{
          width: '100%',
          height: 'fit-content',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
          background: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: "var(--shadow-3)"
        }}
      >
        {/* Inset image area with overlays */}
        <div style={{ position: 'relative', padding: '8px 8px 0 8px', boxSizing: 'border-box' }}>
          <div style={{ width: "100%", borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src={im1}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />

            {/* {images.map((d,index)=>(
              index==d_index?
              d.map((vd,ind)=>(
                ind==0?
                <img
              src={vd}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />
            :""
              ))
              :""
              
            ))} */}
          </div>

          {/* For Sale tag */}
          {/* <div style={{
            position: 'absolute', top: '16px', left: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: '#2B3437', padding: '4px 10px', borderRadius: '9999px',
          }}>
            <Tag size={14} color="#FFFFFF" />
            <Text size="2" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>For Sale</Text>
          </div> */}

          {/* Favourite */}
          <button
            aria-label="Save house"
            style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '32px', height: '32px', borderRadius: '9999px',
              background: 'rgba(255,255,255,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Heart size={18} color="#2B3437" />
          </button>

          {/* Photo counter */}
          <div style={{
            position: 'absolute', bottom: '8px', right: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(43,52,55,0.85)', padding: '3px 10px', borderRadius: '9999px',
          }}>
            <Camera size={14} color="#FFFFFF" />
            <Text size="1" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>1 / 5</Text>
          </div>
        </div>

        {/* Details */}
        <div style={{ width: '100%', minWidth: 0, padding: '10px 12px 12px', boxSizing: 'border-box', height: "100%" }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ gap: '3px', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              {/* {val.map((v,ind)=>(
                ind==2?
                <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
              {v} Houses
              </Text>:""
              ))}
              {location.map((da,index)=>(
                index==d_index?
                <Text size="2" key={index} weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                <div style={{display:"flex",flexDirection:"row"}}>
                  {da.map((v,ind)=>(
                    ind==0?
                    <div key={ind} style={{marginRight:"8px"}}>{v}</div>:v

                  ))}
                </div>
              </Text>
              :""
              ))} */}

              <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
                Jumeirah Housing
              </Text>
              <Text size="2" weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                Kakamega, Lurambi
              </Text>
            </div>
            <Badge color="green" radius="full" style={{ flexShrink: 0 }}>
              <div className="glow-circle" style={{ "--glow-color": "#0ece37", background: "#0ece37" }}>
                <Dot color={"#0ece37"} size="5px" fill="#0ece37" />
              </div>
              <Text size="2" weight="regular" style={{ fontFamily: 'Plus Jakarta Sans' }}>Available</Text>
            </Badge>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: '#EDE6DE', margin: '10px 0 8px' }} />

          <Text size="5" weight="bold" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>
            Ksh 5000
          </Text>

          {/* Amenities */}
          <div style={{
            marginTop: '10px', borderRadius: '10px', padding: '8px 4px',
            background: '#F7F5F0', width: '100%', boxSizing: 'border-box',
            display: 'flex', flexDirection: 'row',
            justifyContent: 'space-evenly', alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Wifi size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Wifi</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <DollarSign size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Discount</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <ShieldUser size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Secure</Text>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'row', width: '100%', gap: '10px', marginTop: '10px' }}>
            <button style={{ width: '100%', background: '#2B3437', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <CalendarDays size={18} color="#FFFFFF" />
                View Location
              </Text>
            </button>
            <button style={{ width: '100%', border: '1px solid #C4775D', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#C4775D', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <ShoppingCart size={18} color="#C4775D" />
                Add To Cart
              </Text>
            </button>
          </div>
        </div>
      </Card>
    </CarouselItem>
    <CarouselItem  className="pl-0 basis-full">
      <Card
        size={2}
        className="my-card"
        style={{
          width: '100%',
          height: 'fit-content',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
          background: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: "var(--shadow-3)"
        }}
      >
        {/* Inset image area with overlays */}
        <div style={{ position: 'relative', padding: '8px 8px 0 8px', boxSizing: 'border-box' }}>
          <div style={{ width: "100%", borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src={im1}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />

            {/* {images.map((d,index)=>(
              index==d_index?
              d.map((vd,ind)=>(
                ind==0?
                <img
              src={vd}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />
            :""
              ))
              :""
              
            ))} */}
          </div>

          {/* For Sale tag */}
          <div style={{
            position: 'absolute', top: '16px', left: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: '#2B3437', padding: '4px 10px', borderRadius: '9999px',
          }}>
            <Tag size={14} color="#FFFFFF" />
            <Text size="2" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>For Sale</Text>
          </div>

          {/* Favourite */}
          <button
            aria-label="Save house"
            style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '32px', height: '32px', borderRadius: '9999px',
              background: 'rgba(255,255,255,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Heart size={18} color="#2B3437" />
          </button>

          {/* Photo counter */}
          <div style={{
            position: 'absolute', bottom: '8px', right: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(43,52,55,0.85)', padding: '3px 10px', borderRadius: '9999px',
          }}>
            <Camera size={14} color="#FFFFFF" />
            <Text size="1" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>1 / 5</Text>
          </div>
        </div>

        {/* Details */}
        <div style={{ width: '100%', minWidth: 0, padding: '10px 12px 12px', boxSizing: 'border-box', height: "100%" }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ gap: '3px', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              {/* {val.map((v,ind)=>(
                ind==2?
                <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
              {v} Houses
              </Text>:""
              ))}
              {location.map((da,index)=>(
                index==d_index?
                <Text size="2" key={index} weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                <div style={{display:"flex",flexDirection:"row"}}>
                  {da.map((v,ind)=>(
                    ind==0?
                    <div key={ind} style={{marginRight:"8px"}}>{v}</div>:v

                  ))}
                </div>
              </Text>
              :""
              ))} */}

              <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
                Jumeirah Housing
              </Text>
              <Text size="2" weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                Kakamega, Lurambi
              </Text>
            </div>
            <Badge color="green" radius="full" style={{ flexShrink: 0 }}>
              <div className="glow-circle" style={{ "--glow-color": "#0ece37", background: "#0ece37" }}>
                <Dot color={"#0ece37"} size="5px" fill="#0ece37" />
              </div>
              <Text size="2" weight="regular" style={{ fontFamily: 'Plus Jakarta Sans' }}>Available</Text>
            </Badge>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: '#EDE6DE', margin: '10px 0 8px' }} />

          <Text size="5" weight="bold" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>
            Ksh 5000
          </Text>

          {/* Amenities */}
          <div style={{
            marginTop: '10px', borderRadius: '10px', padding: '8px 4px',
            background: '#F7F5F0', width: '100%', boxSizing: 'border-box',
            display: 'flex', flexDirection: 'row',
            justifyContent: 'space-evenly', alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Wifi size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Wifi</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <DollarSign size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Discount</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <ShieldUser size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Secure</Text>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'row', width: '100%', gap: '10px', marginTop: '10px' }}>
            <button style={{ width: '100%', background: '#2B3437', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <CalendarDays size={18} color="#FFFFFF" />
                View Location
              </Text>
            </button>
            <button style={{ width: '100%', border: '1px solid #C4775D', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#C4775D', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <ShoppingCart size={18} color="#C4775D" />
                Add To Cart
              </Text>
            </button>
          </div>
        </div>
      </Card>
    </CarouselItem>
    <CarouselItem  className="pl-0 basis-full">
      <Card
        size={2}
        className="my-card"
        style={{
          width: '100%',
          height: 'fit-content',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          overflow: 'hidden',
          background: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: "var(--shadow-3)"
        }}
      >
        {/* Inset image area with overlays */}
        <div style={{ position: 'relative', padding: '8px 8px 0 8px', boxSizing: 'border-box' }}>
          <div style={{ width: "100%", borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src={im1}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />

            {/* {images.map((d,index)=>(
              index==d_index?
              d.map((vd,ind)=>(
                ind==0?
                <img
              src={vd}
              alt=""
              style={{ display: 'block', objectFit: 'cover', width: '100%', height: '130px' }}
            />
            :""
              ))
              :""
              
            ))} */}
          </div>

          {/* For Sale tag */}
          <div style={{
            position: 'absolute', top: '16px', left: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: '#2B3437', padding: '4px 10px', borderRadius: '9999px',
          }}>
            <Tag size={14} color="#FFFFFF" />
            <Text size="2" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>For Sale</Text>
          </div>

          {/* Favourite */}
          <button
            aria-label="Save house"
            style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '32px', height: '32px', borderRadius: '9999px',
              background: 'rgba(255,255,255,0.9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Heart size={18} color="#2B3437" />
          </button>

          {/* Photo counter */}
          <div style={{
            position: 'absolute', bottom: '8px', right: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(43,52,55,0.85)', padding: '3px 10px', borderRadius: '9999px',
          }}>
            <Camera size={14} color="#FFFFFF" />
            <Text size="1" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>1 / 5</Text>
          </div>
        </div>

        {/* Details */}
        <div style={{ width: '100%', minWidth: 0, padding: '10px 12px 12px', boxSizing: 'border-box', height: "100%" }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'row', gap: '10px', alignItems: 'flex-start' }}>
            <div style={{ gap: '3px', flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              {/* {val.map((v,ind)=>(
                ind==2?
                <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
              {v} Houses
              </Text>:""
              ))}
              {location.map((da,index)=>(
                index==d_index?
                <Text size="2" key={index} weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                <div style={{display:"flex",flexDirection:"row"}}>
                  {da.map((v,ind)=>(
                    ind==0?
                    <div key={ind} style={{marginRight:"8px"}}>{v}</div>:v

                  ))}
                </div>
              </Text>
              :""
              ))} */}

              <Text size="5" weight="bold" style={{ fontFamily: 'Plus Jakarta Sans', color: '#2B3437', letterSpacing: "0.2px" }}>
                Jumeirah Housing
              </Text>
              <Text size="2" weight="light" style={{ fontFamily: 'Plus Jakarta Sans', color: '#434749', display: 'flex', gap: '5px', alignItems: 'center', letterSpacing: "0.5px" }}>
                <MapPin size={"16px"}></MapPin>
                Kakamega, Lurambi
              </Text>
            </div>
            <Badge color="green" radius="full" style={{ flexShrink: 0 }}>
              <div className="glow-circle" style={{ "--glow-color": "#0ece37", background: "#0ece37" }}>
                <Dot color={"#0ece37"} size="5px" fill="#0ece37" />
              </div>
              <Text size="2" weight="regular" style={{ fontFamily: 'Plus Jakarta Sans' }}>Available</Text>
            </Badge>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: '#EDE6DE', margin: '10px 0 8px' }} />

          <Text size="5" weight="bold" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>
            Ksh 5000
          </Text>

          {/* Amenities */}
          <div style={{
            marginTop: '10px', borderRadius: '10px', padding: '8px 4px',
            background: '#F7F5F0', width: '100%', boxSizing: 'border-box',
            display: 'flex', flexDirection: 'row',
            justifyContent: 'space-evenly', alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Wifi size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Wifi</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <DollarSign size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Discount</Text>
            </div>
            <div style={{ width: '1px', height: '18px', background: '#E0D6CA' }} />
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <ShieldUser size={18} color="#C86A4B" />
              <Text size="2" style={{ color: '#2B3437', fontFamily: 'Plus Jakarta Sans' }}>Secure</Text>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'row', width: '100%', gap: '10px', marginTop: '10px' }}>
            <button style={{ width: '100%', background: '#2B3437', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <CalendarDays size={18} color="#FFFFFF" />
                View Location
              </Text>
            </button>
            <button style={{ width: '100%', border: '1px solid #C4775D', borderRadius: '8px', padding: '8px 4px' }}>
              <Text size="3" weight="medium" style={{ fontFamily: 'Plus Jakarta Sans', color: '#C4775D', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <ShoppingCart size={18} color="#C4775D" />
                Add To Cart
              </Text>
            </button>
          </div>
        </div>
      </Card>
    </CarouselItem>
     {/* ))}  */}
  </CarouselContent>
</Carousel>

{/* Position indicator: not clickable, follows the swipe/scroll */}
<div
  role="presentation"
  style={{
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    gap: '8px', marginTop: '14px', pointerEvents: 'none',
  }}
>
  {Array.from({ length: count || 1 }).map((_, i) => (
    <span
      key={i}
      style={{
        display: 'block',
        height: '8px',
        width: i === current ? '28px' : '8px',
        borderRadius: '9999px',
        background: i === current ? '#B8501C' : '#E3D5C6',
        transition: 'width 0.25s ease, background 0.25s ease',
      }}
    />
  ))}
</div>
</>
</>
        
                
                
                </div>
        
    {/* ))} */}
    </div>
    </>)
}