import { Route,Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/home'
import Checkout from './pages/checkout'
import AuthPage from './pages/auth'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
  <div className="app">

    <Navbar/>
   <Routes>
    <Route path= "/"  element={<HomePage/>}/>
    <Route path="/auth" element={<AuthPage/>}/>
    <Route path ="/checkout" element={<Checkout/>}/>
   </Routes>
  </div>
  </AuthProvider>
  );
  
 


}

export default App
