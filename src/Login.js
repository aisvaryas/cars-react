import { useState,useEffect } from "react";
import "./App.css"
import { useNavigate } from "react-router-dom";
const Login=()=>{
 
    let [user,setUser]=useState();
    let [pwd,setPwd]=useState();
    let [status,setStatus]=useState();
    let nav=useNavigate()
    
 
    const handleUser=(e)=>{
        setUser(e.target.value);
    }
    const handlePwd=(e)=>{
        setPwd(e.target.value);
    }

    useEffect(()=>{
        let us=localStorage.getItem("username")
        if(us){
        nav("/welcome",{state: {name:us}});
        }


    },[])
    const LoginStatus=()=>{
    let u = localStorage.getItem("username");
    let p = localStorage.getItem("password");
        if(user === u && pwd === p){
            
            setStatus("login success");
            nav("/welcome",{state: {name:user}})
            
        }
        else{
            setStatus("Login failed");
        }
    }
 
 
 
    return (<div>
<div className="d1">
<input type="text" placeholder="Enter username" onChange={handleUser}/>
<input type="text" placeholder="Enter password" onChange={handlePwd}/>
<h1>status : {status}</h1>
<button onClick={LoginStatus}> Login</button>
<button onClick={() => nav("/signup")}>
  Signup
</button>
 
        </div>
 
 
 
    </div>)
}
 
export default Login;