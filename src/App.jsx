import Home from "./Components/Home"
import Header from "./Components/Header"
import Body from "./Components/Body"
import Footer from "./Components/Footer"
import { Outlet } from "react-router-dom"
import { CopilotChat } from "@copilotkit/react-ui";
import Chat from "./Components/chat"
const App = ()=>{
return(
  <>
<Header/>
<Outlet/>
<Footer/>
</>
)
}

export default App