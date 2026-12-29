import { Link, NavLink } from "react-router";

export default function Navbar() {
    const navClass = ({ isActive }) => `px-4 py-2 rounded-lg transition ${isActive ? "bg-blue-700 text-while font-semibold" : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"}`;
    return(
        <div>
            <nav className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold text-blue-600">Toko eyaa</Link>

                    <div className="flex items-center gap-3">
                        <NavLink to="/" className={navClass}>Beranda</NavLink>
                        <NavLink to="/produk" className={navClass} >Produk</NavLink>
                        <NavLink to="/kategori" className={navClass}>Kategori</NavLink>
                        <NavLink to="/keranjang" className={navClass}>Keranjang</NavLink>
                    </div>
                </div>
            </nav>
        </div>
    )
}