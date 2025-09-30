import React from 'react';

const modalStyle = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '#fff',
  padding: '40px',
  zIndex: 1000,
  borderRadius: '10px',
  boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  color: '#333' 
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.7)',
  zIndex: 999
};

const LoginModal = ({ show, handleClose }) => {
  if (!show) {
    return null;
  }

  return (
    <>
      <div style={overlayStyle} onClick={handleClose} />
      <div style={modalStyle}>
        <h2>Login</h2>
        <p>Silakan masukkan akun Anda.</p>
        <form onSubmit={(e) => { e.preventDefault(); alert('Login berhasil (simulasi)!'); handleClose(); }}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Email: </label>
            <input type="email" placeholder="user@example.com" required style={{ width: '100%', padding: '8px' }}/>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Password: </label>
            <input type="password" required style={{ width: '100%', padding: '8px' }}/>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Login
          </button>
        </form>
        <button onClick={handleClose} style={{ marginTop: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}>
          Tutup
        </button>
      </div>
    </>
  );
};

export default LoginModal;