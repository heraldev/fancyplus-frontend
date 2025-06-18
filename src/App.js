import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-4">
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
