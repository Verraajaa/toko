import { useNavigate } from "react-router"

export default function Cart() {
    const navigate = useNavigate();

    return(
        <div className="max-w-5xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-4">Keranjang belanja</h1>
            <p className="text-gray-500 mb-6">Keranjang kamu masih kosong</p>
            
            <button onClick={() => navigate("/produk")} className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">Lanjut belanja</button>
            
            <button onClick={() => navigate(-1)}>Kembali</button>
            <button onClick={() => navigate("/")}>Beranda</button>
        </div>
    )
}