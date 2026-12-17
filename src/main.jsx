import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import { AttemptProvider } from './context/AttemptContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
     <AuthProvider>
  <AttemptProvider>
    <App />
  </AttemptProvider>
</AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{ style: { borderRadius: '10px', color: '#172033', border: '1px solid #E2E8F0' } }}
        />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
