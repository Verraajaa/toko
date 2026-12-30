import { NavLink, Outlet } from "react-router"

export default function AccountLayout() {
    return(
        <div className="max-w-5xl mx-auto px-6 py-10">
            <h1 className="text-3xl font-bold mb-6">Akun saya</h1>

            <nav className="flex gap-4 border-b pb-4 mb-6">
                <NavLink to="/akun/profil">Profil</NavLink>
                <NavLink to="/akun/pesanan">Pesanan</NavLink>
            </nav>

            <Outlet />
        </div>
    )
}