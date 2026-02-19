import "./Navbar.css"
import {Link} from "react-router-dom"
function Navbar(){
    return(
        <div id="nav">
            <h2>shruthi</h2>
            <div id="nav-links">
                <Link to ="/BgColor">BgColor</Link>
                <Link to ="/Home">Home</Link>
                <Link to="/About">About</Link>
                <Link to="/Contact">Contact</Link>
                <Link to="/Services">Services</Link>                
                <Link to="/Count">Count</Link>                
            </div>
            
        </div>
    )
}
export default Navbar