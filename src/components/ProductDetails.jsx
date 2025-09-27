import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { useState, useEffect } from 'react';  


const ProductDetails = () => {

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();


const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);  
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product details:', error);
      }
      if (response.data) {
        navigate('/');
      }
    };

  useEffect(() => {
    fetchProductDetails();
  }, [id]); 

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4 flex flex-col items-center align-middle gap-4 h-screen">
      <h2 className="text-2xl font-bold mb-4">Product Detail</h2>
      <div className="border p-4 rounded shadow-md w-full max-w-5xl flex flex-col items-center">
        <h5 className="text-sm font-bold mb-4 text-blue-500 hover:cursor-pointer" onClick={() => navigate(-1)}>
          🔙 Go back to Products
        </h5>
        <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
        <div className="flex flex-row justify-center items-center p-4 ">
          <div className="mr-4 *:w-1/3 flex flex-col items-center gap-2 *:justify-center *:align-middle">
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "200px" }}
            />
          </div>
          <div className="w-2/3 flex flex-col gap-2">
            <p className="text-lg mb-5">
              <span className="font-bold">Price: </span> ${product.price}
            </p>
            <p className="text-lg">
              <span className="font-bold">Category: </span>
              {product.category}
            </p>
            <p className="text-lg">
              <span className="font-bold">Description: </span>{" "}
              {product.description}
            </p>
            <p className="text-lg">
              <span className="font-bold">Rating: </span> {product.rating.rate}{" "}
              ({product.rating.count} reviews)
            </p>
          </div>
        </div>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer mt-4">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails
