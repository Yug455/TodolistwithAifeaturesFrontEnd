import axios from "axios"
import { useState } from "react"
const BASE_URL = import.meta.env.VITE_BASE_URL
const Updateuser = ()=>{
 const [password,setPassword] = useState("")
 const [newpassword,setnewPassword] = useState("")
 const [message,setMessage] = useState("")
  const ChangePassword = async(e)=>{
      e.preventDefault(e)
    try{
       await axios.post(BASE_URL+"/user/updateuser",{
            password,
            newpassword
        },{withCredentials:true})
        setMessage("user updated succesfully")
    }catch(err){
        if(err?.response?.data?.message){
            setMessage(err?.response?.data?.message)
        }
      else if(err?.response?.data){
            setMessage(err?.response?.data)
        }
    }
  }
    return(
         <div className="h-screen w-screen flex items-center justify-center">
        <div className="flex flex-col">
         {
            message && (<span className="bg-red-500 whitespace-nowrap rounded-md w-40 ml-6">{message}</span>)
        }
        <form onSubmit={ChangePassword}>
        <div className="h-80 border border-amber-900 w-72 space-y-5 shadow-2xl rounded-2xl bg-[#7f8fa6] grid grid-cols-[60px_1fr] gap-5 items-center ">
        <label htmlFor="password">Password</label>
         <div className="flex items-center">
            <input id="password" className="border-2 rounded-2xl" type="password" value={password} placeholder="Enter yourpassword" onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <label htmlFor="newPassword">New Password</label>
        <div className="flex items-center">
            <input id="new_Password" className="border-2 rounded-2xl" type="password" value={newpassword} placeholder="Enter your newPassword" onChange={(e)=>setnewPassword(e.target.value)}/>
        </div>
        <div className="flex items-center col-span-2">
            <button type="submit" className="border rounded-md ml-20 w-20  cursor-pointer hover:bg-[#09699d] bg-[#206e98]">Change Password</button></div>
        </div>
        </form>
        </div>
    </div>
 )
}
export default Updateuser