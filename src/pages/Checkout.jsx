import { FaAngleDown, FaAngleUp } from "react-icons/fa"
import MoleculForm from "../components/molecules/MoleculForm"
import { useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router"

function Checkout() {
    const [bilingToggle, setBilingToggle] = useState(true)
    const [shippingToggle, setShippingToggle] = useState(false)
    const [paymentToggle, setPaymentToggle] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState('cod')
    const [shippingInfo, setShippingInfo] = useState({
        adress: '',
        city: '',
        zip: ''
    })

    const { cards, totalPrice } = useSelector((state) => state.card)
    const navigate = useNavigate()
    const handelOrder = () => {
        const newOrder = {
            product: cards,
            orderNumber: 10394847,
            shippingInfo: shippingInfo,
            total: totalPrice, 
        }
        navigate('/orderconfig', {state: newOrder})
    }
  return (
    <div className="mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
        <h3 className="text-2xl font-semibold mb-4">Checkout</h3>
        <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
            <div className="md:w-2/3">
                <div className="border border-gray-700 p-2 mb-6">
                    <div className="flex items-center justify-between"
                    onClick={()=> setBilingToggle(!bilingToggle)}>
                        <h3 className="text-lg font-semibold mb-2">Billing Information</h3>
                        { bilingToggle ? <FaAngleDown /> : <FaAngleUp /> }
                    </div>
                    <div className={`space-y-4 ${bilingToggle ? '' : 'hidden'}`}>
                        <MoleculForm name="name" type="text" label="Nama" placeholder="Enter Name" className="w-full px-3 py-2 border rounded-sm" classLabel="block text-gray-700" />
                        <MoleculForm name="email" type="email" label="Email" placeholder="Enter Email" className="w-full px-3 py-2 border rounded-sm" classLabel="block text-gray-700" />
                        <MoleculForm name="number" type="tel" label="Phone" placeholder="Enter Phone Number" className="w-full px-3 py-2 border rounded-sm" classLabel="block text-gray-700" />
                    </div>
                </div>
                {/* Shipping */}
                <div className="border border-gray-700 p-2 mb-6">
                    <div className="flex items-center justify-between"
                    onClick={()=> setShippingToggle(!shippingToggle)}>
                        <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
                        { shippingToggle ? <FaAngleDown /> : <FaAngleUp /> }
                    </div>
                    <div className={`space-y-4 ${shippingToggle ? '' : 'hidden'}`}>
                        <MoleculForm 
                        onChange={(e)=> setShippingInfo({...shippingInfo, adress: e.target.value})}
                        name="adress" 
                        type="text" 
                        label="Adress" 
                        placeholder="Enter Adress" 
                        className="w-full px-3 py-2 border rounded-sm" 
                        classLabel="block text-gray-700" />
                        <MoleculForm 
                        onChange={(e)=> setShippingInfo({...shippingInfo, city: e.target.value})}
                        name="city" 
                        type="text" 
                        label="City" 
                        placeholder="Enter City" 
                        className="w-full px-3 py-2 border rounded-sm" 
                        classLabel="block text-gray-700" />
                        <MoleculForm 
                        onChange={(e)=> setShippingInfo({...shippingInfo, zip: e.target.value})}
                        name="zipcode" 
                        type="tel" 
                        label="Zip Code" 
                        placeholder="Enter Zip Code" 
                        className="w-full px-3 py-2 border rounded-sm" 
                        classLabel="block text-gray-700" />
                    </div>
                </div>
                {/* payment */}
                <div className="border border-gray-700 p-2 mb-6">
                    <div className="flex items-center justify-between"
                    onClick={()=> setPaymentToggle(!paymentToggle)}>
                        <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
                        { paymentToggle ? <FaAngleDown /> : <FaAngleUp /> }
                    </div>
                    <div className={`space-y-4 ${paymentToggle ? '' : 'hidden'}`}>
                        <MoleculForm 
                        classContainer="flex flex-row items-center mb-2"
                        name="payment" 
                        type="radio" 
                        checked={paymentMethod === 'cod'}
                        label="Cash On Delivery"
                        onChange={()=> setPaymentMethod("cod")}
                        className="order-1"
                        classLabel="block text-gray-700 ml-2 order-2"/>
                        <MoleculForm 
                        classContainer="flex flex-row items-center mb-2"
                        name="payment" 
                        type="radio" 
                        checked={paymentMethod === 'dc'}
                        label="Debit Card"
                        className="order-1"
                        onChange={()=> setPaymentMethod("dc")}
                        classLabel="block text-gray-700 ml-2 order-2" />
                    </div>
                    {
                        paymentMethod === 'dc' && (
                            <div className="bg-gray-100 p-4 rounded-lg mb-4">
                                <h3 className="text-xl font-semibold mb-4">Debit Card Information</h3>
                                <MoleculForm 
                                classContainer="mb-4"
                                classLabel="block text-gray-700 mb-2 font-semibold"
                                className="border p-2 w-full rounded-sm"
                                required
                                label="Card Number"
                                type="text"/>
                                <MoleculForm 
                                classContainer="mb-4"
                                classLabel="block text-gray-700 mb-2 font-semibold"
                                className="border p-2 w-full rounded-sm"
                                required
                                label="Card Holder Name"
                                type="text"/>
                                <div className="flex justify-between mb-4">
                                    <MoleculForm 
                                    classContainer="w-1/2 mr-2"
                                    classLabel="block text-gray-700 mb-2 font-semibold"
                                    className="border p-2 w-full rounded-sm"
                                    label="Expiration Date"
                                    type="text"/>
                                    <MoleculForm 
                                    classContainer="w-1/2 ml-2"
                                    classLabel="block text-gray-700 mb-2 font-semibold"
                                    className="border p-2 w-full rounded-sm"
                                    label="CVV"
                                    type="text"/>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>

            <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
                <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                <div className="space-y-4">
                    {
                        cards.map(item => (
                            <div key={item.id} className="flex justify-between">
                                <div className="flex items-center">
                                    <img src={item.img} alt={item.name} className="w-16 h-16 object-contain rounded-sm" />
                                    <div className="ml-4">
                                        <h4 className="text-md font-semibold">{item.name}</h4>
                                        <p className="text-gray-600">
                                            ${item.price} x {item.quantity}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-gray-800">
                                    ${item.price * item.quantity}
                                </div>
                            </div>
                        )
                    )}
                </div>
                <div className="mb-4 border-t pt-4">
                    <div className="flex justify-between">
                        <p>Total Price:</p>
                        <p className="font-semibold">${totalPrice.toFixed(2)}</p>
                    </div>
                </div>
                <button className="w-full bg-red-600 text-white py-2 mt-6 hover:bg-red-800"
                onClick={handelOrder}>Place Order</button>
            </div>
        </div>
    </div>
  )
}

export default Checkout