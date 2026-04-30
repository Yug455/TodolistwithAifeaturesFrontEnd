import { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

const BASE_URL = import.meta.env.VITE_BASE_URL

const Getalllist = () => {
  const [getallList, setgetAllList] = useState([])

  useEffect(() => {
    const getlistfun = async () => {
      const res = await axios.get(
        BASE_URL + "/list/home/list",
        {
          withCredentials: true
        }
      )
      setgetAllList(res.data.AllListOfUser || [])
    }
    getlistfun()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center gap-4 flex-wrap">
      {
        getallList.map((res, index) => (
          <div key={index} className="border-2 flex flex-col h-72 w-80 shadow-2xl rounded-md">
            <label htmlFor="title" className="text-xl">Title</label>
            <input value={res.title} id="title" type="text" placeholder="title" className="input h-12" />

            <label htmlFor="body" className="text-xl">Body</label>
            <textarea value={res.body} id="body" className="textarea flex-1" placeholder="body"></textarea>
            <Link to={"/userlist/" + res._id}>  
            <button className="bg-blue-500 cursor-pointer w-full">
              Edit 
            </button>
            </Link>
          </div>
        ))
      }

      <div>
        <Link to="/list/addlist">
          <span className="material-symbols-outlined">
            add_circle
          </span>
        </Link>
      </div>
    </div>
  )
}

export default Getalllist