import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  LogOut, 
  ChevronDown, 
  Menu, 
  Bell, 
  User, 
  Settings, 
  Wallet,
  ClipboardList,
  ChevronRight
} from 'lucide-react';

const Layout = () => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isUserMgmtOpen, setIsUserMgmtOpen] = useState(true);
  const userRole = localStorage.getItem('userRole') || 'Maker';
  const userName = localStorage.getItem('userName') || 'Stebin Ben';

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '1.5rem' }}>
          <img 
            src="https://bankpratinidhi.nsdlbank.co.in/pictures/assets/bank.png" 
            alt="NSDL Logo" 
            style={{ height: '28px', width: 'auto' }} 
          />
        </div>

        <nav className="sidebar-menu">
          <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <div className="sidebar-section-divider">
            <p className="sidebar-section-title">Widgets</p>
          </div>

          <div className="sidebar-group">
            <div 
              className={`sidebar-link ${isUserMgmtOpen ? 'group-open' : ''}`} 
              onClick={() => setIsUserMgmtOpen(!isUserMgmtOpen)}
            >
              <Users size={18} />
              <span>User Management</span>
              <ChevronDown size={14} className={`chevron ${isUserMgmtOpen ? 'rotate' : ''}`} />
            </div>
            {isUserMgmtOpen && (
              <div className="sidebar-submenu">
                <NavLink to="/checker" className={({ isActive }) => `submenu-link ${isActive ? 'active' : ''}`}>
                  User Request
                </NavLink>
                <NavLink to="/user-list-report" className={({ isActive }) => `submenu-link ${isActive ? 'active' : ''}`}>
                  User List Report
                </NavLink>
                {userRole === 'Maker' && (
                  <NavLink to="/create-user" className={({ isActive }) => `submenu-link ${isActive ? 'active' : ''}`}>
                    Create CBC User
                  </NavLink>
                )}
              </div>
            )}
          </div>

          <NavLink to="/audit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <ClipboardList size={18} />
            <span>Audit Trail</span>
          </NavLink>
        </nav>
      </aside>

      {/* App Content Area */}
      <div className="app-content">
        {/* Top Navbar */}
        <header className="top-navbar">
          <div className="navbar-left">
            <button className="menu-toggle">
              <Menu size={20} />
            </button>
          </div>

          <div className="navbar-right">
            <button className="notification-btn">
              <Bell size={20} />
              <span className="notification-badge">9</span>
            </button>

            <div className="user-profile" onClick={() => setIsProfileOpen(!isProfileOpen)} style={{ position: 'relative' }}>
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="User" 
                className="user-avatar" 
              />
              <span className="user-name">{userName}</span>
              <ChevronDown size={14} />
              
              {isProfileOpen && (
                <div className="profile-dropdown animate-fade-in">
                  <div className="profile-dropdown-item">
                    <User size={14} /> Profile
                  </div>
                  <div className="profile-dropdown-item">
                    <Settings size={14} /> Change Password
                  </div>
                  <div 
                    onClick={handleLogout}
                    className="profile-dropdown-item logout"
                  >
                    <LogOut size={14} /> Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Scrollable Area */}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
