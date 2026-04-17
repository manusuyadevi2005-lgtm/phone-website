import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-pastel-blue">Mobile<span className="text-pastel-pink">Store</span></Link>

      <div className="flex items-center space-x-6">
        <Link to="/products" className="text-gray-600 hover:text-pastel-blue transition">Products</Link>
        <Link to="/cart" className="relative text-gray-600 hover:text-pastel-blue transition">
          <ShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-pastel-pink text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          )}
        </Link>

        {user ? (
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
              <User size={18} /> {user.name}
            </span>
            <button onClick={() => { logout(); navigate('/'); }} className="text-gray-600 hover:text-red-400">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="bg-pastel-lavender text-gray-700 px-4 py-2 rounded-lg hover:bg-pastel-pink transition">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
