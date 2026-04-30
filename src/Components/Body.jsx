import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
const Body = ()=>{
    const navigate = useNavigate()
return(<div>
    <h1>Please login first to see content</h1>
    <Link to="/login"><button className="cursor-pointer border bg-blue-400">Login</button></Link>
</div>)
}
export default Body