import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '../LanguageContext';
import Home from '../Pages/home';
import Confirmation from '../Pages/confirmation';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
