import { useLocation } from "react-router"
import AtomLink from "../atoms/AtomLink"
import AtomInput from "../atoms/AtomInput"
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa"
import AtomButton from "../atoms/AtomButton"
const Navbar = ({children}) => {
    const location = useLocation()
    const isAboutPage = location.pathname === '/about'
    return (
        <nav className="bg-white shadow-md">
            <div className="mx-auto px-4 md:px-16 lg:px-24 py-4 flex justify-between items-center">
                {children}
            </div>
            <div>
                <ul className="flex justify-center items-center space-x-10 py-4 text-sm font-bold">
                    <li><AtomLink className="hover:underline" to="/">Home</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/Shop">Shop</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/contact">Contact</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/about">About</AtomLink></li>
                </ul>
            </div>
            {isAboutPage && <p className="text-sm text-gray-500">You are on the about page</p>}
        </nav>
    )
}

Navbar.Header = () => {
    return (
        <AtomLink to="/about" className="font-bold text-lg">E-Shope</AtomLink>
    )
}
Navbar.Body = () => {
    return (
        <form className="relative flex-1 mx-4" onSubmit={()=>{}}>
            <AtomInput type="text" placeholder="Search Product" className="w-full border py-2 px-4" />
            <AtomButton type="submit" className="absolute top-3 right-3 text-red-500">
                <FaSearch />
            </AtomButton>
        </form>
    )
}
Navbar.Footer = () => {
    return (
        <div className="flex space-x-4 items-center">
            <AtomLink to="/cart">
                <FaShoppingCart className="text-lg" />
            </AtomLink>
            <button className="hidden md:block">Login</button>
            <button className="block md:hidden">
                <FaUser />
            </button>
        </div>
    )
}

export default Navbar