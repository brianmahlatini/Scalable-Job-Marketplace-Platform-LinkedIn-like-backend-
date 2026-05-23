import { LogIn, UserPlus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { roleHome, roleLabels, type Role } from '../auth/auth';
import { useAuth } from '../auth/AuthContext';

type AuthMode = 'login' | 'register';

export function LoginPage() {
  const { user, users, isFirstLogin, login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>(isFirstLogin ? 'register' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [requestedRole, setRequestedRole] = useState<Role>('EMPLOYER');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = typeof location.state === 'object' && location.state && 'from' in location.state
    ? String(location.state.from)
    : undefined;

  if (user) {
    return <Navigate to={roleHome[user.role]} replace />;
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'register' && password !== confirmPassword) {
        throw new Error('Passwords do not match.');
      }
      const nextUser = mode === 'login'
        ? login({ email, password })
        : register({ name, email, password, requestedRole });
      navigate(from ?? roleHome[nextUser.role], { replace: true });
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <main className="login-page">
      <form className="login-panel" onSubmit={submit}>
        <div className="brand login-brand">
          <span className="brand-mark">N</span>
          <div>
            <strong>Northstar</strong>
            <span>Hiring OS</span>
          </div>
        </div>
        <div>
          <span className="eyebrow">Role access</span>
          <h1>{mode === 'login' ? 'Log in' : 'Register'}</h1>
        </div>
        <div className="auth-switch" role="tablist" aria-label="Authentication mode">
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')} disabled={isFirstLogin}>
            Log in
          </button>
          <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
            Register
          </button>
        </div>
        {mode === 'register' ? (
          <label>
            Name
            <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
          </label>
        ) : null}
        <label>
          Email
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
        </label>
        <label>
          Password
          <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" />
        </label>
        {mode === 'register' ? (
          <label>
            Confirm password
            <input required type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repeat password" />
          </label>
        ) : null}
        {mode === 'register' ? (
          <label>
            Account role
            <select value={isFirstLogin ? 'ADMIN' : requestedRole} onChange={(event) => setRequestedRole(event.target.value as Role)}>
              <option value="ADMIN" disabled={!isFirstLogin}>{roleLabels.ADMIN} {isFirstLogin ? '(first account)' : '(reserved)'}</option>
              <option value="EMPLOYER">{roleLabels.EMPLOYER}</option>
              <option value="JOB_SEEKER">{roleLabels.JOB_SEEKER}</option>
            </select>
          </label>
        ) : null}
        <div className="access-note">
          {mode === 'login'
            ? users.length > 0
              ? 'Use the same email you registered with to return to your account.'
              : 'No accounts exist yet. Register the first account to become Admin.'
            : isFirstLogin
            ? 'The first account automatically becomes Admin and gets full access.'
            : 'Employers manage hiring. Job seekers search jobs, apply, and view matches.'}
        </div>
        {error ? <div className="state error">{error}</div> : null}
        <button className="button icon-button">
          {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
          {mode === 'login' ? 'Log in' : 'Register'}
        </button>
      </form>
    </main>
  );
}
