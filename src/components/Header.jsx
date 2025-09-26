import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, ShoppingCart, Package, Users as UsersIcon, 
  BarChart3, Plus, Edit, Trash2, Eye, Filter, 
} from 'lucide-react';
import { User as UserIcon } from "lucide-react";

// CSS Styles Component
const GlobalStyles = () => (
  <style>{`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    
    .container {
      max-width: 1400px;
      margin: 20px auto;
      background: white;
      border-radius: 15px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    
    .header {
      background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
      color: white;
      padding: 20px;
      position: relative;
    }
    
    .header h1 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 10px;
    }
    
    .user-role {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(255,255,255,0.2);
      padding: 10px 15px;
      border-radius: 25px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .role-selector {
      background: none;
      border: 1px solid white;
      color: white;
      padding: 5px 10px;
      border-radius: 15px;
      cursor: pointer;
    }
    
    .nav {
      display: flex;
      justify-content: center;
      background: #34495e;
      padding: 15px;
      gap: 10px;
      flex-wrap: wrap;
    }
    
    .nav-btn {
      background: none;
      border: none;
      color: white;
      padding: 12px 20px;
      cursor: pointer;
      border-radius: 25px;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
    }
    
    .nav-btn:hover, .nav-btn.active {
      background: #3498db;
      transform: translateY(-2px);
    }
    
    .cart-badge {
      position: relative;
    }
    
    .cart-count {
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e74c3c;
      color: white;
      border-radius: 50%;
      width: 22px;
      height: 22px;
      font-size: 12px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: pulse 0.3s ease-in-out;
    }
    
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }
    
    .content {
      padding: 30px;
      min-height: 600px;
      background: #f8f9fa;
    }
    
    .form-container {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      margin-bottom: 30px;
    }
    
    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
    }
    
    .form-group label {
      margin-bottom: 8px;
      font-weight: 600;
      color: #2c3e50;
    }
    
    .form-group input, .form-group select, .form-group textarea {
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
      transition: border-color 0.3s;
    }
    
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
      outline: none;
      border-color: #3498db;
    }
    
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.3s;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    
    .btn-primary {
      background: #3498db;
      color: white;
    }
    
    .btn-primary:hover {
      background: #2980b9;
      transform: translateY(-2px);
    }
    
    .btn-success {
      background: #2ecc71;
      color: white;
    }
    
    .btn-success:hover {
      background: #27ae60;
    }
    
    .btn-warning {
      background: #f39c12;
      color: white;
    }
    
    .btn-warning:hover {
      background: #e67e22;
    }
    
    .btn-danger {
      background: #e74c3c;
      color: white;
    }
    
    .btn-danger:hover {
      background: #c0392b;
    }
    
    .search-container {
      display: flex;
      gap: 15px;
      margin-bottom: 30px;
      align-items: center;
      background: white;
      padding: 20px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .search-input {
      flex: 1;
      padding: 12px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 25px;
      font-size: 16px;
    }
    
    .category-filter {
      padding: 12px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 25px;
      background: white;
    }
    
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 25px;
    }
    
    .product-card {
      background: white;
      border-radius: 15px;
      padding: 25px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: all 0.3s;
      border: 2px solid transparent;
    }
    
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.15);
      border-color: #3498db;
    }
    
    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 15px;
    }
    
    .product-title {
      font-size: 20px;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 8px;
    }
    
    .product-category {
      background: #3498db;
      color: white;
      padding: 6px 15px;
      border-radius: 20px;
      font-size: 12px;
      text-transform: uppercase;
      font-weight: 600;
    }
    
    .product-info {
      margin-bottom: 20px;
    }
    
    .product-info p {
      margin: 8px 0;
      color: #7f8c8d;
      line-height: 1.5;
    }
    
    .product-price {
      font-size: 28px;
      font-weight: bold;
      color: #27ae60;
      margin-bottom: 15px;
    }
    
    .product-stock {
      display: inline-block;
      padding: 6px 15px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: bold;
      margin-bottom: 20px;
    }
    
    .stock-high {
      background: #d5edda;
      color: #155724;
    }
    
    .stock-medium {
      background: #fff3cd;
      color: #856404;
    }
    
    .stock-low {
      background: #f8d7da;
      color: #721c24;
    }
    
    .product-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    
    .btn-sm {
      padding: 10px 16px;
      font-size: 13px;
    }
    
    .cart-container {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .cart-item {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border: 2px solid transparent;
      transition: all 0.3s;
    }
    
    .cart-item:hover {
      border-color: #3498db;
      background: white;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    
    .cart-total {
      background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
      color: white;
      padding: 25px;
      border-radius: 15px;
      text-align: center;
      font-size: 24px;
      font-weight: bold;
      margin: 20px 0;
    }
    
    .order-status {
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      text-align: center;
    }
    
    .status-yangi {
      background: #e3f2fd;
      color: #1565c0;
    }
    
    .status-tolanmoqda {
      background: #fff3e0;
      color: #ef6c00;
    }
    
    .status-yetkazildi {
      background: #e8f5e8;
      color: #2e7d32;
    }
    
    .status-bekor {
      background: #ffebee;
      color: #c62828;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 25px;
      margin-bottom: 40px;
    }
    
    .stat-card {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      text-align: center;
      border: 2px solid transparent;
      transition: all 0.3s;
    }
    
    .stat-card:hover {
      transform: translateY(-5px);
      border-color: #3498db;
    }
    
    .stat-number {
      font-size: 3rem;
      font-weight: bold;
      color: #3498db;
      margin-bottom: 15px;
    }
    
    .stat-label {
      color: #7f8c8d;
      font-size: 16px;
      font-weight: 600;
    }
    
    .table-container {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      margin-bottom: 30px;
    }
    
    .table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .table th {
      background: #2c3e50;
      color: white;
      padding: 20px;
      text-align: left;
      font-weight: 600;
      font-size: 14px;
    }
    
    .table td {
      padding: 18px 20px;
      border-bottom: 1px solid #e0e0e0;
      font-size: 14px;
    }
    
    .table tr:hover {
      background: #f8f9fa;
    }
    
    .alert {
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 25px;
      font-weight: 500;
    }
    
    .alert-success {
      background: #d4edda;
      color: #155724;
      border: 2px solid #c3e6cb;
    }
    
    .alert-warning {
      background: #fff3cd;
      color: #856404;
      border: 2px solid #ffeaa7;
    }
    
    .alert-info {
      background: #d1ecf1;
      color: #0c5460;
      border: 2px solid #bee5eb;
    }
    
    .quantity-control {
      display: flex;
      align-items: center;
      gap: 12px;
      background: white;
      padding: 8px;
      border-radius: 25px;
      border: 2px solid #e0e0e0;
    }
    
    .quantity-btn {
      background: #3498db;
      color: white;
      border: none;
      width: 35px;
      height: 35px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .quantity-display {
      font-weight: bold;
      font-size: 16px;
      min-width: 30px;
      text-align: center;
    }

    .loading {
      text-align: center;
      padding: 50px;
      font-size: 18px;
      color: #3498db;
    }
  `}</style>
);

