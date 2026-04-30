import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Body from './Components/Body.jsx'
import Signup from './Components/Signup.jsx'
import Login from './Components/Login.jsx'
import Addlist from './Components/Addlist.jsx'
import Getalllist from './Components/Getalllst.jsx'
import UpdateList from './Components/Update.jsx'
import Error from './Components/Error.jsx'
import Updateuser from './Components/Updateuserinfo.jsx'
import { CopilotKit } from "@copilotkit/react-core";
import Chat from './Components/chat.jsx'

const appstore = createBrowserRouter([
 {
  path:"/",
  element:<App/>,
  errorElement:<Error/>,
  children:[
   {
    index:true,
    element:<Body/>,
   },
   {
    path:"signup",
    element:<Signup/>
   },
   {
    path:"chat",
    element:<Chat/>
   },
   {
    path:"login",
    element:<Login/>
   },
   {
    path:"list/addlist",
    element:<Addlist/>
   },
   {
    path:"home/list",
    element:<Getalllist/>
   },
   {
    path:"updateuser",
    element:<Updateuser/>
   },
   {
    path:"userlist/:id",
    element:<UpdateList/>
   },
   ]
   }
])
createRoot(document.getElementById('root')).render(
  
  <StrictMode>  
    <RouterProvider router={appstore}/>
  </StrictMode>,
)
