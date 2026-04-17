import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Package, ClipboardList, Plus, Trash2, Edit2, X } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '', price: '', category: '', description: '', image: '', stock: '', rating: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [prodRes, orderRes] = await Promise.all([
      api.get('/products'),
      api.get('/orders')
    ]);
    setProducts(prodRes.data);
    setOrders(orderRes.data);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock), rating: parseFloat(formData.rating) };
    if (editingProduct) {
      await api.put(`/products/${editingProduct.id}`, data);
    } else {
      await api.post('/products', data);
    }
    setShowModal(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', category: '', description: '', image: '', stock: '', rating: '' });
    fetchData();
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await api.delete(`/products/${id}`);
      fetchData();
    }
  };

  const openEdit = (p) => {
    setEditingProduct(p);
    setFormData(p);
    setShowModal(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-extrabold text-gray-800">Admin Dashboard</h2>
        <div className="flex space-x-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center px-6 py-2 rounded-xl transition ${activeTab === 'products' ? 'bg-pastel-blue text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Package size={20} className="mr-2" /> Products
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center px-6 py-2 rounded-xl transition ${activeTab === 'orders' ? 'bg-pastel-pink text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <ClipboardList size={20} className="mr-2" /> Orders
          </button>
        </div>
      </div>

      {activeTab === 'products' ? (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-700">Manage Products</h3>
            <button
              onClick={() => { setEditingProduct(null); setFormData({ name: '', price: '', category: '', description: '', image: '', stock: '', rating: '' }); setShowModal(true); }}
              className="bg-pastel-mint text-gray-700 px-6 py-2 rounded-xl font-bold flex items-center hover:shadow-lg transition"
            >
              <Plus size={20} className="mr-2" /> Add New Product
            </button>
          </div>

          <div className="bg-white rounded-3xl shadow overflow-hidden border border-gray-100">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-700">Product</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Category</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Price</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Stock</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 flex items-center">
                      <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover mr-4" />
                      <span className="font-medium text-gray-800">{p.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{p.category}</td>
                    <td className="px-6 py-4 font-bold text-pastel-blue">${p.price}</td>
                    <td className="px-6 py-4 text-gray-600">{p.stock}</td>
                    <td className="px-6 py-4 flex space-x-3">
                      <button onClick={() => openEdit(p)} className="text-pastel-blue hover:text-blue-600"><Edit2 size={20} /></button>
                      <button onClick={() => deleteProduct(p.id)} className="text-red-400 hover:text-red-600"><Trash2 size={20} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="text-2xl font-bold text-gray-700 mb-6">Customer Orders</h3>
          <div className="bg-white rounded-3xl shadow overflow-hidden border border-gray-100">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-700">Order ID</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Total</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Status</th>
                  <th className="px-6 py-4 font-bold text-gray-700">Products</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map(o => (
                  <tr key={o.orderId}>
                    <td className="px-6 py-4 text-sm font-mono text-gray-500">{o.orderId}</td>
                    <td className="px-6 py-4 font-bold text-pastel-blue">${o.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className="bg-pastel-lavender text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {o.products.map(p => p.name).join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[60] p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in slide-in-from-bottom-4 duration-300">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
                <input name="name" className="w-full px-4 py-2 border rounded-xl" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                <input name="category" className="w-full px-4 py-2 border rounded-xl" value={formData.category} onChange={handleInputChange} required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Price ($)</label>
                <input name="price" type="number" step="0.01" className="w-full px-4 py-2 border rounded-xl" value={formData.price} onChange={handleInputChange} required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Stock</label>
                <input name="stock" type="number" className="w-full px-4 py-2 border rounded-xl" value={formData.stock} onChange={handleInputChange} required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Rating (0-5)</label>
                <input name="rating" type="number" step="0.1" max="5" className="w-full px-4 py-2 border rounded-xl" value={formData.rating} onChange={handleInputChange} required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                <input name="image" className="w-full px-4 py-2 border rounded-xl" value={formData.image} onChange={handleInputChange} required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <textarea name="description" rows="3" className="w-full px-4 py-2 border rounded-xl" value={formData.description} onChange={handleInputChange} required></textarea>
              </div>
              <button type="submit" className="md:col-span-2 bg-pastel-blue text-white py-3 rounded-xl font-bold hover:shadow-lg transition">
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
