import { Navigate, Outlet } from "react-router-dom";
import * as cookie from "cookie";


const ProtectedRoute = () => {
  const token = cookie.parse(document.cookie).token;
  const isAuthenticated = token ? true : false;
  return (
    isAuthenticated ? <Outlet/> : <Navigate to='/login'/>
  )
}

export default ProtectedRoute