import React from 'react'

const Home = () => {
  return (
    <div className="container mx-auto p-4 flex flex-col items-center gap-4">
      <h1 className="text-2xl font-bold mb-4">Welcome to Our Store</h1>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded hover:cursor-pointer">Explore Our Products...</button>
    </div>
  )
}

export default Home
