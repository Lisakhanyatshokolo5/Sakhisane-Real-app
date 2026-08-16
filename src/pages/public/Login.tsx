import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button, Card } from '../../components';
import { loadRegisteredUsers, demoUsers } from '../../data/users';

export function Login() {
  const { loginAs, setCurrentUser } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    // Check registered users first
    const registered = loadRegisteredUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
    if (registered && registered.password !== password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    if (registered) {
      setCurrentUser(registered);
      loginAs(registered.role);
      navigate(registered.role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/sponsor/dashboard');
      return;
    }

    // Demo/seed accounts
    const demo = demoUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (demo) {
      setCurrentUser({ id: demo.id, name: demo.name, email: demo.email, password, role: demo.role, createdAt: 'Demo' });
      loginAs(demo.role);
      navigate(demo.role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/sponsor/dashboard');
      return;
    }

    setError('No account found with that email. Please register first.');
  };

  return (
    <div className="hero" style={{ padding: '60px 20px' }}>
      <h1 style={{ fontSize: 34 }}>Welcome <span className="gradient-text">Back</span></h1>
      <p className="sub">Log in to continue your journey.</p>
      <Card className="mt-3" style={{ maxWidth: 440, margin: '0 auto', textAlign: 'left' }}>
        <form onSubmit={submit}>
          <div className="field">
            <label>Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@email.co.za"
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && <div className="badge badge-red mb-2" style={{ width: '100%', justifyContent: 'center' }}>{error}</div>}
          <Button type="submit" variant="primary" className="w-full">Log In</Button>
        </form>
        <div className="divider" />
        <p className="small muted text-center">Don't have an account? <a href="/register" style={{ color: 'var(--primary-dark)', fontWeight: 700 }}>Register free</a></p>
      </Card>
    </div>
  );
}