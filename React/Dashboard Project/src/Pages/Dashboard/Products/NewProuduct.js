import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User } from "../../Website/Context/UserContext";


export default function NewProuduct(){
        const [title, setTitle] = useState("");
        const [Description, setDescription] = useState("");
        const [image, setImage] = useState("");
        const [accept, setAccept] = useState(false);

        const context = useContext(User);
        const token = context.auth.token;

        const nav = useNavigate();
    
        async function Submit(e){
            e.preventDefault();
            setAccept(true);
            try{
                const formData = new FormData();
                formData.append("title",title);
                formData.append("description",Description);
                formData.append("image",image);
                let res = await axios.post("http://127.0.0.1:8000/api/product/create",
                   formData,
                {
                    headers:{
                    Authorization:"Bearer " + token,
                },
            });
                nav("/dashborad/products");
            } catch (err){
                console.log(err);
                setAccept(true);
            }
            
        }

        return(
        <div>
            <div >
                <div >
                    <form onSubmit={Submit}>
                        <label htmlFor="name">Title:</label>
                        <input id="name" type="text" placeholder="Title..." value={title} onChange={(e)=> setTitle(e.target.value)}></input>
                        {title.length < 1 && accept && <p className="error">title must be more than 1 char</p>}
                        <label htmlFor="email">Description:</label>
                        <input id="email" type="text" placeholder="Description..." required value={Description} onChange={(e)=> setDescription(e.target.value)}></input>
                        {/* {accept  && <p className="error">Description is already been taken </p>} */}
                        <label htmlFor="password">Image:</label>
                        <input id="password" type="file" placeholder="Image..."  onChange={(e)=> setImage(e.target.files.item(0))}></input>
                        {/* {password.length < 8 && accept && <p className="error">Password must be more than 8 char</p>} */}
                        <div style={{textAlign:"center"}}>
                            <button type="submit" className="btn">Create Product</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
