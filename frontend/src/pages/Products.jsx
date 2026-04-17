import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import { useCart } from '../context/CartContext';
import { Star } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const { addToCart } = useCart();

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = category === 'All'
    ? products
    : products.filter(p => p.category === category);

  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-10 text-pastel-blue">Our Collection</h2>

      <div className="flex justify-center space-x-4 mb-10 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-6 py-2 rounded-full font-medium transition ${category === cat ? 'bg-pastel-pink text-white shadow-md' : 'bg-white text-gray-600 hover:bg-pastel-lavender'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col">
            <Link to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} className="w-full h-56 object-cover rounded-2xl mb-4" />
            </Link>
            <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
            <div className="flex items-center text-yellow-400 mt-1 mb-2">
              <Star size={16} fill="currentColor" />
              <span className="ml-1 text-sm text-gray-500">{product.rating}</span>
            </div>
            <p className="text-gray-600 text-sm line-clamp-2 flex-grow">{product.description}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-2xl font-bold text-pastel-blue">${product.price}</span>
              <button
                onClick={() => addToCart(product)}
                className="bg-pastel-lavender text-gray-700 px-4 py-2 rounded-xl hover:bg-pastel-pink hover:text-white transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
