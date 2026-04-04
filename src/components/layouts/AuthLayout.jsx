import { Outlet } from "react-router"

const AuthLayout = () => {
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="p-8 bg-white shadow-md rounded-lg">
            <Outlet />
        </div>
    </div>
    )
}

export default AuthLayout