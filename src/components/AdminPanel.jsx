import React, { useState, useEffect } from "react";
import axios from 'axios'; 
import { Search, Plus, Edit, Trash2, Users, Package, ShoppingCart } from "lucide-react";

// API serverining asosiy manzili
// Siz buni o'zingizning backend serveringiz IP manziliga o'zgartirishingiz mumkin
const BASE_API_URL = "http://192.168.100.11:8000"; 

// Foydalanuvchi interfeysini stilizatsiya qilish uchun CSS
const style = `
  @import url('https://fonts.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  body {
    font-family: 'Inter', sans-serif;
    background-color: #f7f9fd;
    color: #1a202c;
    margin: 0;
    padding: 0;
  }
  
  .container {
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 1rem;
  }
  
  /* Dashboard stili */
  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .dashboard-card {
    background-color: #ffffff;
    border-radius: 0.75rem;
    padding: 1.5rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .icon-bg {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 2rem;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }

  .card-content h3 {
    margin: 0 0 0.25rem 0;
    font-size: 1rem;
    color: #6b7280;
    font-weight: 500;
  }

  .card-content p {
    margin: 0;
    font-size: 2rem;
    font-weight: 700;
    color: #1f2937;
  }

  /* Tugmalar va shakllar */
  .header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .header-title {
    margin: 0;
    color: #2d3748;
    font-size: 1.5rem;
    font-weight: 600;
  }

  .btn {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    border: 1px solid transparent;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  }

  .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  .btn-primary {
    background-color: #4c51bf;
    color: #fff;
  }

  .btn-primary:hover {
    background-color: #434190;
  }

  .btn-outline {
    background-color: transparent;
    border: 1px solid #cbd5e0;
    color: #4a5568;
  }

  .btn-outline:hover {
    background-color: #e2e8f0;
  }

  .btn-sm {
    padding: 0.375rem 0.5rem;
  }

  .btn-danger {
    background-color: #e53e3e;
    color: #fff;
  }

  .btn-danger:hover {
    background-color: #c53030;
  }

  .search-bar {
    position: relative;
    margin-bottom: 1.5rem;
  }

  .search-icon {
    position: absolute;
    top: 50%;
    left: 0.75rem;
    transform: translateY(-50%);
    color: #a0aec0;
  }

  .search-input {
    width: 100%;
    padding: 0.75rem 0.75rem 0.75rem 2.5rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.5rem;
    background-color: #fff;
    font-size: 1rem;
    outline: none;
    box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
  }

  .search-input:focus {
    border-color: #63b3ed;
    box-shadow: 0 0 0 2px rgba(99, 179, 237, 0.5);
  }

  .card {
    background-color: #fff;
    border-radius: 0.75rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .card-content {
    padding: 1.5rem;
  }

  .table-container {
    overflow-x: auto;
  }

  .table {
    width: 100%;
    border-collapse: collapse;
  }

  .table th, .table td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #ebf4f1;
  }

  .table th {
    font-weight: 600;
    color: #718096;
    text-transform: uppercase;
    font-size: 0.75rem;
    background-color: #fafbfd;
  }

  .table tbody tr:hover {
    background-color: #f7fafc;
  }
  
  .user-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.875rem;
    font-weight: 600;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }
  
  .badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
  }

  .badge-danger {
    background-color: #fee2e2;
    color: #c53030;
  }

  .badge-warning {
    background-color: #fefcbf;
    color: #b7791f;
  }

  .badge-info {
    background-color: #c3dafe;
    color: #2b6cb0;
  }

  .badge-success {
    background-color: #c6f6d5;
    color: #2f855a;
  }

  .action-buttons {
    display: flex;
    gap: 0.5rem;
  }

  .date-text {
    font-size: 0.875rem;
    color: #5a67d8;
    font-weight: 500;
  }
  .actions-text {
    color: #48bb78;
  }

  /* Modal stili */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal-content {
    background-color: #fff;
    padding: 2rem;
    border-radius: 0.75rem;
    width: 90%;
    max-width: 500px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
    animation: fadeIn 0.3s ease-out;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .modal-header h2 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .modal-close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #a0aec0;
    transition: color 0.2s;
  }

  .modal-close-btn:hover {
    color: #4a5568;
  }

  .modal-form label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #4a5568;
  }

  .modal-form input,
  .modal-form select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    outline: none;
  }

  .modal-form input:focus,
  .modal-form select:focus {
    border-color: #63b3ed;
    box-shadow: 0 0 0 2px rgba(99, 179, 237, 0.5);
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
`;

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    
    // Foydalanuvchi Modali uchun holatlar
    const [editingUser, setEditingUser] = useState(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [userModalData, setUserModalData] = useState({ name: '', email: '', role: 'foydalanuvchi', status: 'active' });
    const [showUserConfirmModal, setShowUserConfirmModal] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    // Mahsulot Modali uchun holatlar
    const [editingProduct, setEditingProduct] = useState(null);
    const [showProductModal, setShowProductModal] = useState(false);
    const [productModalData, setProductModalData] = useState({ name: '', description: '', price: 0, stock: 0, status: 'available', category: '' });
    const [showProductConfirmModal, setShowProductConfirmModal] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);

    // Ranglar generatori
    const getUserAvatarColor = (name) => {
        const colors = [
            '#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6',
            '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'
        ];
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
    };

    // 🌟 API dan ma'lumotlarni yuklash funksiyasi
    const fetchData = async (endpoint, setter) => {
        try {
            const response = await axios.get(`${BASE_API_URL}/${endpoint}/`);
            const data = response.data.results || response.data;
            setter(data);
            console.log(`${endpoint} yuklandi:`, data);
        } catch (error) {
            console.error(`${endpoint} yuklash xatosi:`, error.response ? error.response.data : error.message);
        }
    };

    // 🔹 Barcha ma'lumotlarni bir marta yuklash
    useEffect(() => {
        fetchData('users', setUsers);
        fetchData('products', setProducts);
        fetchData('orders', setOrders); // Agar backendda /ord bo'lsa, 'orders' ni 'ord' ga o'zgartiring
    }, []); 

    // --- Foydalanuvchi Boshqaruvi Funksiyalari ---

    // O'chirishni bajarish (DELETE so'rovi)
    const confirmDeleteUser = async () => {
        if (!userToDelete) return;
        try {
            await axios.delete(`${BASE_API_URL}/users/${userToDelete}/`);
            fetchData('users', setUsers); 
            console.log("Foydalanuvchi o'chirildi.");
        } catch (e) {
            console.error("Foydalanuvchini o'chirish xatosi:", e.response ? e.response.data : e.message);
        }
        setShowUserConfirmModal(false);
        setUserToDelete(null);
    };
    
    // Modal orqali foydalanuvchini saqlash yoki yangilash (POST/PUT so'rovlari)
    const handleSaveUser = async () => {
        try {
            const dataToSave = { ...userModalData };
            
            let response;
            if (editingUser) {
                response = await axios.put(`${BASE_API_URL}/users/${editingUser.id}/`, dataToSave);
                console.log("Foydalanuvchi yangilandi:", response.data);
            } else {
                dataToSave.created = new Date().toISOString().slice(0, 10);
                dataToSave.lastLogin = new Date().toISOString().slice(0, 10);
                response = await axios.post(`${BASE_API_URL}/users/`, dataToSave);
                console.log("Yangi foydalanuvchi qo'shildi:", response.data);
            }
            fetchData('users', setUsers); 
        } catch (e) {
            console.error("Foydalanuvchini saqlash xatosi:", e.response ? e.response.data : e.message);
            alert("Xatolik: Foydalanuvchi saqlanmadi. Console ni tekshiring.");
        }
        setShowUserModal(false);
    };

    const handleDeleteUser = (id) => {
        setUserToDelete(id);
        setShowUserConfirmModal(true);
    };
    
    const openUserModal = (user = null) => {
        setEditingUser(user);
        if (user) {
            setUserModalData({
                name: user.name || '',
                email: user.email || '',
                role: user.role || 'foydalanuvchi',
                status: user.status || 'active'
            });
        } else {
            setUserModalData({ name: '', email: '', role: 'foydalanuvchi', status: 'active' });
        }
        setShowUserModal(true);
    };

    // --- Mahsulot Boshqaruvi Funksiyalari ---

    const confirmDeleteProduct = async () => {
        if (!productToDelete) return;
        try {
            await axios.delete(`${BASE_API_URL}/products/${productToDelete}/`);
            fetchData('products', setProducts); 
            console.log("Mahsulot o'chirildi.");
        } catch (e) {
            console.error("Mahsulotni o'chirish xatosi:", e.response ? e.response.data : e.message);
        }
        setShowProductConfirmModal(false);
        setProductToDelete(null);
    };

    const handleSaveProduct = async () => {
        try {
            const dataToSave = { 
                ...productModalData, 
                price: parseFloat(productModalData.price), 
                stock: parseInt(productModalData.stock, 10) 
            };
            
            let response;
            if (editingProduct) {
                response = await axios.put(`${BASE_API_URL}/products/${editingProduct.id}/`, dataToSave);
                console.log("Mahsulot yangilandi:", response.data);
            } else {
                response = await axios.post(`${BASE_API_URL}/products/`, dataToSave);
                console.log("Yangi mahsulot qo'shildi:", response.data);
            }
            fetchData('products', setProducts); 
        } catch (e) {
            console.error("Mahsulotni saqlash xatosi:", e.response ? e.response.data : e.message);
            alert("Xatolik: Mahsulot saqlanmadi. Console ni tekshiring.");
        }
        setShowProductModal(false);
    };

    const handleDeleteProduct = (id) => {
        setProductToDelete(id);
        setShowProductConfirmModal(true);
    };

    const openProductModal = (product = null) => {
        setEditingProduct(product);
        if (product) {
            setProductModalData({
                name: product.name || '',
                description: product.description || '',
                price: product.price || 0,
                stock: product.stock || 0,
                status: product.status || 'available',
                category: product.category || ''
            });
        } else {
            setProductModalData({ name: '', description: '', price: 0, stock: 0, status: 'available', category: '' });
        }
        setShowProductModal(true);
    };


    // 🔹 Foydalanuvchilar jadvali
    const renderUsers = () => {
        const filteredUsers = users.filter(user =>
            (user.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (user.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        );

        return (
            <div>
                <div className="header-container">
                    <h2 className="header-title">
                        Foydalanuvchilar boshqaruvi
                    </h2>
                    <button 
                        className="btn btn-primary"
                        onClick={() => openUserModal()}
                    >
                        <Plus size={16} />
                        Yangi foydalanuvchi
                    </button>
                </div>

                <div className="search-bar">
                    <Search className="search-icon" size={16} />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Foydalanuvchi qidirish..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="card">
                    <div className="card-content">
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Foydalanuvchi</th>
                                        <th>Rol</th>
                                        <th>Holat</th>
                                        <th>Ro'yxatdan o'tgan</th>
                                        <th>So'nggi kirish</th>
                                        <th>Amallar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map(user => (
                                        <tr key={user.id}>
                                            <td>
                                                <div className="user-info">
                                                    <div 
                                                        className="user-avatar"
                                                        style={{ backgroundColor: getUserAvatarColor(user.name || 'N/A') }}
                                                    >
                                                        {(user.name && user.name.charAt(0)) || 'N'}
                                                    </div>
                                                    <div>
                                                        <div className="user-name">{user.name}</div>
                                                        <div className="user-email">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`badge ${
                                                    user.role === "admin" ? "badge-danger" :
                                                    user.role === "sotuvchi" ? "badge-warning" : "badge-info"
                                                }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge ${user.status === "active" ? "badge-success" : "badge-warning"}`}>
                                                    {user.status === "active" ? "Faol" : "Nofaol"}
                                                </span>
                                            </td>
                                            <td className="date-text">{user.created || 'N/A'}</td>
                                            <td className="date-text">{user.lastLogin || 'N/A'}</td>
                                            <td className="actions-text">
                                                <div className="action-buttons">
                                                    <button 
                                                        className="btn btn-outline btn-sm"
                                                        onClick={() => openUserModal(user)}
                                                    >
                                                        <Edit size={14} />
                                                    </button>
                                                    <button 
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDeleteUser(user.id)}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // 📦 Mahsulotlar jadvali
    const renderProducts = () => {
        const filteredProducts = products.filter(product =>
            (product.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (product.description?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        );

        return (
            <div>
                <div className="header-container">
                    <h2 className="header-title">
                        Mahsulotlar boshqaruvi
                    </h2>
                    <button 
                        className="btn btn-primary"
                        onClick={() => openProductModal()}
                    >
                        <Plus size={16} />
                        Yangi mahsulot
                    </button>
                </div>

                <div className="search-bar">
                    <Search className="search-icon" size={16} />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Mahsulot qidirish..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="card">
                    <div className="card-content">
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Mahsulot</th>
                                        <th>Tavsif</th>
                                        <th>Narxi</th>
                                        <th>Soni</th>
                                        <th>Holat</th>
                                        <th>Amallar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProducts.map(product => (
                                        <tr key={product.id}>
                                            <td>
                                                <div className="user-info">
                                                    <div>
                                                        <div className="user-name">{product.name}</div>
                                                        <div className="user-email">{product.category || 'N/A'}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{product.description}</td>
                                            <td>${product.price}</td>
                                            <td>{product.stock}</td>
                                            <td>
                                                <span className={`badge ${
                                                    product.status === "available" ? "badge-success" : "badge-danger"
                                                }`}>
                                                    {product.status === "available" ? "Mavjud" : "Tugagan"}
                                                </span>
                                            </td>
                                            <td className="actions-text">
                                                <div className="action-buttons">
                                                    <button 
                                                        className="btn btn-outline btn-sm"
                                                        onClick={() => openProductModal(product)}
                                                    >
                                                        <Edit size={14} />
                                                    </button>
                                                    <button 
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDeleteProduct(product.id)}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <style>{style}</style>
            <div className="container">
                {/* Dashboard qismi */}
                <div className="dashboard-grid">
                    {/* Foydalanuvchilar kartasi */}
                    <div className="dashboard-card">
                        <div className="icon-bg" style={{ backgroundColor: '#22c55e' }}>
                            <Users size={32} />
                        </div>
                        <div className="card-content">
                            <h3>Jami foydalanuvchilar</h3>
                            <p>{users.length}</p>
                        </div>
                    </div>
                    
                    {/* Mahsulotlar kartasi */}
                    <div className="dashboard-card">
                        <div className="icon-bg" style={{ backgroundColor: '#f97316' }}>
                            <Package size={32} />
                        </div>
                        <div className="card-content">
                            <h3>Jami mahsulotlar</h3>
                            <p>{products.length}</p>
                        </div>
                    </div>

                    {/* Buyurtmalar kartasi */}
                    <div className="dashboard-card">
                        <div className="icon-bg" style={{ backgroundColor: '#3b82f6' }}>
                            <ShoppingCart size={32} />
                        </div>
                        <div className="card-content">
                            <h3>Jami buyurtmalar</h3>
                            <p>{orders.length}</p>
                        </div>
                    </div>
                </div>

                {/* Foydalanuvchilar jadvali */}
                {renderUsers()}

                {/* Mahsulotlar jadvali */}
                {renderProducts()}

                {/* Foydalanuvchi qo'shish/tahrirlash modali */}
                {showUserModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>{editingUser ? 'Foydalanuvchini tahrirlash' : 'Yangi foydalanuvchi qo‘shish'}</h2>
                                <button className="modal-close-btn" onClick={() => setShowUserModal(false)}>&times;</button>
                            </div>
                            <form className="modal-form" onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveUser();
                            }}>
                                <label>Ism</label>
                                <input 
                                    type="text" 
                                    value={userModalData.name} 
                                    onChange={(e) => setUserModalData({ ...userModalData, name: e.target.value })} 
                                    required 
                                />
                                
                                <label>Email</label>
                                <input 
                                    type="email" 
                                    value={userModalData.email} 
                                    onChange={(e) => setUserModalData({ ...userModalData, email: e.target.value })} 
                                    required 
                                />

                                <label>Rol</label>
                                <select 
                                    value={userModalData.role} 
                                    onChange={(e) => setUserModalData({ ...userModalData, role: e.target.value })}
                                >
                                    <option value="foydalanuvchi">Foydalanuvchi</option>
                                    <option value="sotuvchi">Sotuvchi</option>
                                    <option value="admin">Admin</option>
                                </select>

                                <label>Holat</label>
                                <select 
                                    value={userModalData.status} 
                                    onChange={(e) => setUserModalData({ ...userModalData, status: e.target.value })}
                                >
                                    <option value="active">Faol</option>
                                    <option value="inactive">Nofaol</option>
                                </select>

                                <div className="modal-actions">
                                    <button type="button" className="btn btn-outline" onClick={() => setShowUserModal(false)}>Bekor qilish</button>
                                    <button type="submit" className="btn btn-primary">Saqlash</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
                
                {/* O'chirishni tasdiqlash modali */}
                {showUserConfirmModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>Tasdiqlash</h2>
                                <button className="modal-close-btn" onClick={() => setShowUserConfirmModal(false)}>&times;</button>
                            </div>
                            <p>Haqiqatan ham bu foydalanuvchini o'chirmoqchimisiz?</p>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-outline" onClick={() => setShowUserConfirmModal(false)}>Yo'q</button>
                                <button type="button" className="btn btn-danger" onClick={confirmDeleteUser}>Ha</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Mahsulot qo'shish/tahrirlash modali */}
                {showProductModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>{editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}</h2>
                                <button className="modal-close-btn" onClick={() => setShowProductModal(false)}>&times;</button>
                            </div>
                            <form className="modal-form" onSubmit={(e) => {
                                e.preventDefault();
                                handleSaveProduct();
                            }}>
                                <label>Nomi</label>
                                <input 
                                    type="text" 
                                    value={productModalData.name} 
                                    onChange={(e) => setProductModalData({ ...productModalData, name: e.target.value })} 
                                    required 
                                />

                                <label>Tavsif</label>
                                <input 
                                    type="text" 
                                    value={productModalData.description} 
                                    onChange={(e) => setProductModalData({ ...productModalData, description: e.target.value })} 
                                    required 
                                />
                                
                                <label>Kategoriya</label>
                                <input 
                                    type="text" 
                                    value={productModalData.category} 
                                    onChange={(e) => setProductModalData({ ...productModalData, category: e.target.value })} 
                                    required 
                                />
                                
                                <label>Narxi ($)</label>
                                <input 
                                    type="number" 
                                    value={productModalData.price} 
                                    onChange={(e) => setProductModalData({ ...productModalData, price: e.target.value })} 
                                    required 
                                />

                                <label>Soni</label>
                                <input 
                                    type="number" 
                                    value={productModalData.stock} 
                                    onChange={(e) => setProductModalData({ ...productModalData, stock: e.target.value })} 
                                    required 
                                />

                                <label>Holat</label>
                                <select 
                                    value={productModalData.status} 
                                    onChange={(e) => setProductModalData({ ...productModalData, status: e.target.value })}
                                >
                                    <option value="available">Mavjud</option>
                                    <option value="sold-out">Tugagan</option>
                                </select>

                                <div className="modal-actions">
                                    <button type="button" className="btn btn-outline" onClick={() => setShowProductModal(false)}>Bekor qilish</button>
                                    <button type="submit" className="btn btn-primary">Saqlash</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Mahsulotni o'chirishni tasdiqlash modali */}
                {showProductConfirmModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>Tasdiqlash</h2>
                                <button className="modal-close-btn" onClick={() => setShowProductConfirmModal(false)}>&times;</button>
                            </div>
                            <p>Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?</p>
                            <div className="modal-actions">
                                <button type="button" className="btn btn-outline" onClick={() => setShowProductConfirmModal(false)}>Yo'q</button>
                                <button type="button" className="btn btn-danger" onClick={confirmDeleteProduct}>Ha</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminPanel;