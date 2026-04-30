import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
const BASE_URL= import.meta.env.VITE_BASE_URL
const Login = ()=>{
  const [emailID,setEmailID] =useState("")
  const [password,setPassword]=useState("")
  const [message,setMessage]=useState("")
  const navigate = useNavigate()
  const handlelogin=async(e)=>{
    e.preventDefault()
    try{
     const res=await axios.post(BASE_URL+"/user/login",{
      emailID,
      password
     },
    {
      withCredentials:true
    })
     setMessage(res.data.message)
     navigate("/home/list")
    }catch(err){
      if(err?.response?.data?.message){
        setMessage(err.response.data.message)
      }
     else if(typeof(err?.response?.data)=="string"){
        setMessage(err.response.data)
      }
     else if(err?.response?.data?.errors){
        setMessage(err.response.data.errors[0].msg)
      }
    }
  }

  useEffect(()=>{
    console.log(message)
  },[message])
    return(
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Login now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form className="fieldset" onSubmit={handlelogin}>
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" onChange={(e)=>{
            setEmailID(e.target.value)
          }} />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" onChange={(e)=>{
            setPassword(e.target.value)
          }}/>
          <div><a className="link link-hover">Forgot password?</a>
          <Link to="/signup" className="hover:underline ml-4">not have account? Signup</Link>
          </div>
          <div className="text-xl text-red-500">  {
            message && (<p>{message}</p>)
          }
          </div>
          <button className="btn btn-neutral mt-4" type="submit">Login</button> 
        </form>
      </div>
    </div>
  </div>
</div>
    )
}
export default Login