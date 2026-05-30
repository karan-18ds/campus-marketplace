import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Marketplace from "./pages/Marketplace";
import AiListing from "./pages/AiListing";
import ProductDetails from "./pages/ProductDetails";
import AcademicHub from "./pages/AcademicHub";
import EditProduct from "./pages/EditProduct";
import Settings from "./pages/Settings";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />
   
      <Route
  path="/dashboard"
  element={<Dashboard />}
/>

   <Route
  path="/marketplace"
  element={<Marketplace />}
  />

  <Route
  path="/ai-listing"
  element={<AiListing />}
/>

<Route
  path="/product/:id"
  element={<ProductDetails />}
/>

<Route
  path="/academicHub"
  element={<AcademicHub />}
/>

<Route
  path="/edit-product/:id"
  element={<EditProduct />}
/>

<Route
  path="/settings"
  element={<Settings />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;