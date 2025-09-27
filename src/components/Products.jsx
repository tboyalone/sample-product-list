import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';


const Products = () => {

    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('https://fakestoreapi.com/products');
            const data = response.data;
            setProducts(data);
            console.log(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

  return (
    <div className="mx-auto p-4 ml-3 flex flex-col items-center gap-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-row flex-wrap gap-4 p-4 hover:shadow-lg transform hover:scale-105 transition duration-300 hover:cursor-pointer rounded-lg object-contain"
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "300px",
            }}
          >
            <Link to={`/Products/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                style={{ width: "100%", height: "auto" }}
              />
              <h2>{product.title}</h2>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
              <div className="flex justify-between">
                <span>Rating: {product.rating.rate} </span>
                <span>({product.rating.count} reviews)</span>
              </div>
              <button
                style={{
                  backgroundColor: "#007bff",
                  color: "#fff",
                  padding: "10px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
                className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 w-25 h-10"
              >
                <Link to={`/Products/${product.id}`}>Add to Cart</Link>
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products
