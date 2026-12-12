import { useState } from "react"
import {Bell, BoxIcon, DoorClosed, FilePen, FileSpreadsheet, Home, ScanBarcode}from "lucide-react";
import { LogOut } from "lucide-react";
import { Avatar, Text } from "@radix-ui/themes";
import { X } from "lucide-react";
import {Card, Checkbox, CheckboxCards,Separator,TextField} from "@radix-ui/themes"
import profile from "../forms/images/profile.png"
import { Bed, Eye, EyeClosed, House, IdCard, ImageUp, Lock, Mail, MoveLeft, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import im1 from "../forms/images/im5.png"
import { useLocation } from "react-router-dom";
export default function NavBar({children}){
    const [nav,setnav]=useState(true);
    const handle_nav=()=>{
        setnav(!nav)
    }
    const navigate=useNavigate();
    const loc=useLocation();
    const Active=(path)=>{
        if(loc.pathname==path){
            return true;
        }else{
            return false;
        }
    }
    return(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"row",background:""}}>
        <div
        onClick={handle_nav}     // click outside to close
        style={{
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
        
        <div style={{width:"250px",height:"100%",display:"flex",flexDirection:"column",
          position: "absolute",       // ✅ out of flow — doesn't push content
          inset:0,
          zIndex: 10,                  // ✅ above blur
          background: "#EAE4DA",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          transform: nav ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms ease",
        }}>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"row"}}>
        <div
      style={{
        padding:"15px",
        justifyContent:"center",
        alignItems:'center',
        width: "100%",
        height: "fit-content",
        display: "flex",
        flexDirection: "row",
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
           
                
                <div style={{width:"100%",display:"flex",flexDirection:'column'}}>
                    <Text size={"6"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
                   Jamii Keja
                </Text>
                <Text size={"2"} weight={"light"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
                   Get updated with your cmmunnity updates all in one place
                </Text>
                </div>
                <div style={{width:"fit-content",display:'flex'}}>
                   <X onClick={handle_nav}></X>
                   </div>
                </div>
                
        
        
        </div>
        
        <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",padding:"5px",gap:'5px'}}>
            <button
            style={{display:"flex",flexDirection:"row",width:"100%",background:Active("/fetch_rooms")?"#2B3437":"#EAE4DA",border:Active("/fetch_rooms")?"none":"solid 1px #2B3437",
                padding:"5px",gap:'10px',borderRadius:"5px",justifyContent:"left",alignItems:'center'}}
            onClick={()=>{navigate('/fetch_rooms');setnav(false);}}>
                <Home size={"20px"} color={Active("/fetch_rooms")?"#EAE4DA":"#2B3437"}></Home>
                <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:Active("/fetch_rooms")?"#EAE4DA":"#2B3437",letterSpacing:"1px"}}>
                   Dashboard
                </Text>
              </button>
            <button
             style={{display:"flex",flexDirection:"row",width:"100%",background:Active("/reg")?"#2B3437":"#EAE4DA",border:Active("/reg")?"none":"solid 1px #2B3437"
                ,borderRadius:"5px",padding:"5px",gap:'10px',justifyContent:"left",alignItems:'center'}}
             onClick={()=>{navigate('/reg');setnav(false);}}>
                
                <FilePen size={"20px"} color={Active("/reg")?"#EAE4DA":"#2B3437"}></FilePen>
                <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:Active("/reg")?"#EAE4DA":"#2B3437",letterSpacing:"1px"}}>
                   Register House
                </Text>
             </button>
            <button 
             style={{display:"flex",flexDirection:"row",width:"100%",background:Active("/create_notify")?"#2B3437":"#EAE4DA",border:Active("/create_notify")?"none":"solid 1px #2B3437",
                borderRadius:"5px",padding:"5px",gap:'10px',justifyContent:"left",alignItems:'center'}}
            onClick={()=>{navigate('/create_notify');setnav(false);}}>
                
                <Bell size={"20px"} color={Active("/create_notify")?"#EAE4DA":"#2B3437"}></Bell>
                <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:Active("/create_notify")?"#EAE4DA":"#2B3437",letterSpacing:"1px"}}>
                    Notifications
                </Text>
            </button>
            <button 
             style={{display:"flex",flexDirection:"row",width:"100%",background:Active("/get_notification")?"#2B3437":"#EAE4DA",border:Active("/get_notification")?"none":"solid 1px #2B3437",
                borderRadius:"5px",padding:"5px",gap:'10px',justifyContent:"left",alignItems:'center'}}
            onClick={()=>{navigate('/get_notification');setnav(false);}}>
                
                <Bell size={"20px"} color={Active("/get_notification")?"#EAE4DA":"#2B3437"}></Bell>
                <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:Active("/get_notification")?"#EAE4DA":"#2B3437",letterSpacing:"1px"}}>
                   Get Notifications
                </Text>
            </button>
        </div>
        <div style={{display:"flex",width:"100%",height:"fit-content",position:"sticky",
        justifyContent:"center",alignItems:"center",padding:"5px"}}>
        <button style={{display:"flex",flexDirection:"row",width:"100%",background:'#79270F',borderRadius:"5px",
            padding:"5px",gap:'5px',justifyContent:"left",alignItems:'center'}}>

            <LogOut color="#FFFFFF"></LogOut>
            <Text size={"4"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#FFFFFF",letterSpacing:"1px"}}>
                   Sign out
            </Text>

        </button>        
        </div>
        </div>
        <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
            <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"row",padding:"15px",
                background:"#FFFFFF",justifyContent:"center",alignItems:"center"}}>
                <div style={{width:"100%",height:"100%",display:"flex",gap:"5px",alignItems:"center"}}>
                <div style={{display:"flex",width:"fit-content",height:"fit-content",padding:'5px',background:"#2B3437",borderRadius:"10px"}}
                ><House onClick={handle_nav} size={"30"} color="#ffffff"></House>    
                </div>
                <Text size={"6"} weight={"medium"} style={{fontFamily:"Plus Jakarta Sans",color:"#2B3437"}}>
                   Jamii Keja
                </Text>
                </div>
                <div style={{width:"fit-content",height:"100%",display:"flex",alignItems:"center"}}>
                <Avatar size={"3"} variant="soft" src={profile} radius="full"></Avatar>
                </div>
        </div>
            <div style={{flex:1, overflowY:"auto",width:"100%",height:"100%",background:"#F7F5F0"}}>
                {children}
            </div>
        </div>
         </div>
    )
  }
