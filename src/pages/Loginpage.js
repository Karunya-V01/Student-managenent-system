import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toastr from "toastr";
import "toastr/build/toastr.min.css";

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch('http://localhost:5000/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('auth-token', data.token);
        // localStorage.setItem('admin', data.isAdmin );
        navigate('/dashboard');
        toastr.success("Login successful!", "Success");
      } else {
        toastr.error(data.message, "Error");
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>👩‍🎓 Student Login</h2>
        <form onSubmit={handleLogin} noValidate>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          {errors.email && <div style={styles.error}>{errors.email}</div>}

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          {errors.password && <div style={styles.error}>{errors.password}</div>}

          <button type="submit" style={styles.button}>Login</button>

          <div style={styles.linkWrapper}>
            <p style={styles.text}>
              Don’t have an account?{' '}
              <span
                onClick={() => navigate('/register')}
                style={styles.link}
              >
                Register here
              </span>
            </p>
            <p style={styles.text}>
              Are you an admin?{' '}
              <span
                onClick={() => navigate('/admin')}
                style={styles.link}
              >
                Admin Login
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    background: 'linear-gradient(to right, #4facfe, #00f2fe)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Segoe UI, sans-serif',
    padding: '20px',
  },
  card: {
    background: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    width: '100%',
    maxWidth: '400px',
  },
  title: {
    marginBottom: '25px',
    color: '#333',
    textAlign: 'center',
    fontSize: '24px',
    fontWeight: '600',
  },
  label: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '5px',
    display: 'block',
    textAlign: 'left',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    marginBottom: '15px',
    fontSize: '14px',
  },
  error: {
    color: 'red',
    fontSize: '12px',
    marginTop: '-10px',
    marginBottom: '10px',
    textAlign: 'left',
  },
  button: {
    width: '100%',
    padding: '12px',
    background: '#4facfe',
    border: 'none',
    borderRadius: '6px',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background 0.3s ease',
  },
  linkWrapper: {
    marginTop: '20px',
    textAlign: 'center',
  },
  text: {
    fontSize: '14px',
    color: '#555',
    margin: '8px 0',
  },
  link: {
    color: '#4facfe',
    fontWeight: 'bold',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
};

export default LoginPage;
