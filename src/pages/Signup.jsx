import MoleculForm from "../components/molecules/MoleculForm"

function Signup({openLogin}) {
  return (
    <div>
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        <form>
            <MoleculForm classContainer="mb-4" label="Name" type="text" placeholder="Enter Name" classLabel="block text-gray-700" className="w-full px-3 py-2 border"/>
            <MoleculForm classContainer="mb-4" label="Email" type="email" placeholder="Enter Email" classLabel="block text-gray-700" className="w-full px-3 py-2 border"/>
            <MoleculForm classContainer="mb-4" label="Password" type="password" placeholder="Enter Password" classLabel="block text-gray-700" className="w-full px-3 py-2 border"/>
            <div className="mb-4">
                <button className="w-full bg-red-600 text-white py-2" type="submit">Sign Up</button>
            </div>
        </form>
        <div className="text-center">
            <p className="text-gray-700">Already Have an Account?</p>
            <button className="text-red-800" onClick={openLogin}>Login</button>
        </div>
    </div>
  )
}

export default Signup