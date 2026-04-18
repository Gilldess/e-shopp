const Model = ({isModelOpen, setIsModelOpen, children}) => {
  if(!isModelOpen) return null
  return (
    <div className='fixed inset-0 bg-gray-800/70 flex items-center justify-center z-30'>
        <div className='bg-white rounded-lg p-6 w-full max-w-md relative'>
            <button className='absolute top-4 right-4 text-gray-400 text-3xl' onClick={() => setIsModelOpen(false)}>&times;</button>
            <div>{children}</div>
        </div>
    </div>
  )
}

export default Model