import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import InternDashboard from './components/InternDashboard';
import LndcDashboard from './components/LndcDashboard';
import SecurityDashboard from './components/SecurityDashboard';
import CisfDashboard from './components/CisfDashboard';

function AppContent() {
  const { role } = useAuth();

  if (!role) {
    return <Login />;
  }

  switch (role) {
    case 'intern':
      return <InternDashboard />;
    case 'lndc':
      return <LndcDashboard />;
    case 'security':
      return <SecurityDashboard />;
    case 'cisf':
      return <CisfDashboard />;
    default:
      return <Login />;
  }
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
