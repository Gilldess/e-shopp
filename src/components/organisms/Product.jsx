import { FaShoppingBag, FaStar } from "react-icons/fa";

const Product = ({product}) => {
    const { img, name, price} = product;
    return (
        <div>
            <img src={img} alt="" className=""/>
            <h3>{name}</h3>
            <p>${price}</p>
            <div>
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
            </div>
            <div>
                <FaShoppingBag />
                <span>Add to Cart</span>
            </div>
        </div>
    )
}

export default Product;