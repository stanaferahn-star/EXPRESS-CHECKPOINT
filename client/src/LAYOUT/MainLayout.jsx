import { Outlet } from "react-router-dom"
import Navbar from "../COMPONENTS/Navbar"
// import CardListings from "../COMPONENTS/CardListings"
import ViewAllGadgets from "../COMPONENTS/ViewAllGadgets"
const MainLayout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    {/* <CardListings/> */}
    <ViewAllGadgets/>
    </>
  )
}

export default MainLayout