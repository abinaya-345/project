// login.js — FreshBite simulated auth via LocalStorage
import { Store, toast } from './app.js';

export function registerUser({ name, email, password }) {
  const users = Store.get('fb_users', []);
  if (users.find((u) => u.email === email)) {
    return { ok: false, msg: 'Email already registered' };
  }
  const user = { id: 'u' + Date.now(), name, email, password, address: '', orders: [] };
  users.push(user);
  Store.set('fb_users', users);
  Store.set('fb_user', { id: user.id, name: user.name, email: user.email, address: '' });
  window.dispatchEvent(new CustomEvent('auth:changed'));
  return { ok: true, msg: 'Account created!' };
}

export function loginUser({ email, password }) {
  const users = Store.get('fb_users', []);
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return { ok: false, msg: 'Invalid email or password' };
  Store.set('fb_user', { id: user.id, name: user.name, email: user.email, address: user.address || '' });
  window.dispatchEvent(new CustomEvent('auth:changed'));
  return { ok: true, msg: 'Welcome back, ' + user.name.split(' ')[0] + '!' };
}

export function updateProfile(updates) {
  const current = Store.get('fb_user', null);
  if (!current) return;
  const merged = { ...current, ...updates };
  Store.set('fb_user', merged);
  const users = Store.get('fb_users', []);
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...updates };
    Store.set('fb_users', users);
  }
  window.dispatchEvent(new CustomEvent('auth:changed'));
}

// Save an order to the user's history
export function saveOrder(order) {
  const current = Store.get('fb_user', null);
  if (!current) return;
  const users = Store.get('fb_users', []);
  const idx = users.findIndex((u) => u.id === current.id);
  if (idx < 0) return;
  users[idx].orders = users[idx].orders || [];
  users[idx].orders.unshift(order);
  Store.set('fb_users', users);
}

export function getUserOrders() {
  const current = Store.get('fb_user', null);
  if (!current) return [];
  const users = Store.get('fb_users', []);
  const user = users.find((u) => u.id === current.id);
  return user?.orders || [];
}
