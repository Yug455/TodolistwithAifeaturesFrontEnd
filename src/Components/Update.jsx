import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
const BASE_URL =import.meta.env.VITE_BASE_URL
const UpdateList = ()=>{
    const {id} = useParams()
    const [title,setTitle] = useState("")
    const [body,setBody] = useState("")
    const [message,setMessage] = useState("")
    const navigate = useNavigate()
      useEffect(()=>{
           const getList =async ()=>{
            const res = await axios.get(BASE_URL+ "/list/userlist/"+id,{
                withCredentials:true
            })
            setTitle(res.data.findone.title)
            setBody(res.data.findone.body)
           }
           getList()
        },[id])
    const handleEdit =async ()=>{
        try{
            const res=await axios.post(BASE_URL+"/list/update/"+id,{
                title,
                body
            },{
                withCredentials:true    
            })
            navigate("/home/list")
        }
        catch(err){
             if (!err.response) {
            // Network error, wrong URL, CORS block etc.
            setMessage("Network error: " + err.message)
            console.error(err)
            return
        }

        else if(err?.response?.data?.message){
                setMessage(err?.response?.data?.message)
            }
            else if(typeof(err.response.data)=="string"){
                setMessage(err.response.data)
            }
            else if(err?.response?.data?.errors?.length>0){
                setMessage(err?.response?.data?.errors[0].msg)
            }
        }
    }
    const handleDelete=async()=>{
        try{
            const res=await axios.delete(BASE_URL+"/list/delete/"+id,{
                withCredentials:true
            })
            navigate("/home/list")
        }catch(err){
      if (!err.response) {
            // Network error, wrong URL, CORS block etc.
            setMessage("Network error: " + err.message)
            console.error(err)
            return
        }

        else if(err?.response?.data?.message){
                setMessage(err?.response?.data?.message)
            }
            else if(typeof(err.response.data)=="string"){
                setMessage(err.response.data)
            }
            else if(err?.response?.data?.errors?.length>0){
                setMessage(err?.response?.data?.errors[0].msg)
            }
        }
    }
    return(
          <div className=" border-2 flex flex-col h-72 w-80 shadow-2xl rounded-md">
                     <label htmlFor="title" className="text-xl">Title</label>
                     <input value={title} id="title" type="text" placeholder="title" className="input h-12" onChange={((e)=>{
                        setTitle(e.target.value)
                     })}/>
                     <label htmlFor="body" className="text-xl">Body</label>
                     <textarea value={body} id="body" className="textarea flex-1" placeholder="body"onChange={((e)=>{
                        setBody(e.target.value)
                     })}></textarea>
                     <div>{
                        message&&<span>{message}</span>
                    }</div>
                     <button className="bg-green-600" onClick={handleEdit}>update</button>
                     <button className="bg-red-600" onClick={handleDelete}>Delete</button>
                    
                </div>
    )
}
export default UpdateList