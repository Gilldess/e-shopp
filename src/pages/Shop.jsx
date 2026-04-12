import { useSelector } from "react-redux";
import Product from "../components/organisms/Product";

const Shop = () => {
const { products } = useSelector((state) => state.product);

    return (
            <div className="mx-auto py-12 px-4 md:px-6 lg:px-24">
                <h2 className="text-2xl font-bold mb-6 text-center">Product Shop</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
                    {
                        products.map((product) => (
                            <Product key={product.id} product={product} />
                        ))
                    }
                </div>
            </div>
    )
}

export default Shop;