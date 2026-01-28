import Layout from "@/pages/Layout"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import { Route, Routes } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"

const MainRoute = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute/>}>
        <Route path="/" element={<Layout />} />
      </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default MainRoute