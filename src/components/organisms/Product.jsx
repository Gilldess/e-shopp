import { FaShoppingBag, FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addCard } from "../../redux/CardSlice";
import AtomLink from "../atoms/AtomLink";


const Product = ({product}) => {
    const dispatch = useDispatch()
    const handleAddToCart = (e, product) => {
        e.stopPropagation()
        e.preventDefault()
        dispatch(addCard(product))
        alert("Product added to cart!")
    }
    const { img, name, price} = product;
    return (
        <AtomLink to={`/product/${product.id}`}>
        <div className="bg-white p-4 shadow rounded-md relative border transform transition-transform duration-300 hover:scale-105">
            <img src={img} alt="" className="w-full h-48 object-contain mb-4"/>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="text-gray-500">${price}</p>
            <div className="flex items-center mt-2 text-yellow-500">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
            </div>
            <div onClick={(e) => handleAddToCart(e, product)} className="absolute bottom-4 right-2 flex items-center justify-center w-8 h-8 bg-red-600 group text-white  text-sm rounded-full hover:w-32 hover:bg-red-700 transition-a duration-300">
                <FaShoppingBag className="group-hover:hidden" />
                <span className="hidden group-hover:block">Add to Cart</span>
            </div>
        </div>
        </AtomLink>
    )
}

export default Product;