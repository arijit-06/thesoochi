import { motion } from 'framer-motion';
import { Nav, Button } from 'react-bootstrap';
import { FiMenu, FiCalendar, FiSun, FiMoon, FiLogOut, FiFolderPlus, FiZap, FiStar, FiPlus } from 'react-icons/fi';
import { useStore } from '../store/useStore';

export default function Sidebar() {
  const { user, theme, sidebarCollapsed, toggleTheme, toggleSidebar, setUser, currentView, setCurrentView, filter, setFilter } = useStore();

  const handleSignOut = () => {
    setUser(null);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const handleFilterChange = (filterType) => {
    setFilter(filterType);
  };

  return (
    <motion.div
      className={`${theme === 'light' ? 'sidebar-light' : 'sidebar-dark'} border-end vh-100 position-fixed ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      style={{ width: sidebarCollapsed ? '80px' : '280px', zIndex: 1000 }}
      animate={{ width: sidebarCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-3">
        <div className="d-flex flex-column align-items-center mb-4">
          <div className="d-flex align-items-center justify-content-center" onClick={toggleSidebar} style={{ cursor: 'pointer' }}>
            {!sidebarCollapsed && user && (
              <>
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="rounded-circle me-2"
                  style={{ width: '32px', height: '32px' }}
                />
                <span className="fw-medium">Hi, {user.displayName?.split(' ')[0]}</span>
              </>
            )}
            {sidebarCollapsed && user && (
              <img 
                src={user.photoURL} 
                alt="Profile" 
                className="rounded-circle"
                style={{ width: '32px', height: '32px' }}
              />
            )}
          </div>
          {sidebarCollapsed && (
            <Button 
              variant="link"
              className="p-1 rounded-circle mt-2"
              style={{ width: '32px', height: '32px', backgroundColor: 'var(--accent-primary)', color: 'white' }}
              onClick={() => {}}
            >
              <FiPlus size={16} />
            </Button>
          )}
        </div>

        <Nav className="flex-column">
          <Nav.Link 
            onClick={() => handleViewChange('projects')} 
            className={`d-flex align-items-center py-2 ${currentView === 'projects' ? 'rounded' : ''}`}
            style={{ 
              cursor: 'pointer',
              backgroundColor: currentView === 'projects' ? 'var(--accent-primary)' : 'transparent',
              color: currentView === 'projects' ? 'white' : 'inherit'
            }}
          >
            <FiFolderPlus className="me-2" />
            {!sidebarCollapsed && 'Projects'}
          </Nav.Link>
          <Nav.Link 
            onClick={() => handleViewChange('quickies')} 
            className={`d-flex align-items-center py-2 ${currentView === 'quickies' ? 'rounded' : ''}`}
            style={{ 
              cursor: 'pointer',
              backgroundColor: currentView === 'quickies' ? 'var(--accent-primary)' : 'transparent',
              color: currentView === 'quickies' ? 'white' : 'inherit'
            }}
          >
            <FiZap className="me-2" />
            {!sidebarCollapsed && 'Quickies'}
          </Nav.Link>
          <Nav.Link 
            onClick={() => handleViewChange('calendar')} 
            className={`d-flex align-items-center py-2 ${currentView === 'calendar' ? 'rounded' : ''}`}
            style={{ 
              cursor: 'pointer',
              backgroundColor: currentView === 'calendar' ? 'var(--accent-primary)' : 'transparent',
              color: currentView === 'calendar' ? 'white' : 'inherit'
            }}
          >
            <FiCalendar className="me-2" />
            {!sidebarCollapsed && 'Calendar'}
          </Nav.Link>
        </Nav>

        <div className="mt-4">
          {!sidebarCollapsed && <h6 className="text-muted small">Filters</h6>}
          <Nav className="flex-column">
            <Nav.Link 
              onClick={() => handleFilterChange('important')} 
              className={`d-flex align-items-center py-2 ${filter === 'important' ? 'rounded' : ''}`}
              style={{ 
                cursor: 'pointer',
                backgroundColor: filter === 'important' ? 'var(--secondary-accent-light)' : 'transparent',
                color: filter === 'important' ? 'white' : 'inherit'
              }}
            >
              <FiStar className="me-2" />
              {!sidebarCollapsed && 'Important'}
            </Nav.Link>
            <Nav.Link 
              onClick={() => handleFilterChange('urgent')} 
              className={`d-flex align-items-center py-2 ${filter === 'urgent' ? 'rounded' : ''}`}
              style={{ 
                cursor: 'pointer',
                backgroundColor: filter === 'urgent' ? 'var(--secondary-accent-light)' : 'transparent',
                color: filter === 'urgent' ? 'white' : 'inherit'
              }}
            >
              <span className="me-2">!</span>
              {!sidebarCollapsed && 'Urgent'}
            </Nav.Link>
            <Nav.Link 
              onClick={() => handleFilterChange('today')} 
              className={`d-flex align-items-center py-2 ${filter === 'today' ? 'rounded' : ''}`}
              style={{ 
                cursor: 'pointer',
                backgroundColor: filter === 'today' ? 'var(--support-1-light)' : 'transparent',
                color: filter === 'today' ? 'white' : 'inherit'
              }}
            >
              <FiCalendar className="me-2" />
              {!sidebarCollapsed && 'Today'}
            </Nav.Link>
            <Nav.Link 
              onClick={() => handleFilterChange('completed')} 
              className={`d-flex align-items-center py-2 ${filter === 'completed' ? 'rounded' : ''}`}
              style={{ 
                cursor: 'pointer',
                backgroundColor: filter === 'completed' ? 'var(--support-1-light)' : 'transparent',
                color: filter === 'completed' ? 'white' : 'inherit'
              }}
            >
              <span className="me-2">✓</span>
              {!sidebarCollapsed && 'Completed'}
            </Nav.Link>
          </Nav>
        </div>

        <div className="position-absolute bottom-0 start-0 p-3 w-100">
          {!sidebarCollapsed && (
            <div className="d-flex gap-2 mb-2">
              <Button 
                variant="link"
                className="p-1 rounded-circle"
                style={{ width: '32px', height: '32px', backgroundColor: 'var(--accent-primary)', color: 'white' }}
                onClick={() => {}}
              >
                <FiPlus size={16} />
              </Button>
              <Button 
                variant="link" 
                onClick={toggleTheme}
                className="d-flex align-items-center p-2"
              >
                {theme === 'light' ? <FiMoon className="me-2" /> : <FiSun className="me-2" />}
                Dark
              </Button>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="d-flex flex-column gap-2 mb-2">
              <Button 
                variant="link" 
                onClick={toggleTheme}
                className="d-flex align-items-center p-2"
              >
                {theme === 'light' ? <FiMoon className="me-2" /> : <FiSun className="me-2" />}
                Dark
              </Button>
            </div>
          )}
          <Button 
            variant="link" 
            onClick={handleSignOut}
            className="d-flex align-items-center w-100 text-start p-2 text-danger"
          >
            <FiLogOut className="me-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </motion.div>
  );
}