import MoleculForm from "../components/molecules/MoleculForm"
import AtomLink from "../components/atoms/AtomLink"

function Login({openSingUp}) {
  return (
    <div>
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <form>
            <MoleculForm classContainer="mb-4" label="Email" type="email" placeholder="Enter Email" classLabel="block text-gray-700" className="w-full px-3 py-2 border"/>
            <MoleculForm classContainer="mb-4" label="Password" type="password" placeholder="Enter Password" classLabel="block text-gray-700" className="w-full px-3 py-2 border"/>
            <div className="mb-4 flex items-center justify-between">
                <label className="inline-flex items-center">
                    <input type="checkbox" className="form-checkbox"/>
                    <span className="ml-2 text-gray-700">Remember me</span>
                </label>
                <AtomLink to="#" className="text-red-800">Forgot Password</AtomLink>
            </div>
            <div className="mb-4">
                <button className="w-full bg-red-600 text-white py-2" type="submit">Login</button>
            </div>
        </form>
        <div className="text-center">
            <p className="text-gray-700">Don't Have an Account?</p>
            <button onClick={openSingUp} className="text-red-800">Sign Up</button>
        </div>
    </div>
  )
}

export default Login