import { Routes, Route } from "react-router";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import Cart from "../pages/Cart";
import ProductDetail from "../pages/ProductDetail";
import AccountLayout from "../pages/Account/AccountLayout";
import Profile from "../pages/Account/Profile";
import Orders from "../pages/Account/Orders";
import ProtectedRoute from "../components/ProtectedRoute";
import Login from "../pages/Login";
import MainLayout from "../layouts/MainLayout";

export default function AppRoutes() {
  const isLoggedIn = true;
  return(
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path="/" element={<Home />} />
        <Route path="/produk" element={<Products />} />
        <Route path="/produk/:id" element={<ProductDetail />} />
        <Route path="/kategori" element={<Categories />} />
        <Route path="/keranjang" element={<Cart />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/akun" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AccountLayout />
          </ProtectedRoute>}>

          <Route path="profil" element={<Profile />} />
          <Route path="pesanan" element={<Orders />} />
        </Route>
      </Route>
    </Routes>
  );
}