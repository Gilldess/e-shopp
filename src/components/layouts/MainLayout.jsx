import { Outlet } from "react-router"
import Navbar from "../organisms/Navbar"
import Footer from "../organisms/Footer"

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <Navbar />
            </header>
            <main>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default MainLayout