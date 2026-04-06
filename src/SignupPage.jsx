import { FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useState } from 'react';

function SignupPage({ users, setUsers, setPage }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert('All fields required');
      return;
    }
    const newUser = { name, email, password, role: 'user', enrolledCourses: [] };
    setUsers([...users, newUser]);
    alert('Signup Successful! Please login.');
    setPage('login');
  };

  return (
    <div className="auth-page">
      <div className="card glass">
        <div className="auth-icon">
          <FaUser />
        </div>
        <h2>Signup</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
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
        <button className="btn" onClick={handleSignup}>Create Account</button>
        <p>Already have an account? <a onClick={() => setPage('login')}>Login</a></p>
      </div>
    </div>
  );
}

export default SignupPage;