const Header = ({ currentUser, setCurrentUser }) => {
  return (
    <div className="header">
      <div className="user-role">
        <UserIcon size={20} />
        <select 
          className="role-selector" 
          value={currentUser}
          onChange={(e) => setCurrentUser(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="sotuvchi">Sotuvchi</option>
          <option value="xaridor">Xaridor</option>
        </select>
      </div>
      <h1>🏪 Inventarizatsiya Boshqaruv Tizimi</h1>
      <p style={{textAlign: 'center', opacity: 0.9, fontSize: '18px'}}>
        Mahsulotlar va buyurtmalarni boshqarish platformasi
      </p>
    </div>
  );
};

// Navigation Component
const Navigation = ({ activeTab, setActiveTab, currentUser, cartCount }) => {
  const getMenuItems = () => {
    const commonItems = [
      { id: 'products', label: 'Mahsulotlar', icon: Package },
    ];

    if (currentUser === 'admin') {
      return [
        ...commonItems,
        { id: 'add-product', label: "Mahsulot Qo'shish", icon: Plus },
        { id: 'users', label: 'Foydalanuvchilar', icon: UsersIcon },
        { id: 'orders', label: 'Buyurtmalar', icon: ShoppingCart },
        { id: 'stats', label: 'Statistika', icon: BarChart3 },
      ];
    } else if (currentUser === 'sotuvchi') {
      return [
        ...commonItems,
        { id: 'add-product', label: "Mahsulot Qo'shish", icon: Plus },
        { id: 'orders', label: 'Buyurtmalar', icon: ShoppingCart },
        { id: 'stats', label: 'Statistika', icon: BarChart3 },
      ];
    } else {
      return [
        ...commonItems,
        { id: 'cart', label: 'Savatcha', icon: ShoppingCart, badge: cartCount },
        { id: 'orders', label: 'Buyurtma Tarixi', icon: BarChart3 },
      ];
    }
  };

  return (
    <div className="nav">
      {getMenuItems().map(item => (
        <button
          key={item.id}
          className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <div className={item.badge > 0 ? 'cart-badge' : ''}>
            <item.icon size={18} />
            {item.badge > 0 && <span className="cart-count">{item.badge}</span>}
          </div>
          {item.label}
        </button>
      ))}
    </div>
  );
};

// Product Form Component
const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState(product || {
    nomi: '',
    tavsifi: '',
    narxi: '',
    miqdor: '',
    kategoriya: 'kompyuter',
    sotuvchi: 'Sotuvchi'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: product ? product.id : Date.now(),
      sotilgan: product ? product.sotilgan : 0
    });
  };

  return (
    <div className="form-container">
      <h3 style={{marginBottom: '25px', color: '#2c3e50', fontSize: '24px'}}>
        {product ? '✏️ Mahsulotni Tahrirlash' : '➕ Yangi Mahsulot Qo\'shish'}
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>📦 Mahsulot nomi</label>
            <input
              type="text"
              required
              placeholder="Mahsulot nomini kiriting"
              value={formData.nomi}
              onChange={(e) => setFormData({...formData, nomi: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>📂 Kategoriya</label>
            <select
              value={formData.kategoriya}
              onChange={(e) => setFormData({...formData, kategoriya: e.target.value})}
            >
              <option value="kompyuter">💻 Kompyuter</option>
              <option value="telefon">📱 Telefon</option>
              <option value="ofis">🏢 Ofis</option>
            </select>
          </div>
          <div className="form-group">
            <label>💰 Narxi (so'm)</label>
            <input
              type="number"
              required
              placeholder="0"
              value={formData.narxi}
              onChange={(e) => setFormData({...formData, narxi: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>📊 Miqdor</label>
            <input
              type="number"
              required
              placeholder="0"
              value={formData.miqdor}
              onChange={(e) => setFormData({...formData, miqdor: e.target.value})}
            />
          </div>
        </div>
        <div className="form-group">
          <label>📝 Tavsif</label>
          <textarea
            rows="4"
            placeholder="Mahsulot haqida qo'shimcha ma'lumot..."
            value={formData.tavsifi}
            onChange={(e) => setFormData({...formData, tavsifi: e.target.value})}
          />
        </div>
        <div style={{display: 'flex', gap: '15px', marginTop: '30px'}}>
          <button type="submit" className="btn btn-primary">
            {product ? '✅ Yangilash' : '➕ Qo\'shish'}
          </button>
          {onCancel && (
            <button type="button" className="btn btn-danger" onClick={onCancel}>
              ❌ Bekor qilish
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

// Search Component
const SearchFilter = ({ searchTerm, setSearchTerm, categoryFilter, setCategoryFilter }) => {
  return (
    <div className="search-container">
      <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
        <Search size={20} color="#7f8c8d" />
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Mahsulot nomi yoki tavsif bo'yicha qidiring..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <select 
        className="category-filter"
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option value="">📂 Barcha kategoriyalar</option>
        <option value="kompyuter">💻 Kompyuter</option>
        <option value="telefon">📱 Telefon</option>
        <option value="ofis">🏢 Ofis</option>
      </select>
    </div>
  );
};

// Products Component
const Products = ({ products, onEdit, onDelete, onAddToCart, currentUser, searchTerm, categoryFilter }) => {
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nomi.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.tavsifi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === '' || product.kategoriya === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getStockClass = (miqdor) => {
    if (miqdor > 20) return 'stock-high';
    if (miqdor > 5) return 'stock-medium';
    return 'stock-low';
  };

  const getCategoryIcon = (kategoriya) => {
    switch(kategoriya) {
      case 'kompyuter': return '💻';
      case 'telefon': return '📱';
      case 'ofis': return '🏢';
      default: return '📦';
    }
  };

  return (
    <div>
      {filteredProducts.length === 0 ? (
        <div className="alert alert-info">
          🔍 Qidiruv natijasida hech qanday mahsulot topilmadi
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <div>
                  <div className="product-title">
                    {getCategoryIcon(product.kategoriya)} {product.nomi}
                  </div>
                  <span className="product-category">{product.kategoriya}</span>
                </div>
              </div>
              
              <div className="product-info">
                <p>{product.tavsifi}</p>
              </div>
              
              <div className="product-price">
                💰 {parseInt(product.narxi).toLocaleString()} so'm
              </div>
              
              <div className={`product-stock ${getStockClass(product.miqdor)}`}>
                📊 Qoldi: {product.miqdor} dona
              </div>
              
              <div className="product-actions">
                {currentUser === 'xaridor' && (
                  <button 
                    className="btn btn-success btn-sm"
                    onClick={() => onAddToCart(product)}
                    disabled={product.miqdor === 0}
                  >
                    <ShoppingCart size={14} />
                    🛒 Savatcha
                  </button>
                )}
                {(currentUser === 'admin' || currentUser === 'sotuvchi') && (
                  <>
                    <button className="btn btn-warning btn-sm" onClick={() => onEdit(product)}>
                      <Edit size={14} />
                      ✏️ Tahrirlash
                    </button>
                    {currentUser === 'admin' && (
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(product.id)}>
                        <Trash2 size={14} />
                        🗑️ O'chirish
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Cart Component
const Cart = ({ cart, onUpdateQuantity, onRemoveFromCart, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + (parseInt(item.narxi) * item.quantity), 0);

  return (
    <div className="cart-container">
      <h2 style={{marginBottom: '25px', color: '#2c3e50', fontSize: '28px'}}>
        🛒 Savatcha
      </h2>
      {cart.length === 0 ? (
        <div className="alert alert-warning">
          🛒 Savatchada hech qanday mahsulot yo'q. Mahsulotlar bo'limidan kerakli mahsulotlarni tanlang!
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div>
                <strong style={{fontSize: '18px', color: '#2c3e50'}}>
                  📦 {item.nomi}
                </strong>
                <p style={{color: '#27ae60', fontWeight: 'bold', fontSize: '16px', margin: '8px 0'}}>
                  💰 {parseInt(item.narxi).toLocaleString()} so'm
                </p>
                <p style={{color: '#7f8c8d'}}>
                  Jami: {(parseInt(item.narxi) * item.quantity).toLocaleString()} so'm
                </p>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                <div className="quantity-control">
                  <button 
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, Math.min(item.miqdor, item.quantity + 1))}
                  >
                    +
                  </button>
                </div>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => onRemoveFromCart(item.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            💰 Umumiy summa: {total.toLocaleString()} so'm
          </div>
          <button 
            className="btn btn-primary" 
            style={{width: '100%', padding: '20px', fontSize: '18px'}}
            onClick={onCheckout}
          >
            🚀 Buyurtma berish
          </button>
        </>
      )}
    </div>
  );
};

// Orders Component
const Orders = ({ orders, currentUser, onUpdateOrderStatus }) => {
  const getStatusClass = (status) => {
    return `order-status status-${status}`;
  };

  const getStatusText = (status) => {
    const statusMap = {
      'yangi': '🆕 Yangi',
      'tolanmoqda': '💳 To\'lanmoqda',
      'yetkazildi': '✅ Yetkazildi',
      'bekor': '❌ Bekor qilindi'
    };
    return statusMap[status] || status;
  };

  const userOrders = currentUser === 'xaridor' 
    ? orders.filter(order => order.xaridor === 'Joriy xaridor')
    : orders;

  return (
    <div>
      <h2 style={{marginBottom: '25px', color: '#2c3e50', fontSize: '28px'}}>
        {currentUser === 'xaridor' ? '📋 Buyurtma Tarixi' : '📋 Barcha Buyurtmalar'}
      </h2>
      {userOrders.length === 0 ? (
        <div className="alert alert-info">
          📋 Hozircha buyurtmalar yo'q
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>🆔 ID</th>
                <th>👤 Xaridor</th>
                <th>📦 Mahsulotlar</th>
                <th>💰 Jami summa</th>
                <th>📊 Status</th>
                <th>📅 Sana</th>
                {(currentUser === 'admin' || currentUser === 'sotuvchi') && <th>⚙️ Amallar</th>}
              </tr>
            </thead>
            <tbody>
              {userOrders.map(order => (
                <tr key={order.id}>
                  <td><strong>#{order.id}</strong></td>
                  <td>{order.xaridor}</td>
                  <td>{order.mahsulotlar}</td>
                  <td><strong>{parseInt(order.summa).toLocaleString()} so'm</strong></td>
                  <td>
                    <span className={getStatusClass(order.status)}>
                      {getStatusText(order.status)}
                    </span>
                  </td>
                  <td>{order.sana}</td>
                  {(currentUser === 'admin' || currentUser === 'sotuvchi') && (
                    <td>
                      {order.status === 'yangi' && (
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => onUpdateOrderStatus(order.id, 'tolanmoqda')}
                        >
                          ✅ Tasdiqlash
                        </button>
                      )}
                      {order.status === 'tolanmoqda' && (
                        <button 
                          className="btn btn-primary btn-sm"
                          onClick={() => onUpdateOrderStatus(order.id, 'yetkazildi')}
                        >
                          🚚 Yetkazildi
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Statistics Component
const Statistics = ({ products, orders }) => {
  const topProducts = products
    .sort((a, b) => (b.sotilgan || 0) - (a.sotilgan || 0))
    .slice(0, 10);
    
  const lowStockProducts = products.filter(p => p.miqdor < 10);
  
  const totalSales = orders.reduce((sum, order) => sum + parseInt(order.summa), 0);
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const completedOrders = orders.filter(order => order.status === 'yetkazildi').length;

  return (
    <div>
      <h2 style={{marginBottom: '30px', color: '#2c3e50', fontSize: '28px'}}>
        📊 Statistika va Hisobotlar
      </h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalProducts}</div>
          <div className="stat-label">📦 Jami mahsulotlar</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalOrders}</div>
          <div className="stat-label">🛒 Jami buyurtmalar</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedOrders}</div>
          <div className="stat-label">✅ Bajarilgan buyurtmalar</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{(totalSales / 1000000).toFixed(1)}M</div>
          <div className="stat-label">💰 Jami savdo (mln so'm)</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{lowStockProducts.length}</div>
          <div className="stat-label">⚠️ Kam qolgan mahsulotlar</div>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '30px'}}>
        <div className="table-container">
          <h3 style={{padding: '20px', margin: 0, background: '#2c3e50', color: 'white', fontSize: '18px'}}>
            🏆 Eng ko'p sotilgan mahsulotlar (TOP-10)
          </h3>
          <table className="table">
            <thead>
              <tr>
                <th>📦 Mahsulot</th>
                <th>📊 Sotilgan</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={product.id}>
                  <td>
                    <strong>{index + 1}. {product.nomi}</strong>
                    <br />
                    <small style={{color: '#7f8c8d'}}>{product.kategoriya}</small>
                  </td>
                  <td><strong>{product.sotilgan || 0} dona</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-container">
          <h3 style={{padding: '20px', margin: 0, background: '#e74c3c', color: 'white', fontSize: '18px'}}>
            ⚠️ Kam qolgan mahsulotlar (Alert)
          </h3>
          <table className="table">
            <thead>
              <tr>
                <th>📦 Mahsulot</th>
                <th>📊 Qoldiq</th>
              </tr>
            </thead>
            <tbody>
              {lowStockProducts.map(product => (
                <tr key={product.id}>
                  <td>
                    <strong>{product.nomi}</strong>
                    <br />
                    <small style={{color: '#7f8c8d'}}>{product.kategoriya}</small>
                  </td>
                  <td style={{color: '#e74c3c', fontWeight: 'bold'}}>
                    ⚠️ {product.miqdor} dona
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Users Component
const Users = ({ users }) => {
  return (
    <div>
      <h2 style={{marginBottom: '25px', color: '#2c3e50', fontSize: '28px'}}>
        👥 Foydalanuvchilar
      </h2>
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>🆔 ID</th>
              <th>👤 Ism</th>
              <th>🏷️ Rol</th>
              <th>📧 Email</th>
              <th>📅 Ro'yxatdan o'tgan sana</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td><strong>#{user.id}</strong></td>
                <td><strong>{user.ism}</strong></td>
                <td>
                  <span className="product-category">{user.rol}</span>
                </td>
                <td>{user.email}</td>
                <td>{user.sana}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Main App Component
const InventorySystem = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [currentUser, setCurrentUser] = useState('admin');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAlert, setShowAlert] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Calculate cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Backenddan ma'lumotlarni olish
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    await Promise.all([
      fetchProducts(),
      fetchOrders(),
      fetchUsers()
    ]);
    setLoading(false);
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://192.168.100.11:8000/api/products/');
      setProducts(response.data.map(product => ({
        id: product.id,
        nomi: product.name,
        kategoriya: product.category,
        narxi: product.price.toString(),
        miqdor: product.quantity,
        tavsifi: product.description || '',
        sotilgan: product.sold || 0
      })));
    } catch (error) {
      console.error('Mahsulotlarni olishda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Mahsulotlarni olishda xatolik' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://192.168.100.11:8000/orders/');
      setOrders(response.data.map(order => ({
        id: order.id,
        xaridor: order.buyer,
        mahsulotlar: order.products,
        summa: order.total.toString(),
        status: order.status,
        sana: order.created_at
      })));
    } catch (error) {
      console.error('Buyurtmalarni olishda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Buyurtmalarni olishda xatolik yuz berdi!' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://192.168.100.11:8000/users/');
      setUsers(response.data.map(user => ({
        id: user.id,
        ism: user.name,
        rol: user.role,
        email: user.email,
        sana: user.created_at
      })));
    } catch (error) {
      console.error('Foydalanuvchilarni olishda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Foydalanuvchilarni olishda xatolik yuz berdi!' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const handleSaveProduct = async (productData) => {
    try {
      const payload = {
        name: productData.nomi,
        category: productData.kategoriya,
        price: parseFloat(productData.narxi),
        quantity: parseInt(productData.miqdor),
        description: productData.tavsifi,
        sold: productData.sotilgan || 0
      };

      let response;
      if (editingProduct) {
        response = await axios.put(`http://192.168.100.11:8000/api/products/${editingProduct.id}/`, payload);
      } else {
        response = await axios.post('http://192.168.100.11:8000/api/products/', payload);
      }

      const updatedProduct = {
        id: response.data.id,
        nomi: response.data.name,
        kategoriya: response.data.category,
        narxi: response.data.price.toString(),
        miqdor: response.data.quantity,
        tavsifi: response.data.description || '',
        sotilgan: response.data.sold || 0
      };

      if (editingProduct) {
        setProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p));
      } else {
        setProducts([...products, updatedProduct]);
      }

      setShowAlert({ type: 'success', message: '✅ Mahsulot muvaffaqiyatli saqlandi!' });
      setEditingProduct(null);
      setActiveTab('products');
      setTimeout(() => setShowAlert(null), 3000);
    } catch (error) {
      console.error('Mahsulotni saqlashda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Mahsulotni saqlashda xatolik yuz berdi!' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setActiveTab('add-product');
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('❓ Bu mahsulotni o\'chirishni tasdiqlaysizmi?')) {
      try {
        await axios.delete(`http://192.168.100.11:8000/api/products/${productId}/`);
        setProducts(products.filter(p => p.id !== productId));
        setShowAlert({ type: 'success', message: '🗑️ Mahsulot muvaffaqiyatli o\'chirildi!' });
        setTimeout(() => setShowAlert(null), 3000);
      } catch (error) {
        console.error('Mahsulotni o\'chirishda xatolik:', error);
        setShowAlert({ type: 'warning', message: '⚠️ Mahsulotni o\'chirishda xatolik yuz berdi!' });
        setTimeout(() => setShowAlert(null), 3000);
      }
    }
  };

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity < product.miqdor) {
        setCart(cart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
        setShowAlert({ type: 'success', message: `✅ ${product.nomi} savatchaga qo'shildi!` });
      } else {
        setShowAlert({ type: 'warning', message: '⚠️ Mahsulot yetarli emas!' });
      }
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      setShowAlert({ type: 'success', message: `✅ ${product.nomi} savatchaga qo'shildi!` });
    }
    setTimeout(() => setShowAlert(null), 3000);
  };

  const handleUpdateCartQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    setShowAlert({ type: 'success', message: '🗑️ Mahsulot savatchadan olib tashlandi!' });
    setTimeout(() => setShowAlert(null), 3000);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    const payload = {
      buyer: "Joriy xaridor",
      products: cart.map(item => `${item.nomi} x${item.quantity}`).join(', '),
      total: cart.reduce((sum, item) => sum + (parseInt(item.narxi) * item.quantity), 0),
      status: "yangi"
    };

    try {
      const response = await axios.post('http://192.168.100.11:8000/orders/', payload);
      const newOrder = {
        id: response.data.id,
        xaridor: response.data.buyer,
        mahsulotlar: response.data.products,
        summa: response.data.total.toString(),
        status: response.data.status,
        sana: response.data.created_at
      };
      setOrders([newOrder, ...orders]);

      // Mahsulot miqdorini yangilash
      for (const item of cart) {
        const product = products.find(p => p.id === item.id);
        if (product) {
          const updatedPayload = {
            name: product.nomi,
            category: product.kategoriya,
            price: parseFloat(product.narxi),
            quantity: product.miqdor - item.quantity,
            description: product.tavsifi,
            sold: (product.sotilgan || 0) + item.quantity
          };
          await axios.put(`http://192.168.100.11:8000/api/products/${item.id}/`, updatedPayload);
        }
      }
      await fetchProducts();
      setCart([]);
      setActiveTab('orders');
      setShowAlert({ type: 'success', message: '🎉 Buyurtma muvaffaqiyatli berildi!' });
      setTimeout(() => setShowAlert(null), 3000);
    } catch (error) {
      console.error('Buyurtma berishda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Buyurtma berishda xatolik yuz berdi!' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const order = orders.find(o => o.id === orderId);
      const payload = { 
        buyer: order.xaridor,
        products: order.mahsulotlar,
        total: parseFloat(order.summa),
        status: newStatus 
      };
      await axios.put(`http://192.168.100.11:8000/orders/${orderId}/`, payload);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      setShowAlert({ type: 'success', message: '✅ Buyurtma holati yangilandi!' });
      setTimeout(() => setShowAlert(null), 3000);
    } catch (error) {
      console.error('Buyurtma holatini yangilashda xatolik:', error);
      setShowAlert({ type: 'warning', message: '⚠️ Buyurtma holatini yangilashda xatolik yuz berdi!' });
      setTimeout(() => setShowAlert(null), 3000);
    }
  };

  const renderContent = () => {
    if (loading) {
      return <div className="loading">⏳ Ma\'lumotlar yuklanmoqda...</div>;
    }

    switch(activeTab) {
      case 'products':
        return (
          <div>
            <SearchFilter 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
            />
            <Products 
              products={products}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
              onAddToCart={handleAddToCart}
              currentUser={currentUser}
              searchTerm={searchTerm}
              categoryFilter={categoryFilter}
            />
          </div>
        );
      case 'add-product':
        return (
          <ProductForm 
            product={editingProduct}
            onSave={handleSaveProduct}
            onCancel={() => {
              setEditingProduct(null);
              setActiveTab('products');
            }}
          />
        );
      case 'cart':
        return (
          <Cart 
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onCheckout={handleCheckout}
          />
        );
      case 'orders':
        return (
          <Orders 
            orders={orders}
            currentUser={currentUser}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        );
      case 'stats':
        return <Statistics products={products} orders={orders} />;
      case 'users':
        return <Users users={users} />;
      default:
        return <div>Tab topilmadi</div>;
    }
  };

  return (
    <div>
      <GlobalStyles />
      <div className="container">
        <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
        <Navigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          currentUser={currentUser}
          cartCount={cartCount}
        />
        <div className="content">
          {showAlert && (
            <div className={`alert alert-${showAlert.type === 'success' ? 'success' : showAlert.type === 'warning' ? 'warning' : 'info'}`}>
              {showAlert.message}
            </div>
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default InventorySystem;