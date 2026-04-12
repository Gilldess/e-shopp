import { useDispatch, useSelector } from "react-redux";
import CategoryProduct from "../components/organisms/CategoryProduct"
import Hero from "../components/organisms/Hero"
import Service from "../components/organisms/Service"
import { useEffect } from "react";
import { setProducts } from "../redux/ProductSlice";
import { dummyData } from "../data/Category";
import Product from "../components/organisms/Product";
import Shop from "./Shop";

const Home = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.product);
    
    useEffect(()=> {
        dispatch(setProducts(dummyData))
    },[dispatch])

    return (
        <div>
            <div className="bg-white mt-2 px-4 md:px-6 lg:px-24">
                <Hero />
                <Service/>
                <CategoryProduct />
                <div className="mx-auto py-12">
                    <h2 className="text-2xl font-bold mb-6 text-center">Top Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
                        {
                            products.slice(0, 5).map((product) => (
                                <Product key={product.id} product={product} />
                            ))
                        }
                    </div>
                </div>
            </div>
            <Shop />
        </div>
    )
}

export default Home