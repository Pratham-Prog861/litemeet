export const CLERK_PUBLISHABLE_KEY = (import.meta as any).env?.VITE_CLERK_PUBLISHABLE_KEY || 'pk_test_PLACEHOLDER_KEY';
export const BACKEND_URL = 'http://localhost:8000';
export const SOCKET_URL = 'http://localhost:8000'; // Socket.io client usually connects to the HTTP url and upgrades

// In a real app, these would be in .env
if (CLERK_PUBLISHABLE_KEY === 'pk_test_PLACEHOLDER_KEY') {
  console.warn('Clerk Publishable Key is missing. Please set VITE_CLERK_PUBLISHABLE_KEY in your environment.');
}