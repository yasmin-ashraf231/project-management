import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Navbar, Container, Dropdown, Form, Button } from 'react-bootstrap';
import { FiMenu, FiHome, FiFolder, FiCheckSquare, FiUsers, FiSettings, FiMoon, FiSun, FiBell, FiChevronLeft, FiChevronRight, FiLogOut } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleMobile = () => setMobileOpen(!mobileOpen);

  const menuItems = [
    { path: '/dashboard', icon: <FiHome size={20} />, label: 'Dashboard' },
    { path: '/projects', icon: <FiFolder size={20} />, label: 'Projects' },
    { path: '/kanban', icon: <FiCheckSquare size={20} />, label: 'Kanban Board' },
    { path: '/team', icon: <FiUsers size={20} />, label: 'Team' },
    { path: '/settings', icon: <FiSettings size={20} />, label: 'Settings' },
  ];

  return (
    <div className="d-flex w-100 vh-100 overflow-hidden">
      
      {}
      {mobileOpen && <div className="mobile-overlay d-md-none" onClick={toggleMobile}></div>}

      {/* Sidebar */}
      <div className={`sidebar d-flex flex-column py-3 ${isCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between px-3 mb-4">
          <div className="d-flex align-items-center gap-2 overflow-hidden">
            <div className="bg-primary text-white rounded fw-bold d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px', minWidth: '36px' }}>PM</div>
            {!isCollapsed && <h4 className="m-0 fw-bold sidebar-text" style={{ whiteSpace: 'nowrap' }}>Nexus</h4>}
          </div>
          <Button variant="link" className="text-body p-0 d-none d-md-block" onClick={toggleSidebar}>
            {isCollapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
          </Button>
        </div>

        <div className="d-flex flex-column flex-grow-1 px-2">
          {menuItems.map(item => (
            <NavLink key={item.path} to={item.path} className={({isActive}) => `nav-link-custom ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              <div className="icon-container">{item.icon}</div>
              {!isCollapsed && <span className="sidebar-text">{item.label}</span>}
            </NavLink>
          ))}
        </div>
        
        <div className="mt-auto px-3">
          <Button variant="danger" className="w-100 d-flex align-items-center justify-content-center gap-2" onClick={() => navigate('/')}>
             <FiLogOut size={18} />
             {!isCollapsed && <span>Logout</span>}
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`main-content d-flex flex-column flex-grow-1 ${isCollapsed ? 'expanded' : ''}`}>
        
        {/* Top Navbar */}
        <Navbar expand="lg" className="border-bottom px-4 py-2" style={{ backgroundColor: 'var(--card-bg)' }}>
          <Button variant="link" className="d-md-none text-body p-0 me-3" onClick={toggleMobile}>
            <FiMenu size={24}/>
          </Button>
          
          <Form className="d-none d-md-flex w-25">
            <Form.Control type="search" placeholder="Search..." className="bg-light border-0 shadow-none" style={{ background: 'var(--bg-color)'}}/>
          </Form>

          <div className="ms-auto d-flex align-items-center gap-3">
            <Button variant="link" className="text-body p-0 position-relative">
              <FiBell size={20} />
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
            </Button>
            <Button variant="link" className="text-body p-0" onClick={toggleTheme}>
              {theme === 'light' ? <FiMoon size={20}/> : <FiSun size={20}/>}
            </Button>
            <Dropdown align="end">
              <Dropdown.Toggle variant="link" className="p-0 text-decoration-none text-body d-flex align-items-center gap-2">
                <div className="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center" style={{width: 32, height: 32}}>A</div>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => navigate('/settings')}>Profile</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={() => navigate('/')}>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Navbar>

        {/* Page Content (Scrollable) */}
        <div className="page-content p-4">
          <Outlet />
        </div>

      </div>
    </div>
  );
}