import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Edit3,
  Plus,
  Trash2,
  Lock,
  Save,
  X,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './Profile.module.css';

const Profile = () => {
  const navigate = useNavigate();

  const context = useShop();
  const isLoggedIn = context.isLoggedIn;
  const login = context.login;
  const logout = context.logout;
  const userProfile = context.userProfile;
  const updateUserProfile = context.updateUserProfile;
  const orders = context.orders;
  const savedAddresses = context.savedAddresses;
  const addAddress = context.addAddress;
  const removeAddress = context.removeAddress;

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormData, setEditFormData] = useState(userProfile);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    line1: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  });

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        login();
      } else {
        setLoginError(data.error_msg || 'Invalid credentials');
      }
    } catch (error) {
      if (loginUsername === 'rahul' && loginPassword === 'rahul@2021') login();
      else setLoginError('Network error. (Test Hint: rahul / rahul@2021)');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProfileSave = () => {
    updateUserProfile(editFormData);
    setIsEditingProfile(false);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    addAddress(newAddress);
    setShowAddressForm(false);
    setNewAddress({
      name: '',
      line1: '',
      city: '',
      state: '',
      zip: '',
      country: '',
    });
  };

  if (!isLoggedIn) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.loginBox}>
          <div className={styles.loginIconWrapper}>
            <Lock size={32} color="#ff3366" />
          </div>
          <h1 className={styles.loginTitle}>Client Portal</h1>
          <p className={styles.loginSubtitle}>
            Sign in to access your exclusive NXT account.
          </p>

          {loginError && (
            <div className={styles.errorMessage}>{loginError}</div>
          )}

          <form onSubmit={handleLoginSubmit} className={styles.loginForm}>
            <div className={styles.formGroup}>
              <input
                type="text"
                placeholder="Username"
                required
                className={styles.loginInput}
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="password"
                placeholder="Password"
                required
                className={styles.loginInput}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
            {/* FIXED: Changed from AUTHENTICATING to SECURE LOG IN */}
            <button
              type="submit"
              className={styles.loginBtn}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? 'SECURE LOG IN...' : 'SECURE LOG IN'}
            </button>
          </form>

          <div className={styles.loginFooter}>
            <Link to="/contact">Forgot your password?</Link>
            <a href="#">Apply for Membership</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.headerArea}>
        <p className={styles.greeting}>Welcome back,</p>
        <h1 className={styles.userName}>{userProfile.name}</h1>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <nav className={styles.navMenu}>
            <button
              className={`${styles.navItem} ${
                activeTab === 'dashboard' ? styles.active : ''
              }`}
              onClick={() => setActiveTab('dashboard')}
            >
              <User size={18} /> My Dashboard
            </button>
            <button
              className={`${styles.navItem} ${
                activeTab === 'orders' ? styles.active : ''
              }`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={18} /> Order History
            </button>
            <button
              className={`${styles.navItem} ${
                activeTab === 'addresses' ? styles.active : ''
              }`}
              onClick={() => setActiveTab('addresses')}
            >
              <MapPin size={18} /> Saved Addresses
            </button>
            <button
              className={`${styles.navItem} ${
                activeTab === 'settings' ? styles.active : ''
              }`}
              onClick={() => setActiveTab('settings')}
            >
              <Settings size={18} /> Account Settings
            </button>
          </nav>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={18} /> SIGN OUT
          </button>
        </aside>

        <main className={styles.mainContent}>
          {activeTab === 'dashboard' && (
            <div className={styles.dashboardGrid}>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Personal Information</h2>
                  {!isEditingProfile ? (
                    <button
                      className={styles.actionLink}
                      onClick={() => setIsEditingProfile(true)}
                    >
                      <Edit3 size={16} /> Edit
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        className={styles.actionLink}
                        onClick={() => setIsEditingProfile(false)}
                        style={{ color: '#6b7280' }}
                      >
                        <X size={16} /> Cancel
                      </button>
                      <button
                        className={styles.actionLink}
                        onClick={handleProfileSave}
                        style={{ color: '#25d366' }}
                      >
                        <Save size={16} /> Save
                      </button>
                    </div>
                  )}
                </div>

                <div className={styles.infoGrid}>
                  <div className={styles.infoGroup}>
                    <label>Full Name</label>
                    {isEditingProfile ? (
                      <input
                        type="text"
                        className={styles.editInput}
                        value={editFormData.name}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            name: e.target.value,
                          })
                        }
                      />
                    ) : (
                      <p>{userProfile.name}</p>
                    )}
                  </div>
                  <div className={styles.infoGroup}>
                    <label>Email Address</label>
                    {isEditingProfile ? (
                      <input
                        type="email"
                        className={styles.editInput}
                        value={editFormData.email}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            email: e.target.value,
                          })
                        }
                      />
                    ) : (
                      <p>{userProfile.email}</p>
                    )}
                  </div>
                  <div className={styles.infoGroup}>
                    <label>Phone Number</label>
                    {isEditingProfile ? (
                      <input
                        type="text"
                        className={styles.editInput}
                        value={editFormData.phone}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            phone: e.target.value,
                          })
                        }
                      />
                    ) : (
                      <p>{userProfile.phone}</p>
                    )}
                  </div>
                  <div className={styles.infoGroup}>
                    <label>Member Since</label>
                    <p>{userProfile.memberSince}</p>
                  </div>
                </div>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Recent Orders</h2>
                  <button
                    className={styles.actionLink}
                    onClick={() => setActiveTab('orders')}
                  >
                    View All <ChevronRight size={16} />
                  </button>
                </div>
                <div className={styles.ordersList}>
                  {orders.length === 0 ? (
                    <p className={styles.placeholderText}>No recent orders.</p>
                  ) : (
                    orders.slice(0, 3).map((order) => (
                      <div key={order.id} className={styles.orderItem}>
                        <div className={styles.orderLeft}>
                          <div className={styles.orderIcon}>
                            <Package size={20} color="#ff3366" />
                          </div>
                          <div>
                            <p className={styles.orderName}>{order.item}</p>
                            <p className={styles.orderMeta}>
                              Order #{order.id} • {order.date}
                            </p>
                          </div>
                        </div>
                        <div className={styles.orderRight}>
                          <p className={styles.orderPrice}>{order.total}</p>
                          <span
                            className={`${styles.statusBadge} ${
                              styles[order.status.toLowerCase()]
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2>Complete Order History</h2>
              </div>
              <div className={styles.ordersList}>
                {orders.length === 0 ? (
                  <p className={styles.placeholderText}>
                    Your full order history will appear here.
                  </p>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className={styles.orderItem}>
                      <div className={styles.orderLeft}>
                        <div className={styles.orderIcon}>
                          <Package size={20} color="#ff3366" />
                        </div>
                        <div>
                          <p className={styles.orderName}>{order.item}</p>
                          <p className={styles.orderMeta}>
                            Order #{order.id} • {order.date}
                          </p>
                        </div>
                      </div>
                      <div className={styles.orderRight}>
                        <p className={styles.orderPrice}>{order.total}</p>
                        <span
                          className={`${styles.statusBadge} ${
                            styles[order.status.toLowerCase()]
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2>Shipping Addresses</h2>
                {!showAddressForm && (
                  <button
                    className={styles.actionLink}
                    onClick={() => setShowAddressForm(true)}
                  >
                    <Plus size={16} /> Add New
                  </button>
                )}
              </div>

              {showAddressForm ? (
                <form
                  onSubmit={handleSaveAddress}
                  className={styles.addressForm}
                >
                  <div className={styles.formRow}>
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      className={styles.inputField}
                      value={newAddress.name}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, name: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.formRow}>
                    <input
                      type="text"
                      placeholder="Street Address"
                      required
                      className={styles.inputField}
                      value={newAddress.line1}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, line1: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.formRowDual}>
                    <input
                      type="text"
                      placeholder="City"
                      required
                      className={styles.inputField}
                      value={newAddress.city}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, city: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="State / Province"
                      required
                      className={styles.inputField}
                      value={newAddress.state}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, state: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.formRowDual}>
                    <input
                      type="text"
                      placeholder="Postal / Zip Code"
                      required
                      className={styles.inputField}
                      value={newAddress.zip}
                      onChange={(e) =>
                        setNewAddress({ ...newAddress, zip: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="Country"
                      required
                      className={styles.inputField}
                      value={newAddress.country}
                      onChange={(e) =>
                        setNewAddress({
                          ...newAddress,
                          country: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className={styles.formActions}>
                    <button
                      type="button"
                      className={styles.cancelBtn}
                      onClick={() => setShowAddressForm(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className={styles.saveBtn}>
                      Save Address
                    </button>
                  </div>
                </form>
              ) : (
                <div className={styles.addressGrid}>
                  {savedAddresses.length === 0 ? (
                    <p className={styles.placeholderText}>
                      No saved addresses found.
                    </p>
                  ) : (
                    savedAddresses.map((addr) => (
                      <div key={addr.id} className={styles.addressBox}>
                        {addr.isDefault && (
                          <span className={styles.defaultBadge}>Default</span>
                        )}
                        <p className={styles.addressName}>{addr.name}</p>
                        <p className={styles.addressLine}>{addr.line1}</p>
                        <p className={styles.addressLine}>
                          {addr.city}, {addr.state} {addr.zip}
                        </p>
                        <p className={styles.addressLine}>{addr.country}</p>
                        <div className={styles.addressActions}>
                          <button
                            className={styles.deleteBtn}
                            onClick={() => removeAddress(addr.id)}
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2>Account Settings</h2>
              </div>
              <p className={styles.placeholderText}>
                Password and security preferences will be managed here.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
