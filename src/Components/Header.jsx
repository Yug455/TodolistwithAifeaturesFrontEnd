import axios from "axios"
import { useState } from "react"
import { Link } from "react-router-dom"
const BASE_URL = import.meta.env.VITE_BASE_URL
const isLoggedIn = localStorage.getItem("token");
const Header = ()=>{
    const [message,setMessage]=useState("")
const Deleteuser = async()=>{
    try{
        await axios.delete(BASE_URL+"/user/deleteuser",{
            withCredentials:true
        })
        setMessage("user deleted succesfully")
    }catch(err){
        setMessage("something went wrong")
    }
}
return(
<div className="navbar bg-base-100 shadow-sm justify-center">
    <Link to="login"><button className="btn btn-ghost text-xl">TodoApp</button></Link>
  <div>
    {message && <p>{message}</p>}
    <button className="border bg-red-600 hover:bg-red-700 cursor-pointer ml-80" onClick={Deleteuser}>Delete user</button>
</div>
</div>

)
}
export default Header