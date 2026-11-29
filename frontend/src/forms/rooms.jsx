import { useEffect, useRef } from "react";
import Cardimage from "../components/cards";
import { useState } from "react";
import { Card, Skeleton, Button } from "@radix-ui/themes";
import { Search, MapPin, Heart, LocateFixed, X } from "lucide-react";
import axios_client from "../axios/axios";
import "./maps";       
import { importLibrary } from "@googlemaps/js-api-loader";


function Home(){
    const[loading,setloading]=useState(true);
    const [value,setvalue]=useState([]);
    const[crd,setcrd]=useState({lat:"",long:""})
    const[home,sethome]=useState({});
    const[track,settrack]=useState(false);
    const parentref=useRef(null);
    const refmap=useRef(null);
    const mark=useRef(null);
    const mark1=useRef(null);
const polylines = useRef([]);
    const fetch=async()=>{

        const data=await axios_client('/api/get_all?index=1');
        console.log(data.data.data);
        const rows=data.data.data.map((value)=>Object.values(value));
        setvalue(rows);
        console.log(rows);
        setloading(false);
        navigator.geolocation.getCurrentPosition((async(value)=>{
                setcrd({lat:value.coords.latitude,long:value.coords.longitude})
            }))
    }
    useEffect(()=>{
        fetch();
    },[])
    useEffect(()=>{
        if(loading){
            return;
        }
        if(refmap.current){
            return;
        }
        const ch=async()=>{
        const{Map}=await importLibrary("maps")
        
        refmap.current=new Map(parentref.current,{
        center:{lat:Number(crd.lat),lng:Number(crd.long)},zoom:12
        })
        console.log(Number(crd.lat),Number(crd.long))
        }
        
    
        ch();
    return ()=>{
        refmap.current=null
    }
    },[loading,crd])
    const ma = async () => {
  const origin = { lat: Number(crd.lat), lng: Number(crd.long) };

  if (mark.current) {
    mark.current.setPosition(origin);
  } else {
    mark.current = new window.google.maps.Marker({
      position: origin,
      map: refmap.current,
      title: "Locate",
    });
  }

  if (home.lat === undefined) {
    console.log("Pick a destination first");
    return;
  }

  try {
    const { Route } = await importLibrary("routes");

    const { routes } = await Route.computeRoutes({
      origin,
      destination: home,
      travelMode: "WALKING",
      fields: ["path", "viewport", "distanceMeters", "durationMillis"],
    });

    // clear any previous route
    polylines.current.forEach((p) => p.setMap(null));
    polylines.current = [];

    if (!routes || routes.length === 0) {
      console.log("No route found");
      return;
    }

    polylines.current = routes[0].createPolylines();
    polylines.current.forEach((p) => p.setMap(refmap.current));

    if (routes[0].viewport) {
      refmap.current.fitBounds(routes[0].viewport);
    }
  } catch (err) {
    console.error("Route error:", err);
  }
};
    function dest(value){
        const dir={
            lat:Number(value.lat),
            lng:Number(value.long)
        }
        sethome(dir);
        if(mark1.current){
            mark1.current.setPosition(dir);
        }else{
            mark1.current=new window.google.maps.Marker({
                position:dir,
                label:"Destination marker",
                map:refmap.current
            })
        }
        
    }

    const hero=(
        <section className="hm-hero">
            <h1>Find a home you'll love.</h1>
            <p>
                Browse available houses, see exactly where they are on the map,
                and shortlist the ones that feel right.
            </p>
            <div className="hm-steps">
                <span className="hm-step"><Search size={16} /> Browse listings</span>
                <span className="hm-step"><MapPin size={16} /> See it on the map</span>
                <span className="hm-step"><Heart size={16} /> Shortlist favourites</span>
            </div>
        </section>
    );

    if(loading){
    return(
    <>
    {/* <style>{styles}</style> */}
    <div className="hm-page">
        {hero}
        <div className="hm-list-head">
            <div>
                <h2 className="hm-list-title">Available houses</h2>
                <p className="hm-list-sub">Loading the latest listings...</p>
            </div>
        </div>
        <div className="hm-grid">
            {[0,1,2,3].map((i)=>(
                <Skeleton key={i}>
                    <Card size={"5"} style={{height:"180px",borderRadius:"14px"}}></Card>
                </Skeleton>
            ))}
        </div>
    </div>
    </>
    )
}else{
        return(
    <>
    {/* <style>{styles}</style> */}

    {/* Map modal: centered on screen with blurred backdrop */}
    <div
        className={`hm-modal${track?" open":""}`}
        aria-hidden={!track}
        onClick={(e)=>{if(e.target===e.currentTarget)settrack(false)}}
    >
        <div className="hm-dialog" role="dialog" aria-label="House location map">
            <div>
                <h2>Find your way</h2>
                <p>
                    The house is marked on the map. Press Current location to see
                    the walking route from where you are.
                </p>
            </div>
            <div className="hm-map">
                <div ref={parentref} style={{width:"100%",height:"100%"}}></div>
            </div>
            <div className="hm-actions">
                <Button type="button" onClick={()=>settrack(false)} variant="outline" color="green" size="3">
                    <X size={18} />
                    Exit
                </Button>
                <Button type="button" onClick={ma} variant="solid" color="green" size="3">
                    <LocateFixed size={18} />
                    Current location
                </Button>
            </div>
        </div>
    </div>

    <div className="hm-page">
        {hero}

        <div className="hm-list-head">
            <div>
                <h2 className="hm-list-title">Available houses</h2>
                <p className="hm-list-sub">
                    Tap Location on any house to see where it is and how to get there.
                </p>
            </div>
            <span className="hm-count">
                {value.length} {value.length===1?"house":"houses"}
            </span>
        </div>

        {value.length===0?(
            <div className="hm-empty">
                No houses have been listed yet. Check back soon.
            </div>
        ):(
            <div className="hm-grid">
                {value.map((data,index)=>((
                    <Cardimage key={index} clk={(value)=>{settrack(!track),dest(value)}} text={data} ></Cardimage>
                )))}
            </div>
        )}
    </div>
    </>
)
    }
}
export default Home;