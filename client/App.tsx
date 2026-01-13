import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut } from '@clerk/clerk-react';

import { SignInPage } from './pages/SignInPage';
import { Dashboard } from './pages/Dashboard';
import { Room } from './pages/Room';
import { SocketProvider } from './contexts/SocketContext';

const ProtectedRoute = ({ children }: React.PropsWithChildren) => {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <Navigate to="/" replace />
      </SignedOut>
    </>
  );
};

const App: React.FC = () => {
  return (
    <SocketProvider>
      <Routes>
        <Route path="/" element={
           <>
             <SignedOut>
                <SignInPage />
             </SignedOut>
             <SignedIn>
                <Navigate to="/dashboard" replace />
             </SignedIn>
           </>
        } />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/meeting/:id" 
          element={
            <ProtectedRoute>
              <Room />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SocketProvider>
  );
};

export default App;