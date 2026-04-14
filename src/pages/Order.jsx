import { useLocation, useNavigate } from "react-router"

function Order() {
    const locatio = useLocation()
    const data = locatio.state
    const navigate = useNavigate()
  return (
    <div className="mx-auto py-8 px-4 md:px-6 lg:px-24">
        <h2 className="text-2xl font-semibold mb-4">Thank you for your order</h2>
        <p>Your Order has been placed successfully you will recieve and email confirmation shortly</p>
        <div className="mt-6 p-4 order rounded-lg bg-gray-100">
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <p>Order Number: {data.orderNumber}</p>
            <div className="mt-4">
                <h4 className="text-md font-semibold mb-2">Shipping Information</h4>
                <p>{data.shippingInfo.adress}</p>
                <p>{data.shippingInfo.city}</p>
                <p>{data.shippingInfo.zip}</p>
            </div>
            <div className="mt-4">
                <h4 className="text-md font-semibold mb-2">Items Ordered</h4>
                {
                    data.product.map(product => (
                        <div className="flex justify-between mt-2" key={product}>
                            <p>{product.name} (x{product.quantity})</p>
                            <p>{product.price * product.quantity}</p>
                        </div>
                    ))
                }
            </div>
            <div className="mt-4 flex justify-between">
                <p>Total Price:</p>
                <p className="font-semibold">{data.total.toFixed(2)}</p>
            </div>
        </div>
            <div className="mt-6">
                <button className="bg-green-500 text-white py-2 px-4 hover:bg-green-600">Order Tracking</button>
                <button onClick={()=> navigate('/')} className="ml-4 bg-red-600 text-white py-2 px-4 hover:bg-red-800">Continue Shopping</button>
            </div>
    </div>
  )
}

export default Order