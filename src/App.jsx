import React from 'react'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Home from './components/Home'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import ProductDetails from './components/ProductDetails'
import Footer from './components/Footer'
import Layout from './Layout'
import Error from './components/Error'

const App = () => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Products" element={<Products />} />
          {/* <Route path="/Products/:id" element={<ProductDetails />} /> Dynamic rounting that shows single product */}
          <Route path="/Products/:id" element={<ProductDetails />} />
          {/* fallback for invalid URL */}
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App
