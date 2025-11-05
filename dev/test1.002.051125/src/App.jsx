import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import Tasks from './pages/Tasks';
import Login from './components/Login';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/globals.css';

export default function App() {
  const { user, theme, sidebarCollapsed } = useStore();

  if (!user) {
    return <Login />;
  }

  return (
    <div className={`theme-${theme}`} style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="d-flex">
        <Sidebar />
        <main 
          className="flex-grow-1" 
          style={{ 
            marginLeft: sidebarCollapsed ? '80px' : '280px',
            transition: 'margin-left 0.3s ease'
          }}
        >
          <Tasks />
        </main>
      </div>
    </div>
  );
}