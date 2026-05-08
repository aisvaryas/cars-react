import { useNavigate } from "react-router-dom";
import { useState } from "react";
const Signup=()=>{
  let nav = useNavigate();
  let [user, setUser] = useState("");
  let [pwd, setPwd] = useState("");

  const register=()=>{
    localStorage.setItem("username", user);
    localStorage.setItem("password", pwd);

    nav("/")



  }


    return(<>

    <input type="text" placeholder="Enter username" onChange={(e)=>setUser(e.target.value)}/><br/>
    <input type="text" placeholder="Enter password" onChange={(e)=>setPwd(e.target.value)}/><br/>

    <button onClick={register}>Signup</button>
    </>)
}

export default Signup