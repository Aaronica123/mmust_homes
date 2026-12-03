import { importLibrary } from "@googlemaps/js-api-loader";
import { useRef, useEffect, useState } from "react";
import im1 from "./im1.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
  
} from "@/components/ui/carousel"
import { Camera, MapPin, MoveLeft } from "lucide-react";
import { Text } from "@radix-ui/themes";
import { useLocation, useNavigate } from "react-router-dom";
export default function Map() {
  const nav=useNavigate()
   const location = useLocation();
  const { children, im } = location.state;
  console.log(im)
  console.log(children)
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);
  const markerRef = useRef(null);
  const clickListen = useRef(null);
  const [manual, setmanual] = useState(false);
  const polylines = useRef([]);
  // CHANGED: parse the coordinates passed as children.
  // `children` can be an object {lat, lng} or a string like "lat,lng".
  const parseChildrenCoordinates = () => {
    if (!children) return null;
    if (typeof children === "object" && children.lat != null && children.lng != null) {
      return { lat: Number(children.lat), lng: Number(children.lng) };
    }
    if (typeof children === "string") {
      const parts = children.split(",").map((p) => parseFloat(p.trim()));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return { lat: parts[0], lng: parts[1] };
      }
    }
    return null;
  };

  // CHANGED: default coords now come from children (if valid) instead of hard-coded Nairobi only.
  const defaultCoords = parseChildrenCoordinates() || {
    lat: -1.286389,
    lng: 36.817223,
  };

  useEffect(() => {
    if (mapRef.current) return;

    async function initMap() {
      try {
        const { Map } = await importLibrary("maps");

        // CHANGED: use defaultCoords (from children or Nairobi fallback) as the initial center.
        const map = new Map(mapContainerRef.current, {
          center: defaultCoords,
          zoom: 15,
        });

        mapRef.current = map;

        // CHANGED: place a marker at the default (children) coordinates if provided.
        if (parseChildrenCoordinates()) {
          markerRef.current = new window.google.maps.Marker({
            position: defaultCoords,
            map: map,
            title: "Requested Location",
          });
        }
      } catch (error) {
        console.error("Error loading Google Maps:", error);
      }
    }

    initMap();

    return () => {
      mapRef.current = null;
    };
  }, []);

  const exitManualMode = () => {
    setmanual(false);
    if (clickListen.current) {
      window.google?.maps?.event?.removeListener(clickListen.current);
      clickListen.current = null;
    }
    if (mapRef.current) {
      mapRef.current.setOptions({ draggableCursor: null });
    }
  };

  const manual_handle = async () => {
    if (!mapRef.current) {
      alert("Map not rendered yet");
      return;
    }
    if (manual) {
      exitManualMode();
      return;
    }
    await importLibrary("maps");
    setmanual(true);
    mapRef.current.setOptions({ draggableCursor: "crosshair" });
    clickListen.current = mapRef.current.addListener("click", async (value) => {
      const clickedLat = value.latLng.lat();
      const clickedLng = value.latLng.lng();

      const newPos = { lat: clickedLat, lng: clickedLng };

      if (markerRef.current) {
        markerRef.current.setPosition(newPos);
        markerRef.current.setTitle("Manually Selected Location");
      } else {
        markerRef.current = new window.google.maps.Marker({
          position: newPos,
          map: mapRef.current,
          title: "Manually Selected Location",
          draggable: true,
          animation: window.google.maps.Animation.DROP,
        });
      }
    });
  };

  const use_location = async () => {
    // NOTE: this function references `setstate` and `Object.values()` with no argument,
    // which were already broken in the original. Left as-is to "maintain your functions".

    if (!mapRef.current) {
      console.log("map not initialized");
      return;
    }
    if (manual) {
      exitManualMode();
      return;
    }
    await importLibrary("maps");
    setmanual(true);

    const coor = {
      lat: Object.values()[0],
      lng: Object.values()[1],
    };
    console.log(coor);
    mapRef.current.setCenter(coor);
    mapRef.current.setZoom(16);

    mapRef.current.setOptions({ draggableCursor: "crosshair" });
    clickListen.current = mapRef.current.addListener("click", async (coord) => {
      const coordlat = coord.latLng.lat();
      const coordlong = coord.latLng.lng();
      const manual_val = { lat: coordlat, lng: coordlong };
      mapRef.current.setCenter(manual_val);
      mapRef.current.setZoom(16);

      if (markerRef.current) {
        markerRef.current.setPosition(manual_val);
      } else {
        markerRef.current = new window.google.maps.Marker({
          position: manual_val,
          map: mapRef.current,
          title: "House location",
        });
      }
    });
  };

  // Function to center map on user's current location via browser Geolocation API
  const handleUseCurrentLocation = async () => {
    if (manual) {
      exitManualMode();
    }
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const pos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        const accuracy = position.coords.accuracy;

        if (mapRef.current) {
          mapRef.current.setCenter(pos);
          mapRef.current.setZoom(16);

          await importLibrary("maps");

          if (markerRef.current) {
            markerRef.current.setPosition(pos);
          } else {
            markerRef.current = new window.google.maps.Marker({
              position: pos,
              map: mapRef.current,
              title: "Your Location",
            });
          }

          const infowindow = new window.google.maps.InfoWindow({
            content: `You are within ${accuracy} meters from this point`,
          });
          infowindow.setPosition(pos);
          infowindow.open(mapRef.current);
        }
      },
      (error) => {
        alert(error.message || "Location access denied or unavailable.");
      },
      { enableHighAccuracy: true }
    );
  };

  // NEW: captures current location, then centers the map between the
  // passed children coordinates and the current location. Places markers
  // on both points and draws a simple line between them.
  const handleCenterBetween = async () => {
    if (!mapRef.current) {
      alert("Map not rendered yet");
      return;
    }

    const passed = parseChildrenCoordinates();
    if (!passed) {
      alert("No valid coordinates were passed as children.");
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    if (manual) {
      exitManualMode();
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const currentPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        await importLibrary("maps");

        // Compute the midpoint between the passed coords and current location.
        const midPoint = {
          lat: (passed.lat + currentPos.lat) / 2,
          lng: (passed.lng + currentPos.lng) / 2,
        };

        mapRef.current.setCenter(midPoint);

        // Fit the map so both points are visible, then ensure a sensible zoom.
        const bounds = new window.google.maps.LatLngBounds();
        bounds.extend(passed);
        bounds.extend(currentPos);
        mapRef.current.fitBounds(bounds);
        // Guard against over-zooming when points are very close.
        const listener = window.google.maps.event.addListenerOnce(
          mapRef.current,
          "idle",
          () => {
            if (mapRef.current.getZoom() > 17) {
              mapRef.current.setZoom(17);
            }
          }
        );

        // Marker for the passed (children) coordinates.
        const dest=new window.google.maps.Marker({
          position: passed,
          map: mapRef.current,
          title: "Requested Location",
        });

        
        // Marker for the current (live) location.
        const cr=new window.google.maps.Marker({
          position: currentPos,
          map: mapRef.current,
          title: "Your Current Location",
        });
const bindHoverLabel = (marker, text) => {
  const info = new window.google.maps.InfoWindow({
    content: text
  });
  marker.addListener("mouseover", () => info.open(mapRef.current, marker));
  marker.addListener("mouseout", () => info.close());
};

bindHoverLabel(dest, "Destination");
bindHoverLabel(cr, "Current Location");
         try {
    const { Route } = await importLibrary("routes");

    const { routes } = await Route.computeRoutes({
      origin:passed,
      destination: currentPos,
      travelMode: "WALKING",
      fields: ["path", "viewport", "distanceMeters", "durationMillis"],
    });
const route = routes[0];
    // clear any previous route
    polylines.current.forEach((p) => p.setMap(null));
    polylines.current = [];

    if (!routes || routes.length === 0) {
      console.log("No route found");
      return;
    }

    polylines.current = routes[0].createPolylines();
    polylines.current.forEach((p) => p.setMap(mapRef.current));

    if (routes[0].viewport) {
      mapRef.current.fitBounds(routes[0].viewport);
    }
    const distanceKm = route.distanceMeters
  ? (route.distanceMeters / 1000).toFixed(1)   // e.g. "2.3"
  : null;

const distanceLabel = distanceKm ? `~${distanceKm} km` : "distance unknown";
console.log(distanceKm)
// NEW: optional duration too (you also requested durationMillis)
const durationMin = route.durationMillis
  ? Math.round(route.durationMillis / 60000)
  : null;
console.log(durationMin)
// NEW: hover label on the destination marker shows the distance
bindHoverLabel(dest, `Destination — ${distanceLabel}`);
    console.log("finish")
  } catch (err) {
    console.log(err)
    console.error("Route error:", err);
  }
      },
      (error) => {
        alert(error.message || "Location access denied or unavailable.");
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <>
      <div style={{width:"100%",display:"flex",flexDirection:"column",height:"100%",background:"#F7F5F0",padding:"10px"}}>
        <div style={{padding:"5px",background:"#EAE4DA",width:"fit-content",borderRadius:"10px",border:"1px solid #D8D0C5",marginBottom:"5px"}}><MoveLeft color="#434749" onClick={()=>nav("/fetch_rooms")}></MoveLeft>
        </div>
        
        <div style={{position:"relative",width:"100%",height:"fit-content",padding:"5px",background:"#FFFFFF",borderRadius:"5px"}}>
        <div ref={mapContainerRef} style={{ width: "100%", height: "400px",borderRadius:"3px" }} />
        {/* <div style={{position:"absolute",bottom:"10px"}}>
          <p>User</p>
        </div> */}

        </div>

        {/* CHANGED: added buttons so you can trigger the new behavior */}
        <div style={{ marginTop: "8px", display: "flex", gap: "8px",marginBottom:"10px" }}>
          {/* <button type="button" onClick={manual_handle}>
            {manual ? "Exit Manual Mode" : "Select Manually"}
          </button>

          <button type="button" onClick={handleUseCurrentLocation}>
            Use Current Location
          </button> */}

          {/* NEW button: centers between children coords and current location */}
          <button type="button" onClick={handleCenterBetween}
          style={{
            display:"flex",position:"relative",width:"100%",background:"#EAE4DA"
            ,justifyContent:"center",alignItems:"center",padding:"2px",border:"solid 1px #C4775D",borderRadius:"5px",gap:"5px"
          }}>
           
            <MapPin size={"20px"} color="#C4775D"></MapPin>
            <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#C4775D"}}>
                  Use Current Location
                  </Text> 
                  
          </button>
        </div>
        <Carousel style={{ width: '100%' }} opts={{ align: 'start' }}>
          <CarouselContent className="ml-0">
      {im.map((val,index)=>(
        <CarouselItem  className="pl-0 basis-full">
         <div style={{width:'100%',minWidth: 0,gap:"10px",height:"fit-content",display:"flex",position:"relative"}}>
             
          <img
                        src={val}
                        alt=""
                        style={{objectFit: 'cover',flexShrink: 0 ,borderRadius:"3px"  , width: '100%', height: '130px' }}
                      />
          <div style={{
            position: 'absolute', bottom: '8px', right: '16px',
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(43,52,55,0.85)', padding: '3px 10px', borderRadius: '9999px',
          }}>
            <Camera size={14} color="#FFFFFF" />
            <Text size="1" style={{ fontFamily: 'Plus Jakarta Sans', color: '#FFFFFF' }}>{index+1} / {im.length}</Text>
          </div>
                      </div>

        </CarouselItem>
      ))}
       
        </CarouselContent>
        <CarouselPrevious className="left-2" />
    <CarouselNext className="right-2" />
        </Carousel>
        
        {/* <div style={{width:'100%',minWidth: 0,gap:"10px",height:"fit-content",display:"flex",flexDirection:'row',overflowY:"hidden",overflowX:"auto"}}>
                      <img
                        src={im1}
                        alt=""
                        style={{objectFit: 'cover',flexShrink: 0 ,borderRadius:"3px"  , width: '100%', height: '130px' }}
                      />
                      <img
                        src={im1}
                        alt=""
                        style={{objectFit: 'cover',flexShrink: 0 ,borderRadius:"3px"   , width: '100%', height: '130px' }}
                      />
                     

        </div> */}
      </div>
    </>
  );
}