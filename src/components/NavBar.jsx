
import {NavLink} from "react-router-dom";
import "../styles/navbar.css"
function NavBar() {
  return (
    <>
        <nav className="navbar">
            <div>
                <h2>Job Tracker Application</h2>
            </div>
            <div className="links">
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>
                  <NavLink to="/add-job">
                    + Add Job
                </NavLink>
            </div>
            
        </nav>    
    
    </>
  )
}

export default NavBar