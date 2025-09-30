import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Transcription from './components/Transcription';
import NotesList from './components/NotesList';
import LoginModal from './components/LoginModal';
import Footer from './components/Footer'; 

function App() {
  const [theme, setTheme] = useState('light');
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const handleThemeSwitch = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  return (
    <div className="app">
      <Header
        handleLoginClick={() => setShowLogin(true)}
        handleThemeSwitch={handleThemeSwitch}
        theme={theme}
      />

      <main className="main-content">
        {}
        <h1>Ubah Suara Menjadi Teks dengan Mudah</h1>
        <p>Platform cerdas untuk mahasiswa. Rekam materi kuliah, diskusi, atau ide-ide penting dan biarkan AI mengubahnya menjadi catatan rapi secara otomatis.</p>
        
        <div className="features-container">
          <Transcription />
          <NotesList />
        </div>
      </main>

      <LoginModal show={showLogin} handleClose={() => setShowLogin(false)} />
      
      <Footer /> {}
    </div>
  );
}

export default App;