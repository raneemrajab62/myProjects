import { Outlet } from "react-router-dom";
import SideBar from "../../Component/SideBar"
import TopBar from "../../Component/TopBar";
import './dashborad.css';


export default function Dashborad(){
    return (
        <div>
            <TopBar />
            <div className="content-flex">
                <SideBar />
               <div style={{width:"80%"}}>
                <Outlet />
               </div>
            </div>
        </div>
    );
}