import { useDispatch, useSelector } from "react-redux";
import CategoryProduct from "../components/organisms/CategoryProduct"
import Hero from "../components/organisms/Hero"
import Service from "../components/organisms/Service"
import { useEffect } from "react";
import { setProducts } from "../redux/ProductSlice";
import { dummyData } from "../data/Category";
import Product from "../components/organisms/Product";

const Home = () => {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product);
    
    useEffect(()=> {
        dispatch(setProducts(dummyData))
    },[dispatch])

    return (
        <div className="bg-white mt-2 px-4 md:px-6 lg:px-24">
            <Hero />
            <Service/>
            <CategoryProduct />
                    <div>
            <h2>Top Products</h2>
            <div>
                {
                    products.products.slice(0, 5).map((product) => (
                        <Product key={product.id} product={product} />
                    ))
                }
            </div>
        </div>
        </div>
    )
}

export default Home