import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import AtomLink from "../atoms/AtomLink";
import AtomInput from "../atoms/AtomInput";

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8 px-4 md:px-16 lg:px-24">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-xl font-semibold">e-Shop</h3>
                    <p className="mt-4">Your one-step fot all your needs. Shop with use and experience the best online shopping experience.</p>
                </div>
                <div className="flex flex-col md:items-center">
                    <h4 className="text-lg font-semibold">Quick Links</h4>
                    <ul className="mt-4 space-y-2">
                        <li><AtomLink className="hover:underline" to="/">Home</AtomLink></li>
                        <li><AtomLink className="hover:underline" to="/shop">Shop</AtomLink></li>
                        <li><AtomLink className="hover:underline" to="/contact">Contact</AtomLink></li>
                        <li><AtomLink className="hover:underline" to="/about">About</AtomLink></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold">Follow Us</h4>
                    <div className="flex space-x-4 mt-4">
                        <AtomLink className="hover:text-gray-400" to="https://facebook.com" target="_blank"><FaFacebook /></AtomLink>
                        <AtomLink className="hover:text-gray-400" to="https://github.com" target="_blank"><FaGithub /></AtomLink>
                        <AtomLink className="hover:text-gray-400" to="https://instagram.com" target="_blank"><FaInstagram /></AtomLink>
                        <AtomLink className="hover:text-gray-400" to="https://linkedin.com" target="_blank"><FaLinkedin /></AtomLink>
                    </div>
                    <form className="flex items-center justify-center mt-8">
                        <AtomInput type="email" placeholder="Enter your email" className="w-full p-2 rounded-l-lg bg-gray-800 border border-gray-600" />
                        <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-r-lg">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-4">
                <div className="mx-auto flex flex-col md:flex-row justify-between items-center">
                    <p>&copy; 2026 e-Shop. All rights reserved</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <AtomLink className="hover:underline" to="/privacy">Privacy Policy</AtomLink>
                        <AtomLink className="hover:underline" to="/terms">Terms of Service</AtomLink>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;