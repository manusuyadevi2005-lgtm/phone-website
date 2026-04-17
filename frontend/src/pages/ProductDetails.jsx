import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useCart } from '../context/CartContext';
import { Star, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products').then(res => {
      const p = res.data.find(item => item.id === parseInt(id));
      setProduct(p);
    });
  }, [id]);

  if (!product) return <div className="text-center py-20 text-pastel-blue">Loading product...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-pastel-blue mb-8 transition">
        <ArrowLeft size={20} className="mr-2" /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img src={product.image} alt={product.name} className="w-full h-[500px] object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <span className="bg-pastel-lavender text-gray-600 px-3 py-1 rounded-full text-sm font-semibold w-max mb-4">
            {product.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center text-yellow-400 mb-6">
            <Star size={20} fill="currentColor" />
            <span className="ml-1 text-gray-600 font-medium">{product.rating} / 5.0 Rating</span>
          </div>
          <p className="text-3xl font-bold text-pastel-blue mb-6">${product.price}</p>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            {product.description}
          </p>

          <div className="flex items-center space-x-6 mb-8 text-sm text-gray-500">
            <div className="flex items-center"><ShieldCheck size={20} className="mr-2 text-pastel-blue" /> 1 Year Warranty</div>
            <div className="flex items-center"><Truck size={20} className="mr-2 text-pastel-blue" /> Free Delivery</div>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="w-full md:w-max bg-pastel-blue text-white px-12 py-4 rounded-2xl font-bold text-xl hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            Add to Shopping Cart
          </button>
          <p className="mt-4 text-sm text-gray-500">Available Stock: {product.stock} units</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
