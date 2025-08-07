import React from 'react';
import {useNavigate} from 'react-router-dom';

function Login() {
  const Navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    Navigate('/dashboard');
  };

  return (
    <div style={{textAlign: 'center', marginTop: '100px'}}>
      <h2>Login to Intern Portal</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Enter your Name" required />
        <br /> <br />
        <input type="password" placeholder="Enter your Password" required />
        <br /> <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;