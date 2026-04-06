import { FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useState } from 'react';

function LoginPage({ users, setUser, setPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      if (foundUser.role === 'admin') {
        setPage('admin');
      } else {
        setPage('dashboard');
      }
      alert('Login Successful!');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="auth-page">
      <div className="card glass">
        <div className="auth-icon">
          <FaUser />
        </div>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <div className="password-input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button 
            className="password-toggle" 
            onClick={() => setShowPassword(!showPassword)}
            type="button"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <button className="btn" onClick={handleLogin}>Login</button>
        <p>Don't have an account? <a onClick={() => setPage('signup')}>Signup</a></p>
      </div>
    </div>
  );
}

export default LoginPage;
