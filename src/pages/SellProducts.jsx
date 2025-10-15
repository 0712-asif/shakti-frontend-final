import React, { useState, useEffect } from 'react';
import API from '../api'; // Import our API client

const SellProducts = ({ user, language }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
  });

  // --- THIS IS THE COMPLETE TRANSLATIONS OBJECT ---
  const translations = {
    en: {
      title: "Sell Your Products",
      subtitle: "List your handmade products across all Shakti platforms",
      addProduct: "Add New Product",
      editProduct: "Edit Product",
      myProducts: "My Products",
      noProducts: "No products listed yet",
      listProduct: "List your first product to start selling",
      productName: "Product Name",
      description: "Description",
      price: "Price (₹)",
      save: "Save Product",
      update: "Update Product",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
    },
    kn: {
      title: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾರಾಟ ಮಾಡಿ",
      subtitle: "ನಿಮ್ಮ ಹಸ್ತನಿರ್ಮಿತ ಉತ್ಪನ್ನಗಳನ್ನು ಎಲ್ಲಾ ಶಕ್ತಿ ವೇದಿಕೆಗಳಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿ",
      addProduct: "ಹೊಸ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ",
      editProduct: "ಉತ್ಪನ್ನವನ್ನು ಸಂಪಾದಿಸಿ",
      myProducts: "ನನ್ನ ಉತ್ಪನ್ನಗಳು",
      noProducts: "ಇನ್ನೂ ಯಾವುದೇ ಉತ್ಪನ್ನಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿಲ್ಲ",
      listProduct: "ಮಾರಾಟವನ್ನು ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಮೊದಲ ಉತ್ಪನ್ನವನ್ನು ಪಟ್ಟಿ ಮಾಡಿ",
      productName: "ಉತ್ಪನ್ನದ ಹೆಸರು",
      description: "ವಿವರಣೆ",
      price: "ಬೆಲೆ (₹)",
      save: "ಉತ್ಪನ್ನವನ್ನು ಉಳಿಸಿ",
      update: "ಉತ್ಪನ್ನವನ್ನು ನವೀಕರಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      edit: "ಸಂಪಾದಿಸಿ",
      delete: "ಅಳಿಸಿ",
    }
  };

  const t = translations[language];

  // --- ALL API FUNCTIONS ARE HERE AND CORRECT ---
  useEffect(() => {
    const fetchProducts = async () => {
      if (!user) { setLoading(false); return; }
      try {
        setLoading(true);
        const response = await API.get('/api/products');
        const myProducts = response.data.filter(product => product.userId === user.id);
        setProducts(myProducts);
        setError('');
      } catch (err) {
        setError('Failed to fetch products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [user]);

  const handleAddNewClick = () => {
    setEditingProduct(null);
    setFormData({ name: '', description: '', price: '' });
    setShowForm(true);
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingProduct) {
      try {
        const response = await API.put(`/api/products/${editingProduct.id}`, { ...formData, price: parseFloat(formData.price) });
        setProducts(products.map(p => p.id === editingProduct.id ? response.data : p));
        setShowForm(false);
        setEditingProduct(null);
      } catch (err) {
        alert('Failed to update product.');
      }
    } else {
      try {
        const response = await API.post('/api/products', { ...formData, price: parseFloat(formData.price) });
        setProducts(prev => [...prev, response.data]);
        setShowForm(false);
      } catch (err) {
        alert('Failed to add product.');
      }
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm(language === 'en' ? 'Delete this product?' : 'ಈ ಉತ್ಪನ್ನವನ್ನು ಅಳಿಸಬೇಕೆ?')) {
      try {
        await API.delete(`/api/products/${productId}`);
        setProducts(prev => prev.filter(p => p.id !== productId));
      } catch (err) {
        alert('Failed to delete product.');
      }
    }
  };

  // --- COMPLETE AND CORRECT JSX ---
  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <div className="action-bar">
          <button className="btn-primary" onClick={handleAddNewClick}>
            <i className="fas fa-plus"></i> {t.addProduct}
          </button>
        </div>
        {showForm && (
          <div className="product-form-overlay">
            <div className="product-form">
              <h3>{editingProduct ? t.editProduct : t.addProduct}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>{t.productName}</label>
                  <input type="text" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>{t.price}</label>
                  <input type="number" name="price" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>{t.description}</label>
                  <textarea name="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="4" required />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>{t.cancel}</button>
                  <button type="submit" className="btn-primary">{editingProduct ? t.update : t.save}</button>
                </div>
              </form>
            </div>
          </div>
        )}
        <div className="products-section">
          <h2>{t.myProducts}</h2>
          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : products.length === 0 ? (
            <div className="no-products">
              <div className="no-products-icon">📦</div>
              <h3>{t.noProducts}</h3>
              <p>{t.listProduct}</p>
              <button className="btn-primary" onClick={handleAddNewClick}>{t.addProduct}</button>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image"><div className="image-placeholder">🛍️</div></div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-meta">
                      <div className="meta-item"><strong>₹{product.price}</strong><span>Price</span></div>
                    </div>
                  </div>
                  <div className="product-actions">
                    <button className="btn-secondary" onClick={() => handleEditClick(product)}><i className="fas fa-edit"></i> {t.edit}</button>
                    <button className="btn-danger" onClick={() => handleDelete(product.id)}><i className="fas fa-trash"></i> {t.delete}</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellProducts;