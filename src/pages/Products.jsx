import { Link } from "react-router";
import products from "../data/Product";

export default function Products() {
    return(
        <div className="max-w-7xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8">Daftar Produk</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="border rounded-xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-3">{product.name}</h2>

                        <p className="text-blue-600 font-bold mb-3">Rp {product.price.toLocaleString("id-ID")}</p>
                        <p className="text-gray-500 mb-5">{product.description}</p>

                        <Link to={`/produk/${product.id}`} className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Lihat Detail</Link>
                    </div>
                ))}
            </div>
            <p>Berikut adalah prodeuk yang tersedia</p>
        </div>
    )
}