import { useLocation, useNavigate } from "react-router"
import AtomLink from "../atoms/AtomLink"
import AtomInput from "../atoms/AtomInput"
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa"
import AtomButton from "../atoms/AtomButton"
import { useDispatch, useSelector } from "react-redux"
import { setSearchTerm } from "../../redux/ProductSlice"
import { useState } from "react"
import Model from "./Model"
import Signup from "../../pages/Signup"
import Login from "../../pages/Login"

const Navbar = () => {
    const { cards }  = useSelector(state => state.card)
    const location = useLocation()
    const isAboutPage = location.pathname === '/about'
    const [isModule, setIsModule] = useState(false)
    const [isLogin, setIsLogin] = useState(true)
    const [search, setSearch] = useState('')
    const dispach = useDispatch()
    const navigate = useNavigate()

    const handelSearch = (e) => {
        e.preventDefault()
        dispach(setSearchTerm(search))
        navigate('/filter-data')
    }

    const openSignUp = () => {
        setIsLogin(false)
        setIsModule(true)
    }
    const openLogin = () => {
        setIsLogin(true)
        setIsModule(true)
    }

    return (
        <nav className="bg-white shadow-md">
            <div className="mx-auto px-4 md:px-16 lg:px-24 py-4 flex justify-between items-center">
                <AtomLink to="/" className="font-bold text-lg hidden md:block">E-Shope</AtomLink>
                <form onSubmit={handelSearch} className="relative flex-1 mx-4">
                    <AtomInput type="text" placeholder="Search Product" className="w-full border py-2 px-4" onChange={(e)=> setSearch(e.target.value)} />
                    <AtomButton type="submit" className="absolute top-3 right-3 text-red-500">
                        <FaSearch />
                    </AtomButton>
                </form>
                <div className="flex space-x-4 items-center">
                    <AtomLink className="relative" to="/cart">
                        <FaShoppingCart className="text-lg" />
                        { cards.length > 0 && <span className="absolute -top-1 text-xs w-4 left-3 bg-red-600 rounded-full flex justify-center items-center text-white">{cards.length}</span>}
                    </AtomLink>
                    <button onClick={()=> setIsModule(true)} className="hidden md:block">Login</button>
                    <button className="block md:hidden">
                        <FaUser />
                    </button>
                </div>
            </div>
            <div>
                <ul className="flex justify-center items-center space-x-10 py-4 text-sm font-bold">
                    <li><AtomLink className="hover:underline" to="/">Home</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/Shop">Shop</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/#category" >Category</AtomLink></li>
                    <li><AtomLink className="hover:underline" to="/about">About</AtomLink></li>
                </ul>
            </div>
            <Model isModelOpen={isModule} setIsModelOpen={setIsModule}>
                {
                    isLogin ? <Login openSingUp={openSignUp} /> : <Signup openLogin={openLogin} />
                 }
            </Model>
            {isAboutPage && <p className="text-sm text-gray-500">You are on the about page</p>}
        </nav>
    )
}

export default Navbar