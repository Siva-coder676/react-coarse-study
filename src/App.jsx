import { Route,Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/home'
import Checkout from './pages/checkout'
import AuthPage from './pages/auth'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext'
import ProductDetails from './pages/ProductDetails'
import CartProvider from './context/CartContext'

function App() {
  return (
    <AuthProvider>
      <CartProvider>

      
  <div className="app">

    <Navbar/>
   <Routes>
    <Route path= "/"  element={<HomePage/>}/>
    <Route path="/auth" element={<AuthPage/>}/>
    <Route path ="/checkout" element={<Checkout/>}/>
    <Route path='/products/:id' element={<ProductDetails/>}/>
   </Routes>
  </div>
  </CartProvider>
  </AuthProvider>
  );
  
 


}

export default App
