import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App.jsx';
import './index.css';  // <--- KHÔNG ĐƯỢC THIẾU DÒNG NÀY
import { CrowdFundingProvider } from './context/CrowdFundingContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CrowdFundingProvider>
      <Router>
        <App />
      </Router>
    </CrowdFundingProvider>
  </React.StrictMode>,
)