import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data.slice(0, 4)));
  }, []);

  return (
    <div>
      <section className="bg-pastel-blue rounded-3xl p-12 text-center text-white mb-12 shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Elevate Your Mobile Style</h1>
        <p className="text-xl opacity-90 mb-8">Discover our premium collection of pastel accessories.</p>
        <Link to="/products" className="bg-white text-pastel-blue px-8 py-3 rounded-full font-bold hover:shadow-lg transition">
          Shop Now
        </Link>
      </section>

      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product.id} className="bg-white p-4 rounded-2xl shadow hover:shadow-xl transition border border-pastel-lavender">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-xl mb-4" />
            <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
            <p className="text-pastel-blue font-bold mt-2">${product.price}</p>
            <Link to={`/products/${product.id}`} className="block mt-4 text-center bg-pastel-lavender text-gray-700 py-2 rounded-lg hover:bg-pastel-pink transition">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
