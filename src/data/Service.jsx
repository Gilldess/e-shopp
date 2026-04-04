import { FaHeadset, FaLock, FaMoneyBillWave, FaShippingFast, FaTag } from "react-icons/fa";

const Service = [
    {
        icon: <FaShippingFast className="text-3xl text-red-600" />,
        title: "Free Shipping",
        description: "Get your orders delivered with no extra cost."
    },
    {
        icon: <FaHeadset className="text-3xl text-red-600" />,
        title: "24/7 Support",
        description: "Our dedicated support team is available around the clock."
    },
    {
        icon: <FaMoneyBillWave className="text-3xl text-red-600" />,
        title: "Money Back Guarantee",
        description: "If you're not satisfied, we offer a hassle-free refund policy."
    },
    {
        icon: <FaLock className="text-3xl text-red-600" />,
        title: "Secure Payment",
        description: "Your payment is safe and secure with our secure payment system."
    },
    {
        icon: <FaTag className="text-3xl text-red-600" />,
        title: "Best Prices",
        description: "We offer the best prices on all our products."
    },
]

export default Service;