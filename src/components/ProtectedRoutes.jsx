import {isLoggedIn} from '../pages/localStorage'
import {Navigate,Outlet} from 'react-router-dom'

function ProtectedRoutes() {
    const auth = isLoggedIn()
  return (
    <>
      {auth?<Outlet/>:<Navigate to="/login"/>}
    </>
  )
}

export default ProtectedRoutes