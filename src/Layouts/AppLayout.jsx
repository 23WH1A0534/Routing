import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

const AppLayout = () => {
  return (
    <>
      <Navbar />
      <div
        style={{
          border: "1px solid black",
          padding: "10px",
        }}
      >
        <Outlet />
      </div>
    </>
  )
}

export default AppLayout