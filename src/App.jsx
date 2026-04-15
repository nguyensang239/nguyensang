import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Wishlist from "./components/Wishlist";
import Cart from "./components/Cart";
import Bank from "./components/Bank";
import ThankYou from "./components/ThankYou.jsx";
import Buy from "./pages/Buy";
import Shopping from "./pages/Shopping";



function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/wishlist" element={<Wishlist />} />
     <Route path="/cart" element={<Cart/>}/>
     <Route path="/checkout" element={<Bank/>} />
     <Route path="/thankyou" element={<ThankYou />} />
<Route path="/buy" element={<Buy />} />
<Route path="/shopping" element={<Shopping/>}/>
        {/* Home có Header */}
        <Route
          path="/home"
          element={
            <>
              <Header />
              <Home />
              <Products/>
              <Footer />
              
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;