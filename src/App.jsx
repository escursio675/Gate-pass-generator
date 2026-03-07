// import { AuthProvider, useAuth } from './contexts/AuthContext';
// import Login from './components/Login';
// import InternDashboard from './components/InternDashboard';
// import LndcDashboard from './components/LndcDashboard';
// import SecurityDashboard from './components/SecurityDashboard';
// import CisfDashboard from './components/CisfDashboard';

// function AppContent() {
//   const { role } = useAuth();

//   if (!role) {
//     return <Login />;
//   }

//   switch (role) {
//     case 'intern':
//       return <InternDashboard />;
//     case 'lndc':
//       return <LndcDashboard />;
//     case 'security':
//       return <SecurityDashboard />;
//     case 'cisf':
//       return <CisfDashboard />;
//     default:
//       return <Login />;
//   }
// }

// function App() {
//   return (
//     <AuthProvider>
//       <AppContent />
//     </AuthProvider>
//   );
// }

// export default App;




import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

import Login from './components/Login';
import InternDashboard from './components/InternDashboard';
import LndcDashboard from './components/LndcDashboard';
import SecurityDashboard from './components/SecurityDashboard';
import CisfDashboard from './components/CisfDashboard';

function App() {
  const { user } = useAuth();

  // Not logged in → always show Login
  if (!user) {
    return <Login />;
  }

  return (
    <Routes>
      <Route path="/intern" element={<InternDashboard />} />
      <Route path="/lndc" element={<LndcDashboard />} />
      <Route path="/security" element={<SecurityDashboard />} />
      <Route path="/cisf" element={<CisfDashboard />} />

      {/* Default / fallback */}
      <Route path="*" element={<Navigate to={`/${user.role}`} />} />
    </Routes>
  );
}

export default App;
