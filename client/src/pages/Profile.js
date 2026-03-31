import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) { navigate('/'); return; }
      try {
        const res = await axios.get('http://localhost:5000/api/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data.data);
      } catch (err) {
        if (err.response?.status === 401) return navigate('/');
        setError('Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      return setError('New passwords do not match.');
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('http://localhost:5000/api/profile/change-password', 
        { currentPassword, newPassword }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password.');
    }
  };

  if (loading) return <div className="main-content"><h2 style={{textAlign:'center', color:'var(--text-gray)'}}>Loading Profile...</h2></div>;

  return (
    <div className="main-content">
      <h1 className="page-title">My Profile</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        {/* Account Details Card */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>Account Details</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Username</span>
            <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-light)', marginTop: '0.5rem' }}>{user?.username}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</span>
            <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-light)', marginTop: '0.5rem' }}>{user?.email}</p>
          </div>

          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</span>
            <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-light)', marginTop: '0.5rem', letterSpacing: '0.2em' }}>••••••••</p>
          </div>
        </div>

        {/* Change Password Card */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>Change Password</h2>
          
          <form onSubmit={handleChangePassword}>
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-gray)', marginBottom: '0.5rem' }}>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                style={{ width: '100%', padding: '0.8rem 1rem', backgroundColor: 'rgba(11, 17, 32, 0.5)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '6px' }}
              />
            </div>
            
            <div style={{ marginBottom: '1.2rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-gray)', marginBottom: '0.5rem' }}>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                style={{ width: '100%', padding: '0.8rem 1rem', backgroundColor: 'rgba(11, 17, 32, 0.5)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '6px' }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-gray)', marginBottom: '0.5rem' }}>Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{ width: '100%', padding: '0.8rem 1rem', backgroundColor: 'rgba(11, 17, 32, 0.5)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '6px' }}
              />
            </div>

            <button type="submit" style={{ 
              backgroundColor: 'var(--primary-navy)', 
              color: 'white', 
              border: 'none', 
              padding: '1rem', 
              width: '100%',
              borderRadius: '8px', 
              fontWeight: '700', 
              fontSize: '1rem', 
              cursor: 'pointer' 
            }}>
              Update Password
            </button>
            
            {message && <p style={{ color: 'var(--positive-green)', marginTop: '1rem', textAlign: 'center' }}>{message}</p>}
            {error && <p style={{ color: 'var(--negative-red)', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;