import Header from "../../../Component/Header";
import { useContext, useState } from "react";
import axios from "axios";
import "./login.css";
import {User} from"./../Context/UserContext";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

export default function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState('');
    const [accept, setAccept] = useState(false);
    const [err, setErr] = useState(false);

    const nav = useNavigate();

    const cookie = new Cookies();
    const user = useContext(User);

    async function Submit(e){
        e.preventDefault();
        setAccept(true);
        try{
            let res = await axios.post("http://127.0.0.1:8000/api/login",{
                email:email,
                password:password,
            });
            const token = res.data.data.token;
            cookie.set("Bearer ", token, {path:"/"});
            const userDetails = res.data.data.user;
            user.setAuth({token, userDetails});
            nav("/dashborad");
        } catch (err){
            if( err.response.status === 401){
                setErr(true);
            }
            setAccept(true);
        }
        
    }

    return(
    <div>
          <Header />
        <div className="parent login">
            <div className="register login">
                <form onSubmit={Submit}>
                    <label htmlFor="email">Email:</label>
                    <input id="email" type="email" placeholder="Email..." required value={email} onChange={(e)=> setEmail(e.target.value)}></input>
                   
                    <label htmlFor="password">Password:</label>
                    <input id="password" type="password" placeholder="Password..." value={password} onChange={(e)=> setPassword(e.target.value)}></input>
                    {password.length < 8 && accept && <p className="error">Password must be more than 8 char</p>}
                    <div style={{textAlign:"center"}}>
                        <button type="submit">Login</button>
                    </div>
                    {accept && err && <p className="error">Wrong Email or password</p>}
                </form>
            </div>
        </div>
    </div>
)
}