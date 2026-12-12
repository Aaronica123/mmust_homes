import { Card, Text } from "@radix-ui/themes";
import im1 from "./im1.png"
import { useState } from "react";
import { DoorClosed, Eye, EyeClosed, X } from "lucide-react";
export default function Fetch_notification(){
    const [nav,setnav]=useState(false);
        const handle_nav=()=>{
            setnav(!nav)
        }
        
    return(
        <>
        <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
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
            <div style={{width:"100%",display:"flex",flexDirection:"column",padding:"5px"}}>
                <Card style={{gap:"8px",display:"flex",flexDirection:"column"}}>
                    <div style={{display:"flex",flexDirection:"row"}}>
                    <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
                        <Text size={"6"}weight={"bold"}>
                            Rent
                        </Text>
                        
                        <Text size={"3"}>
                            {
                            String( "Rent is due please pay"    ).length>25?
                            String(
                                "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sunt numquam voluptatem, voluptatum sint quam quo exercitationem deserunt, aut laborum officia recusandae? Velit voluptatem nisi officia exercitationem veniam molestias illum error.                                "
                            ).slice(0,25):String("Rent is due please pay").slice(0,String("Rent is due please pay").length/2)
                            }...
                        </Text>
                    </div>
                    <div style={{display:"flex",flexDirection:"column"}}>
                         <Text size={"1"}>Created</Text>
                         <Text size={"2"}>{new Date().toLocaleDateString()}</Text>
                    </div>
                   
                    </div>
                   
      <button type="button" onClick={()=>setnav(true)}
        style={{width:"100%",border:"solid 1px #79270F",padding:"3px",borderRadius:"5px",display:"flex",
            flexDirection:"row",justifyContent:"center",alignItems:"center",gap:'10px'
        }}
        >
            <Eye color="#434749"></Eye>
            
            <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
                  View Notification
                  </Text> 
            </button>
                    
                </Card>
            </div>
             <div
        onClick={handle_nav}     // click outside to close
        style={{
          width:"100%",
          height:"100%",
          position: "absolute",
          inset: 0,
          zIndex: 5,
          background: "rgba(0,0,0,0.15)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)", // Safari
          opacity: nav ? 1 : 0,
          pointerEvents: nav ? "auto" : "none",
          transition: "opacity 300ms ease",
        }}
      />
        {nav?
         <div
    style={{
      position: "fixed",      // fixed, not absolute
      inset: 0,
      zIndex: 6,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding:"5px"
      // remove width/height: fit-content — they break centering
    }}
  >
        <Card size={"3"} style={{display:"flex",flexDirection:"column",gap:"15px"}}>
            <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
                <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
           Title
            </Text>  
                <Text size={"4"}>Rent</Text>
            </div>
            <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
               <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Description
            </Text>  
                <Text size={"4"}>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sunt numquam voluptatem, voluptatum sint quam quo exercitationem deserunt, aut laborum officia recusandae? Velit voluptatem nisi officia exercitationem veniam molestias illum error.
                </Text>
            </div>
            <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
                <Text size={"3"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#434749"}}>
            Posted on
            </Text>  
                <Text size={"4"}>{new Date().toLocaleTimeString()}</Text>
            </div>
            <button type="button" onClick={()=>setnav(false)}
               style={{width:"100%",border:"solid 1px #79270F",background:"#79270F",padding:"3px",borderRadius:"5px",display:"flex",
            flexDirection:"row",justifyContent:"center",alignItems:"center",gap:'10px'
        }}>
                    <EyeClosed color="#D8D0C5"></EyeClosed>
            
            <Text size={"5"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#D8D0C5"}}>
                 Close Notification
                  </Text> 
                </button>
        </Card>
        </div>
        :""}

      
        </div>
        </>
    )
}