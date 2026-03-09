import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import MainLayout from "./LAYOUT/MainLayout";
import HomePage from "./PAGES/Homepage";
import OurServicesPage from "./PAGES/OurServicesPage";

const Router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />     
      <Route path="/ourservices" element={<OurServicesPage />} />
    </Route>
  )
);

function App() {
  return (
    <RouterProvider router={Router} />

    // <>
    //   <Navbar />

    //   {/* Hero */}
    //   <Hero />

    //   {/* Browser Jobs */}
    //   <CardListings />

    //   <ViewAllGadgets />
    // </>
  );
}

export default App;
