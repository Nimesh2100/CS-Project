import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Notifications as NotificationsIcon,
  AccountCircle as AccountIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  ExpandMore as ExpandIcon
} from '@mui/icons-material';
import './Navbar.css';

const Navbar = () => {
  // Authentication state (init from localStorage)
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );
  
  // UI states
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  
  const navigate = useNavigate();

  // Mock notifications
  const notifications = [
    { id: 1, message: 'Your order has shipped', time: '2h ago', read: false },
    { id: 2, message: 'New message from support', time: '1d ago', read: true },
  ];

  // Load authentication state on initial render
  useEffect(() => {
    const savedAuth = localStorage.getItem('isAuthenticated');
    const savedUser = localStorage.getItem('user');
    
    if (savedAuth === 'true' && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle login
const handleLogin = (e) => {
  e.preventDefault();

  const { email, password } = formData;

  let userData;

  // Check for admin
  if (email === "admin@admin.com" && password === "admin123") {
    userData = {
      name: "Admin User",
      email,
      avatar: "https://placehold.co/80x80?text=AU",
      role: "admin" // Add this line
    };

    navigate("/admin");
  } else {
    userData = {
      name: "Alex Johnson", // Can be dynamic later
      email,
      avatar: "https://placehold.co/80x80?text=AJ",
      role: "user" // Add this line
    };

    navigate("/dashboard");
  }

  localStorage.setItem("isAuthenticated", "true");
  localStorage.setItem("user", JSON.stringify(userData));
  setIsAuthenticated(true);
  setUser(userData);
  setShowAuthModal(false);
  setFormData({ name: "", email: "", password: "" });
};


// Handle register
const handleRegister = (e) => {
  e.preventDefault();

  const userData = {
    name: formData.name,
    email: formData.email,
    avatar: "https://placehold.co/80x80?text=NU",
  };

  localStorage.setItem("isAuthenticated", "true");
  localStorage.setItem("user", JSON.stringify(userData));
  setIsAuthenticated(true);
  setUser(userData);
  setShowAuthModal(false);
  setFormData({ name: "", email: "", password: "" });

  // Redirect to user dashboard
  navigate("/dashboard");
};


  // Handle logout
  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    
    // Update state
    setIsAuthenticated(false);
    setUser(null);
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo and mobile toggle */}
          <div className="navbar-brand">
            <Link to="/" className="logo-link">
              <img 
                src="https://placehold.co/40x40?text=TL" 
                alt="Tea Leaves Logo"
                className="logo"
                width="40"
                height="40"
              />
              <span className="brand-name">🍃 tea</span>
            </Link>
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          {/* Navigation links */}
          <nav className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <ul>
              <li><Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>Home</Link></li>
              <li><Link to="/products" className="nav-link" onClick={() => setMobileOpen(false)}>Our Journy</Link></li>
              <li><Link to="/about" className="nav-link" onClick={() => setMobileOpen(false)}>About Us</Link></li>
              <li><Link to="/contact" className="nav-link" onClick={() => setMobileOpen(false)}>Contact</Link></li>
            </ul>
          </nav>

          {/* User controls */}
          <div className="user-controls">
            {isAuthenticated ? (
              <>
                {/* Notification dropdown */}
                <div 
                  className="notification-wrapper"
                  onMouseEnter={() => setShowNotifications(true)}
                  onMouseLeave={() => setShowNotifications(false)}
                >
                  <button 
                    className="icon-button notification-button"
                    aria-label="Notifications"
                    aria-haspopup="true"
                    aria-expanded={showNotifications}
                  >
                    <NotificationsIcon className="icon" />
                    <span className="notification-badge">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  </button>
                  
                  {showNotifications && (
                    <div className="notification-dropdown">
                      <div className="dropdown-header">
                        <h3>Notifications</h3>
                        <button className="text-button">Mark all read</button>
                      </div>
                      <ul className="notification-list">
                        {notifications.map(({ id, message, time, read }) => (
                          <li 
                            key={id} 
                            className={`notification-item ${read ? 'read' : 'unread'}`}
                            onClick={() => setShowNotifications(false)}
                          >
                            <p className="notification-text">{message}</p>
                            <time className="notification-time">{time}</time>
                          </li>
                        ))}
                      </ul>
                      <Link to="/notifications" className="view-all">View all notifications</Link>
                    </div>
                  )}
                </div>

                {/* User dropdown */}
                <div 
                  className="profile-wrapper"
                  onMouseEnter={() => setShowUserMenu(true)}
                  onMouseLeave={() => setShowUserMenu(false)}
                >
                  <button 
                    className="profile-button"
                    aria-label="User menu"
                    aria-haspopup="true"
                    aria-expanded={showUserMenu}
                  >
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.name} className="avatar" width="32" height="32" />
                    ) : (
                      <AccountIcon className="avatar-icon" />
                    )}
                    <span className="profile-name">{user?.name}</span>
                    <ExpandIcon className="expand-icon" />
                  </button>
                  
                  {showUserMenu && (
                    <div className="profile-dropdown">
                      <div className="profile-info">
                        {user?.avatar ? (
                          <img src={user.avatar} alt={user.name} className="avatar large" width="56" height="56" />
                        ) : (
                          <AccountIcon className="avatar-icon large" />
                        )}
                        <div>
                          <h4>{user?.name}</h4>
                          <p>{user?.email}</p>
                        </div>
                      </div>
                      <ul className="profile-menu">
                        {/* Show Dashboard link only for admin */}
                        {user?.email === "admin@admin.com" && (
                          <li>
                            <Link to="/admin" className="menu-item" onClick={() => setShowUserMenu(false)}>
                              <AccountIcon className="menu-icon" />
                              <span>Dashboard</span>
                            </Link>
                          </li>
                        )}
                        <li>
                          <Link to="/account" className="menu-item" onClick={() => setShowUserMenu(false)}>
                            <AccountIcon className="menu-icon" />
                            <span>My Account</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/orders" className="menu-item" onClick={() => setShowUserMenu(false)}>
                            <NotificationsIcon className="menu-icon" />
                            <span>My Orders</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/settings" className="menu-item" onClick={() => setShowUserMenu(false)}>
                            <AccountIcon className="menu-icon" />
                            <span>Settings</span>
                          </Link>
                        </li>
                        <li>
                          <button className="menu-item logout-button" onClick={handleLogout}>
                            <CloseIcon className="menu-icon" />
                            <span>Log Out</span>
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="auth-buttons">
                <button 
                  className="signup-button"
                  onClick={() => {
                    setAuthView('register');
                    setShowAuthModal(true);
                  }}
                >
                  Sign Up
                </button>
                <button 
                  className="login-button"
                  onClick={() => {
                    setAuthView('login');
                    setShowAuthModal(true);
                  }}
                >
                  Log In
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Auth Modal */}
      {showAuthModal && (
        <div 
          className={`modal-overlay ${showAuthModal ? 'active' : ''}`}
          onClick={() => setShowAuthModal(false)}
        >
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-modal"
              onClick={() => setShowAuthModal(false)}
              aria-label="Close modal"
            >
              <CloseIcon />
            </button>
            
            <h2>{authView === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
            
            <form onSubmit={authView === 'login' ? handleLogin : handleRegister}>
              {authView === 'register' && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder={authView === 'login' ? 'Enter your password' : 'Create a password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                  minLength={authView === 'register' ? 8 : 0}
                />
              </div>
              
              <button type="submit" className="submit-button">
                {authView === 'login' ? 'Log In' : 'Sign Up'}
              </button>
              
              <div className="auth-footer">
                {authView === 'login' ? (
                  <p>
                    Don't have an account?{' '}
                    <button 
                      type="button"
                      className="switch-auth"
                      onClick={() => setAuthView('register')}
                    >
                      Sign up
                    </button>
                  </p>
                ) : (
                  <p>
                    Already have an account?{' '}
                    <button 
                      type="button"
                      className="switch-auth"
                      onClick={() => setAuthView('login')}
                    >
                      Log in
                    </button>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
