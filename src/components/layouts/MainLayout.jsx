import { Outlet } from "react-router"
import Navbar from "../organisms/Navbar"

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <Navbar>
                    <Navbar.Header />
                    <Navbar.Body />
                    <Navbar.Footer />
                </Navbar>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout