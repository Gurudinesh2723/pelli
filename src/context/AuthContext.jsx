import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
const API_URL = '/api';

const getStoredUser = () => {
  try {
    const saved = localStorage.getItem('vivaha_user');
    return saved ? JSON.parse(saved) : null;
  } catch { return null; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [pendingVerification, setPendingVerification] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('vivaha_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('vivaha_user');
    }
  }, [user]);

  const login = (email, password) => {
    // Check if user exists in stored accounts
    const accounts = JSON.parse(localStorage.getItem('vivaha_accounts') || '[]');
    const found = accounts.find(a => a.email === email && a.password === password);
    if (found) {
      const userData = { name: found.name, email: found.email, joinedAt: found.joinedAt };
      setUser(userData);
      // Track login in backend
      fetch(`${API_URL}/users/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, type: 'registered' }) }).catch(() => {});
      return { success: true };
    }
    // Demo account
    if (email === 'demo@vivaha.com' && password === 'demo123') {
      const userData = { name: 'Demo User', email: 'demo@vivaha.com', joinedAt: new Date().toISOString() };
      setUser(userData);
      // Track demo login in backend
      fetch(`${API_URL}/users/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, type: 'demo' }) }).catch(() => {});
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password. Please check your credentials.' };
  };

  // Signup — sends OTP to email via backend
  const signup = async (name, email, password) => {
    const accounts = JSON.parse(localStorage.getItem('vivaha_accounts') || '[]');
    if (accounts.find(a => a.email === email)) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    try {
      const res = await fetch(`${API_URL}/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();

      if (data.success) {
        setPendingVerification({ name, email, password, joinedAt: new Date().toISOString() });
        return { success: true, needsVerification: true };
      } else {
        return { success: false, error: data.error || 'Failed to send OTP.' };
      }
    } catch (err) {
      console.error('Send OTP error:', err);
      return { success: false, error: 'Server not reachable. Make sure the backend is running (npm run server).' };
    }
  };

  // Verify OTP via backend
  const verifyOtp = async (enteredOtp) => {
    if (!pendingVerification) return { success: false, error: 'No pending verification.' };

    try {
      const res = await fetch(`${API_URL}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: pendingVerification.email, otp: enteredOtp }),
      });
      const data = await res.json();

      if (data.success) {
        // OTP verified — create account and log in
        const accounts = JSON.parse(localStorage.getItem('vivaha_accounts') || '[]');
        const newAccount = {
          name: pendingVerification.name,
          email: pendingVerification.email,
          password: pendingVerification.password,
          joinedAt: pendingVerification.joinedAt,
        };
        accounts.push(newAccount);
        localStorage.setItem('vivaha_accounts', JSON.stringify(accounts));
        const userData = { name: newAccount.name, email: newAccount.email, joinedAt: newAccount.joinedAt };
        setUser(userData);
        setPendingVerification(null);
        // Register user in backend database
        fetch(`${API_URL}/users/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: newAccount.name, email: newAccount.email, type: 'registered' }) }).catch(() => {});
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Invalid OTP.' };
      }
    } catch (err) {
      console.error('Verify OTP error:', err);
      return { success: false, error: 'Server not reachable.' };
    }
  };

  // Resend OTP via backend
  const resendOtp = async () => {
    if (!pendingVerification) return { success: false };

    try {
      const res = await fetch(`${API_URL}/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: pendingVerification.email, name: pendingVerification.name }),
      });
      const data = await res.json();
      return data;
    } catch (err) {
      return { success: false, error: 'Server not reachable.' };
    }
  };

  const cancelVerification = () => {
    setPendingVerification(null);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user, login, signup, logout, isAuthenticated: !!user,
      pendingVerification, verifyOtp, resendOtp, cancelVerification,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
