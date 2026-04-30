import { useState } from "react"
const BASE_URL = import.meta.env.VITE_BASE_URL
import axios from "axios"
import { useCopilotAction } from "@copilotkit/react-core";
import { useNavigate } from "react-router-dom"
import Chat from "./chat";
const Addlist = ()=>{
    const [body,setBody]=useState("")
    const [title,setTitle] = useState("")
    const [message,setMessage] = useState("")
    const [type,setType]=useState("error")
    const navigate = useNavigate()
    const addlist = async()=>{
        try{
          const res=await axios.post(BASE_URL+"/list/addlist",{
                title,
                body,
            },{
                withCredentials:true
            })
            setMessage(res.data.message)
            setType("success")
            navigate("/home/list")
        }catch(err){
            if(err?.response?.data?.message){
                setMessage(err?.response?.data?.message)
            }
             else if(typeof(err?.response?.data) == "string"){
                setMessage(err?.response?.data)
            }
              else if(err?.response?.data?.errors?.length>0){
                setMessage(err?.response?.data?.errors[0].msg)
            }
        }
    }
const sendMessage = async (message) => {
  const res = await axios.post("http://localhost:3000/chat", {
    message,
  });

  console.log(res.data);
};
 return(<><Chat/>
    <div className="min-h-screen flex items-center justify-center">
        <div className=" border-2 flex flex-col h-72 w-80 shadow-2xl">
            <label htmlFor="title" className="text-xl">Title</label>
                <input id="title" type="text" placeholder="title" className="input h-12" onChange={(e)=>{
                    setTitle(e.target.value)
                }}/>
                 <label htmlFor="body" className="text-xl">Body</label>
                <textarea id="body" className="textarea flex-1" placeholder="body" onChange={(e)=>{
                    setBody(e.target.value)
                }}></textarea>
                <div>{ 
                    message && <p className={type=="error"? "text-red-500" : "text-green-500"}>{message}</p>
                    }</div>
            <div className="flex justify-center">
                <button className="bg-green-600 text-white cursor-pointer hover:bg-green-800 w-full" onClick={addlist}>Add list</button>
            </div>
        </div>
    </div>
    </>
 )
}
export default Addlist