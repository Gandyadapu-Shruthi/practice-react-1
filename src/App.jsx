import Navbar from "./Navbar"
import Click from "./Click"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import Services from "./Services"
import {Routes,Route,BrowserRouter} from "react-router-dom"
import Count from "./Count"
import BgColor from "./BgColor"
function App(){
  return(
    <div>
       <Navbar/>
       <Routes>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Services" element={<Services/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Count" element={<Count/>}/>
        <Route path="/BgColor" element={<BgColor/>}/>
       </Routes>
    </div>
   
    
  )
}
export default App