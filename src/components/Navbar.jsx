import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className="bg-gray-800 text-white p-4 flex justify-between items-center m-auto px-20">
        <h1 className="text-2xl hover:gray-700 hover:cursor-pointer">
          <Link to="/">My Shop</Link>
        </h1>
        <ul className="flex space-x-4 mr-10 flex-row gap-10">
          <li className="hover:bg-gray-700 hover:cursor-pointer">
            <Link to="/">Home </Link> 
          </li>
          <li className="hover:bg-gray-700 hover:cursor-pointer">
            <Link to="/products">Products</Link>
          </li>
          <li className="hover:bg-gray-700 hover:cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar
