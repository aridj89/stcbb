import React, { useState } from 'react';
import WelcomePage from './components/WelcomePage';
import STCBFormPage from './components/STCBFormPage';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');

  return (
    <>
      {currentPage === 'welcome' ? (
        <WelcomePage onNavigate={() => setCurrentPage('form')} />
      ) : (
        <STCBFormPage />
      )}
    </>
  );
}

export default App;