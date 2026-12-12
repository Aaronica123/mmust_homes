import "@radix-ui/themes/styles.css"
import { Theme } from "@radix-ui/themes";
import {BrowserRouter as Router, Route,Routes} from "react-router-dom";
import './App.css'
import "./index.css"
import Register_Form from "./forms/register";
import Home from "./forms/rooms";
import NavBar from "./components/navbar";
import Login from "./forms/login";
import { Auth } from "./auth/auth";
import Create_user from "./forms/create";
import Landing from "./forms/landing";
import N from "./forms/new";
import { Toaster } from "@/components/ui/sonner"
import Register from "./rooms/register_rooms";
import Fetch_Rooms from "./rooms/fetch_rooms";
import Map from "./rooms/map";
import im1 from "./forms/images/im1.png"
import im2 from "./forms/images/im2.png"
import Create_Notification from "./rooms/notification";
import Fetch_notification from "./rooms/get_notifications";
function App() {


  return (
    <Theme>
    <Toaster />
    <Router>
      <Routes>
       <Route path="/map" element={<Map im={[im1,im2]}></Map>} />
        <Route path="/fetch_rooms" element={<NavBar>
          
          <Fetch_Rooms/>
          </NavBar>
          }/>
          <Route element={<NavBar><Fetch_notification/></NavBar>} path="/get_notification"/>
        <Route element={
          <NavBar>
          <Create_Notification/>
          </NavBar>
        } path="/create_notify"/>  
        <Route path="/reg" element={
          <NavBar>
          <Register/>
          </NavBar>
          }/>
        <Route path="/register" element={
          <Auth>
          <NavBar>
          <Register_Form/>
          </NavBar>
          </Auth>
          }/>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/create_user" element={<Create_user/>}/>
        <Route path="/houses" element={
          <Auth>
          <NavBar>
          <Home/>
          </NavBar>
          </Auth>
        }/>
      </Routes>
    </Router>
    </Theme>
  )
}

export default App
