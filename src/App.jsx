import React,{useState} from 'react'
import Header from './components/Header';
import Home from './pages/Home';
import Footer from './components/Footer';
import ProductDetail from './pages/ProductDetail';
import { Outlet, BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './pages/Cart';
function Layout() {
  return (
    <>
      {/* <Header /> */}
      <Outlet />
      {/* <Footer /> */}
    </>
  )
}
function App() {
  const [cartItems, setCartItems] = React.useState([]);
  return (
    <Router>
      <ToastContainer theme="light" />
      <Header cartItems={cartItems} />
      <Routes>
        <Route path='/' element={<Layout />} >
          <Route index element={<Home />} />
          <Route path='/search' element={<Home />} />
          <Route path="/products/:id" element={<ProductDetail cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/cart" element={<Cart  cartItems={cartItems} setCartItems={setCartItems}/>} />
        </Route>
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
