import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

export default function App() {
  return(
    <>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produk" element={<Products />} />
        <Route path="/kategori" element={<Categories />} />
        <Route path="/keranjang" element={<Cart />} />
      </Routes>
    </>
    
  );
}