import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Your cart is empty</h2>
        <Link to="/products" className="bg-pastel-blue text-white px-8 py-3 rounded-full font-bold transition hover:bg-opacity-90">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 text-pastel-blue">Shopping Cart</h2>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-pastel-lavender">
        {cart.map(item => (
          <div key={item.id} className="flex flex-col md:flex-row items-center justify-between border-b border-gray-100 py-6 last:border-0">
            <div className="flex items-center space-x-6 w-full md:w-1/2">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-2xl" />
              <div>
                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.category}</p>
              </div>
            </div>

            <div className="flex items-center justify-between w-full md:w-1/2 mt-4 md:mt-0">
              <div className="flex items-center bg-gray-50 rounded-xl px-2">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-pastel-blue">
                  <Minus size={18} />
                </button>
                <span className="px-4 font-bold text-gray-700">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-pastel-blue">
                  <Plus size={18} />
                </button>
              </div>

              <div className="text-xl font-bold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition">
                <Trash2 size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-pastel-lavender rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between shadow-lg">
        <div>
          <p className="text-gray-600 font-medium">Total Amount</p>
          <p className="text-4xl font-extrabold text-gray-800">${totalAmount.toFixed(2)}</p>
        </div>
        <Link to="/checkout" className="mt-6 md:mt-0 bg-pastel-blue text-white px-10 py-4 rounded-2xl font-bold text-xl flex items-center hover:shadow-xl transition transform hover:-translate-y-1">
          Checkout <ArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default Cart;
