import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Login } from './pages/Login'
import { Admin } from './pages/Admin'
import { Navbar } from './components/Common/Navbar'
import { ProtectedRoute } from './components/Common/ProtectedRoute'
import { useSelector } from 'react-redux'
import { currentUserSelector } from './redux/slices/userSlice'
import { Home } from './pages/Home'
import { ProductDetails } from './pages/ProductDetails'
import { Cart } from './pages/Cart'

function App() {
  const currentUser = useSelector(currentUserSelector)

  return (
    <>
      <div>
        <BrowserRouter>
          {currentUser && <Navbar />}
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/admin' element={<ProtectedRoute onlyAdmin={true}><Admin /></ProtectedRoute>} />
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path='/product/:id' element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
            <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
