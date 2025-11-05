import React, { useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider as MUIThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import AuthLayout from './components/auth/AuthLayout';
import './styles/globals.css';

const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="loading-spinner" />
  </div>
);

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return user ? <Layout /> : <AuthLayout />;
};

function App() {
  const queryClient = useMemo(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  }), []);

  // Create MUI theme for date picker
  const muiTheme = useMemo(() => createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#3b82f6',
      },
    },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: 'var(--glass-bg)',
            backdropFilter: 'blur(8px)',
            borderRadius: '12px',
            '& fieldset': {
              borderColor: 'var(--glass-border)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(255, 255, 255, 0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'var(--primary-500)',
            },
          },
          input: {
            color: 'var(--text-primary)',
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: 'var(--text-tertiary)',
            '&.Mui-focused': {
              color: 'var(--primary-500)',
            },
          },
        },
      },
    },
  }), []);
  
  return (
    <QueryClientProvider client={queryClient}>
      <MUIThemeProvider theme={muiTheme}>
        <ThemeProvider>
          <AuthProvider>
            <AppContent />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-primary)',
                },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </MUIThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
