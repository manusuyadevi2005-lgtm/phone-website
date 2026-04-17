import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../api/api';
import { CheckCircle, CreditCard, Landmark, Truck } from 'lucide-react';

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      await api.post('/orders', {
        products: cart,
        totalAmount,
        paymentMethod
      });
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      alert('Failed to place order');
    }
    setLoading(false);
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-pastel-mint p-6 rounded-full mb-8">
          <CheckCircle size={80} className="text-white" />
        </div>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">🎉 Order placed successfully!</h2>
        <p className="text-xl text-gray-600 max-w-md">Your order is being processed. Thank you for shopping with us!</p>
        <button
          onClick={() => window.location.href = '/'}
          className="mt-10 bg-pastel-blue text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-opacity-90 transition"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Checkout</h2>
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Payment Method</h3>

          <div
            onClick={() => setPaymentMethod('Card')}
            className={`flex items-center p-6 border-2 rounded-2xl cursor-pointer transition ${paymentMethod === 'Card' ? 'border-pastel-blue bg-blue-50' : 'border-gray-100 bg-white'}`}
          >
            <CreditCard size={30} className="mr-4 text-pastel-blue" />
            <div>
              <p className="font-bold">Credit / Debit Card</p>
              <p className="text-sm text-gray-500">Pay securely with your card</p>
            </div>
          </div>

          <div
            onClick={() => setPaymentMethod('UPI')}
            className={`flex items-center p-6 border-2 rounded-2xl cursor-pointer transition ${paymentMethod === 'UPI' ? 'border-pastel-pink bg-pink-50' : 'border-gray-100 bg-white'}`}
          >
            <Landmark size={30} className="mr-4 text-pastel-pink" />
            <div>
              <p className="font-bold">UPI / Bank Transfer</p>
              <p className="text-sm text-gray-500">Fast and instant payment</p>
            </div>
          </div>

          <div
            onClick={() => setPaymentMethod('COD')}
            className={`flex items-center p-6 border-2 rounded-2xl cursor-pointer transition ${paymentMethod === 'COD' ? 'border-pastel-mint bg-green-50' : 'border-gray-100 bg-white'}`}
          >
            <Truck size={30} className="mr-4 text-pastel-mint" />
            <div>
              <p className="font-bold">Cash on Delivery</p>
              <p className="text-sm text-gray-500">Pay when you receive</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl h-fit border border-gray-100">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Order Summary</h3>
        <div className="space-y-4 mb-6">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{item.name} x {item.quantity}</span>
              <span className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 mb-8">
          <div className="flex justify-between items-center text-2xl font-extrabold text-pastel-blue">
            <span>Total</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full bg-pastel-blue text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-2xl transition disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
