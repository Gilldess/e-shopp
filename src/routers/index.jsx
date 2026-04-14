import { createBrowserRouter } from "react-router";
import MainLayout from "../components/layouts/MainLayout";
import Home from "../pages/Home";
import AuthLayout from "../components/layouts/AuthLayout";
import About from "../pages/About";
import Shop from "../pages/Shop";
import Carts from "../pages/Carts";
import Checkout from "../pages/Checkout";
import Order from "../pages/Order";

export const root = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {path: '/', element: <Home />},
            {path: '/shop', element: <Shop />},
            {path: '/about', element: <About />},
            {path: '/cart', element: <Carts />},
            {path: '/checkout', element: <Checkout />},
            {path: '/orderconfig', element: <Order />},
        ]
    },
    {
        element: <AuthLayout />,
        children: [
            {path: '/login', element: <h1 className="text-fuchsia-500">login</h1>},
            {path: '/register', element: <h1 className="text-fuchsia-500">register</h1>}
        ]
    }
])

