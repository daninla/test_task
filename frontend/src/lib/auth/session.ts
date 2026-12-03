import { useSyncExternalStore } from 'react';
import type { User } from '@/types';

const AUTH_EVENT = 'taskflow-auth-change';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getUserSnapshot() {
  return localStorage.getItem('user');
}

function getServerSnapshot() {
  return null;
}

export function useSession(): User | null {
  const value = useSyncExternalStore(subscribe, getUserSnapshot, getServerSnapshot);
  if (!value) return null;
  try {
    return JSON.parse(value) as User;
  } catch {
    return null;
  }
}

function notify() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function saveSession(token: string, user: User) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  notify();
}

export function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  notify();
}
