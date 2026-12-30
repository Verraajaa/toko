import { Link, useParams } from "react-router"
import products from "../data/Product";

export default function ProductDetail() {
    const { id } = useParams();

    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return(
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>

                <Link to="/produk" className="text-blue-600 underline">Kembali ke produk</Link>
            </div>
        )
    }

    return(
        <div className="max-w-4xl mx-auto px-6 py-16">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-2xl text-blue-600 font-semibold mt-4">Rp { product.price.toLocaleString("id-ID") }</p>
            <p className="text-gray-600 mb-8">{product.description}</p>

            <Link to="/produk" className="bg-blue-600 text-white px-5 py-3 mt-5 rounded-lg hover:bg-blue-700">Kembali</Link>
        </div>
    )
}