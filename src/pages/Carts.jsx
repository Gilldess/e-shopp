import { FaTrash } from "react-icons/fa"
import EmptyCart from "../assets/img/emptycard.svg"
import { useSelector, useDispatch } from "react-redux"
import { useState } from "react"
import Model from "../components/organisms/Model"
import ChangeAdress from "../components/organisms/ChangeAdress"
import { removeFormCart, decreaseQuantity, increaseQuantity } from "../redux/CardSlice"
import { useNavigate } from "react-router"

const Carts = () => {
    const { cards, totalQuantity, totalPrice } = useSelector(state => state.card)
    const dispatch = useDispatch()
    const [address, setAddress] = useState("main street, 0013")
    const navigate = useNavigate()
    const [isModelOpen, setIsModelOpen] = useState(false)
    return (
        <div className="mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
            {
                cards.length > 0 ? 
                <div>
                    <h3 className="text-2xl font-semibold mb-4">Shopping Cart</h3>
                    <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
                        <div className="md:w-2/3">
                            <div className="flex justify-between border-b items-center mb-4 text-xs font-bold">
                                <p>Product</p>
                                <div className="flex space-x-8">
                                    <p>Price</p>
                                    <p>Quantity</p>
                                    <p>SubTotal</p>
                                    <p>Remove</p>
                                </div>
                            </div>
                            {
                                cards.map((items) => (
                                    <div key={items.id} className="flex items-center justify-between p-3 border-b">
                                        <div className="md:flex items-center space-x-4">
                                            <img src={items.img} alt="" className="w-16 h-16 object-contain rounded-md" />
                                            <div className="flex-1 ml-4">
                                                <h3 className="text-lg font-semibold">{items.name}</h3>
                                            </div>
                                        </div>
                                        <div className="flex space-x-12 items-center">
                                            <p>${items.price}</p>
                                            <div className="flex items-center justify-center border">
                                                <button onClick={() => dispatch(decreaseQuantity(items.id))} className="text-xl font-bold px-1.5 border-r">-</button>
                                                <p className="text-xl px-2">{items.quantity}</p>
                                                <button onClick={() => dispatch(increaseQuantity(items.id))} className="text-xl border-l px-1">+</button>
                                            </div>
                                            <p>${(items.quantity * items.price.toFixed(2))}</p>
                                            <button className="text-red-500 hover:text-red-700" onClick={() => dispatch(removeFormCart(items.id))}>
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
                            <h3 className="text-sm font-semibold mb-5">Cart Total</h3>
                            <div className="flex justify-between mb-5 border-b pb-1">
                                <p className="text-sm">Total Items:</p>
                                <p>{totalQuantity}</p>
                            </div>
                            <div className="mb-4 border-b pb-2">
                                <p>Shipping:</p>
                                <p className="ml-2">
                                    Shipping To {""}
                                    <span className="text-xs font-bold">{address}</span>
                                </p>
                                <button className="text-blue-500 hover:underline mt-1 ml-2" onClick={() => setIsModelOpen(true)}>Change Adress</button>
                            </div>
                            <div className="flex justify-between mb-4">
                                <p>Total Price:</p>
                                <p>${totalPrice.toFixed(2)}</p>
                            </div>
                            <button onClick={()=> navigate('/checkout')} className="w-full bg-red-600 text-white py-2 hover:bg-red-800">Proceed To Checkout</button>
                        </div>
                    </div>
                    <Model isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
                        <ChangeAdress setAddress={setAddress} setIsModelOpen={setIsModelOpen} />
                    </Model>
                </div>
                : <div className="flex flex-col items-center justify-center">
                    <img src={EmptyCart} alt="empty cart" className="h-80" />
                    <div className="mb-8 text-center">
                        <h2 className="text-xl font-bold text-blue-600">Your Cart is Empty</h2>
                        <p className="text-gray-500">Add something to your cart</p>
                    </div>
                </div>
            }
        </div>
    )
}

export default Carts