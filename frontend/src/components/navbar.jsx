import { useState } from "react"
import {BoxIcon, DoorClosed, ScanBarcode}from "lucide-react";
import { LogOut } from "lucide-react";
import { Avatar, Text } from "@radix-ui/themes";
import { X } from "lucide-react";
import {Card, Checkbox, CheckboxCards,Separator,TextField} from "@radix-ui/themes"
import profile from "../forms/images/profile.png"
import { Bed, Eye, EyeClosed, House, IdCard, ImageUp, Lock, Mail, MoveLeft, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function NavBar({children}){
    const [nav,setnav]=useState(true);
    const handle_nav=()=>{
        setnav(!nav)
    }
    const navigate=useNavigate();
    return(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"row",background:"white 60%"}}>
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
        
        <div style={{width:"fit-content",height:"100%",display:"flex",flexDirection:"column",padding:"5px",
          position: "absolute",       // ✅ out of flow — doesn't push content
          inset:0,
          zIndex: 10,                  // ✅ above blur
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          transform: nav ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms ease",
        }}>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"row"}}>
        <Avatar fallback="MN"></Avatar>
        <X onClick={handle_nav}></X>
        </div>
        <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}>
            <button style={{width:"100%",height:"fit-content"}} onClick={()=>{navigate('/fetch_rooms');setnav(false);}}>Dashboard</button>
            <button style={{width:"100%",height:"fit-content"}} onClick={()=>{navigate('/reg');setnav(false);}}>Register House</button>
            <button style={{width:"100%",height:"fit-content"}} onClick={()=>{navigate('/create_notify');setnav(false);}}>Create Notification</button>
        </div>
        <div style={{display:"flex",width:"100%",height:"fit-content",position:"sticky",
        justifyContent:"center",alignItems:"center"}}>
            <LogOut></LogOut>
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
            <div style={{width:"100%",height:"100%",background:"#F7F5F0"}}>
                {children}
            </div>
        </div>
         </div>
    )
  }
