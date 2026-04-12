import { useState } from 'react'
import AtomInput from '../atoms/AtomInput'

const ChangeAdress = ({setIsModelOpen, setAddress}) => {
  const [newAddress, setNewAddress] = useState('')
  const onClose = () => {
    setAddress(newAddress)
    setIsModelOpen(false)
  }
  return (
    <div>
        <AtomInput type="text" placeholder="Enter your address" className="border p-2 w-full mb-4" onChange={(e) => setNewAddress(e.target.value)} />
        <div className='flex justify-end'>
            <button className='bg-gray-500 text-white py-2 px-4 rounded-md mr-2' onClick={() => setIsModelOpen(false)}>Cancel</button>
            <button className='bg-blue-500 text-white py-2 px-4 rounded-md' onClick={onClose}>Save Adress</button>
        </div>
    </div>
  )
}

export default ChangeAdress