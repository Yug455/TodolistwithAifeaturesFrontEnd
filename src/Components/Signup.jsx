import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
const BASE_URL = import.meta.env.VITE_BASE_URL
const Signup = ()=>{
    const [username,setUsername] = useState("")
    const [emailId,setEmailId]= useState("")
    const [password,setPassword] = useState("")
   const [message,setMessage] = useState("")
   const navigate = useNavigate()
    const handleOnclick =async ()=>{
    try{  const res=await axios.post(BASE_URL+"/user/signup",{
       name: username,
       emailID:emailId,
       password:password
        }) 
        navigate("login")
        }
        catch(err){
        if (!err.response) {
             setMessage("Server not reachable");
             return;
             }
            if(err.response.data.message){
                 setMessage(err.response.data.error)
            }
           else if(typeof (err.response.data)=="string"){
                setMessage(err.response.data)
           }
           else if(err.response.data.errors && err.response.data.errors.length>0){
            setMessage(err.response.data.errors[0].msg)
           }
           else if(err.response.data.code ==11000){
            setMessage("EmailID already used")
           }
        }
    }
 return(
    <div className="h-screen w-screen flex items-center justify-center">
        <div className="flex flex-col">
         {
            message && (<span className="bg-red-500 whitespace-nowrap rounded-md w-40 ml-6">Error:{message}</span>)
        }
        <div className="h-80 border border-amber-900 w-72 space-y-5 shadow-2xl rounded-2xl bg-[#7f8fa6] grid grid-cols-[60px_1fr] gap-5 items-center ">
        <label htmlFor="Name">Name</label>
        <div className="flex items-center">
            <input id="Name" className="border-2 rounded-2xl" type="text" value={username} placeholder="Enter your name" onChange={(e)=>setUsername(e.target.value)}/>
        </div>
        <label htmlFor="EmailID">EmailID</label>
         <div className="flex items-center">
            <input id="EmailID" className="border-2 rounded-2xl" type="email" value={emailId} placeholder="Enter your emaiID" onChange={(e)=>setEmailId(e.target.value)}/>
        </div>
        <label htmlFor="Password">Password</label>
        <div className="flex items-center">
            <input id="Password" className="border-2 rounded-2xl" type="password" value={password} placeholder="Enter your Password" onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <div className="col-span-2">
           <Link to="/login" className="hover:underline whitespace-nowrap"> already have an account ? Signup</Link>
        </div>
        <div className="flex items-center col-span-2">
            <button onClick={handleOnclick} className="border rounded-md ml-20 w-20  cursor-pointer hover:bg-[#09699d] bg-[#206e98]">Submit</button></div>
        </div>
        </div>
    </div>
 )
}
export default Signup