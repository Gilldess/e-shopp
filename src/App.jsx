import { RouterProvider } from 'react-router'
import { root } from './routers/index'
function App() {
  return (
      <RouterProvider router={root} />
  )
}

export default App