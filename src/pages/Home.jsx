import { Link } from "react-router";

export default function Home() {
    return(
        <div className="bg-gray-50 min-h-screen">
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="max-w-2xl">
                <p className="text-blue-600 font-semibold mb-3"> Selamat Datang di TokoKita </p>
                <h1 className="text-5xl font-bold text-gray-800 leading-tight mb-6"> Temukan Produk Favoritmu dengan Mudah </h1>

                <p className="text-gray-500 text-lg mb-8"> Berbagai pilihan produk menarik tersedia untuk memenuhi kebutuhan sehari-harimu. </p>
                <Link to="/produk" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition" > Lihat Semua Produk </Link>
                
            </div>
        </section>
    </div>
    )
}