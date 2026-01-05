import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { DocumentProvider } from './contexts/DocumentContext';
import { AppRouter } from './utils/router';

function App() {
  return (
    <AuthProvider>
      <DocumentProvider>
        <AppRouter />
      </DocumentProvider>
    </AuthProvider>
  );
}

export default App;