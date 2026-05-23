import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import type { AuthUser, Role } from './auth';

interface LoginInput {
  email: string;
  password: string;
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  requestedRole: Role;
}

interface AuthContextValue {
  user: AuthUser | null;
  users: AuthUser[];
  isFirstLogin: boolean;
  login: (input: LoginInput) => AuthUser;
  register: (input: RegisterInput) => AuthUser;
  logout: () => void;
}

const USERS_KEY = 'northstar.auth.users';
const SESSION_KEY = 'northstar.auth.session';
const AuthContext = createContext<AuthContextValue | null>(null);

function readUsers(): AuthUser[] {
  const value = localStorage.getItem(USERS_KEY);
  return value ? JSON.parse(value) as AuthUser[] : [];
}

function readSession(users: AuthUser[]): AuthUser | null {
  const sessionId = localStorage.getItem(SESSION_KEY);
  return users.find((candidate) => candidate.id === sessionId) ?? null;
}

function hashPassword(password: string) {
  let hash = 5381;
  for (let index = 0; index < password.length; index += 1) {
    hash = ((hash << 5) + hash) ^ password.charCodeAt(index);
  }
  return (hash >>> 0).toString(36);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<AuthUser[]>(readUsers);
  const [user, setUser] = useState<AuthUser | null>(() => readSession(readUsers()));

  const value = useMemo<AuthContextValue>(() => ({
    user,
    users,
    isFirstLogin: users.length === 0,
    login(input) {
      const existing = users.find((candidate) => candidate.email.toLowerCase() === input.email.toLowerCase());
      if (!existing) {
        throw new Error('No account found for that email. Register first, then log in.');
      }
      if (!input.password.trim()) {
        throw new Error('Password is required.');
      }

      const passwordHash = hashPassword(input.password);
      if (existing.passwordHash && existing.passwordHash !== passwordHash) {
        throw new Error('Incorrect password for this account.');
      }

      const nextUser = existing.passwordHash ? existing : { ...existing, passwordHash };
      const nextUsers = existing.passwordHash
        ? users
        : users.map((candidate) => candidate.id === existing.id ? nextUser : candidate);

      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      localStorage.setItem(SESSION_KEY, nextUser.id);
      setUsers(nextUsers);
      setUser(nextUser);
      return nextUser;
    },
    register(input) {
      const existing = users.find((candidate) => candidate.email.toLowerCase() === input.email.toLowerCase());
      if (existing) {
        throw new Error('That email is already registered. Switch to Log in.');
      }
      if (input.password.trim().length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      const nextUser = {
        id: crypto.randomUUID(),
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        role: users.length === 0 ? 'ADMIN' : input.requestedRole,
        passwordHash: hashPassword(input.password)
      };
      const nextUsers = [...users, nextUser];

      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      localStorage.setItem(SESSION_KEY, nextUser.id);
      setUsers(nextUsers);
      setUser(nextUser);
      return nextUser;
    },
    logout() {
      localStorage.removeItem(SESSION_KEY);
      setUser(null);
    }
  }), [user, users]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return value;
}
